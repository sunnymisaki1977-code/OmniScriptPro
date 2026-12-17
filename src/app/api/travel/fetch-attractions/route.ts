import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

type AssetType =
  | 'product_packshot'
  | 'product_lifestyle'
  | 'brand_detail'
  | 'landmark'
  | 'scene';

interface CatalogItem {
  id: string;
  asset_type?: AssetType;
  name: string;
  english_name?: string;
  location?: string;
  image_query_zh?: string;
  image_query_en?: string;
  official_page_url?: string;
  preferred_sources?: string[];
  avoid_keywords?: string[];
  wikimedia_query?: string;
  places_query?: string;
  caption?: string;
}

interface FetchedImage {
  dataUrl: string;
  license: string;
  sourceUrl: string;
  byteLength: number;
}

interface SearchCandidate {
  imageUrl: string;
  thumbnailUrl?: string;
  pageUrl?: string;
  title?: string;
  source?: string;
  width?: number;
  height?: number;
  license: string;
}

const VALID_ASSET_TYPES = new Set<AssetType>([
  'product_packshot',
  'product_lifestyle',
  'brand_detail',
  'landmark',
  'scene',
]);

const BAD_URL_WORDS = [
  'logo',
  'icon',
  'sprite',
  'banner',
  'badge',
  'watermark',
  'avatar',
  'placeholder',
  'spacer',
  'pixel',
  'favicon',
];

const SOURCE_DOMAIN_MAP: Record<string, string[]> = {
  momo: ['momoshop.com.tw', 'momo.dm'],
  pchome: ['pchome.com.tw', 'ecimg.tw'],
  shopee: ['shopee.tw', 'susercontent.com'],
  watsons: ['watsons.com.tw'],
  cosmed: ['cosmed.com.tw'],
  yahoo: ['yahoo.com', 'yimg.com'],
  books: ['books.com.tw'],
  poya: ['poyabuy.com.tw'],
};

const MIN_IMAGE_BYTES = 12_000;       // 擋掉 1x1 追蹤像素與過小縮圖
const MAX_SINGLE_BYTES = 900_000;     // 單張圖片原始大小上限（約 900KB）
const MAX_TOTAL_DATAURL_CHARS = 3_800_000; // 避免 Vercel 單次 JSON 回應爆掉

const WIKIMEDIA_UA =
  'OmniScriptPro/1.0 (https://omni-script-pro.vercel.app; contact@omniscript.pro)';
const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function setCorsHeaders(res: NextResponse) {
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

export async function OPTIONS() {
  return setCorsHeaders(new NextResponse(null, { status: 200 }));
}

// 基礎 SSRF 與網址有效性檢查
function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function isCleanImageUrl(url: string): boolean {
  if (!isSafeHttpUrl(url)) return false;
  const lower = url.toLowerCase();
  if (lower.endsWith('.svg') || lower.endsWith('.ico')) return false;
  if (BAD_URL_WORDS.some((w) => lower.includes(w))) return false;
  return true;
}

// 向下相容舊版旅遊/文化 JSON：未指定 asset_type 時維持 landmark
function inferAssetType(item: CatalogItem): AssetType {
  if (item.asset_type && VALID_ASSET_TYPES.has(item.asset_type)) {
    return item.asset_type;
  }
  return 'landmark';
}

// 將遠端圖片安全下載並轉為 Base64 DataURL
async function imageUrlToDataUrl(
  imageUrl: string,
  options?: { referer?: string; isWikimedia?: boolean }
): Promise<{ dataUrl: string; byteLength: number } | null> {
  if (!isSafeHttpUrl(imageUrl)) return null;
  try {
    const headers: Record<string, string> = {
      'User-Agent': options?.isWikimedia ? WIKIMEDIA_UA : BROWSER_UA,
      Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
    };
    if (options?.referer && isSafeHttpUrl(options.referer)) {
      headers.Referer = new URL(options.referer).origin + '/';
    }

    const res = await fetch(imageUrl, {
      headers,
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.startsWith('image/') || contentType.includes('svg')) {
      return null;
    }

    const arrayBuffer = await res.arrayBuffer();
    if (arrayBuffer.byteLength < MIN_IMAGE_BYTES || arrayBuffer.byteLength > MAX_SINGLE_BYTES) {
      return null;
    }

    const mime = contentType.split(';')[0].trim();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    return {
      dataUrl: `data:${mime};base64,${base64}`,
      byteLength: arrayBuffer.byteLength,
    };
  } catch {
    return null;
  }
}

// 依序嘗試候選圖片並進行去重（避免併發抓到同一張圖）
async function tryDownloadCandidates(
  candidates: SearchCandidate[],
  claimedUrls: Set<string>,
  options?: { isWikimedia?: boolean }
): Promise<FetchedImage | null> {
  for (const cand of candidates) {
    const urlsToTry = [cand.imageUrl, cand.thumbnailUrl].filter(
      (u): u is string => Boolean(u) && isCleanImageUrl(u!)
    );

    for (const url of urlsToTry) {
      if (claimedUrls.has(url)) continue;
      claimedUrls.add(url); // await 前先同步佔位，防止併發撞圖

      const dl = await imageUrlToDataUrl(url, {
        referer: cand.pageUrl,
        isWikimedia: options?.isWikimedia,
      });
      if (dl) {
        return {
          dataUrl: dl.dataUrl,
          byteLength: dl.byteLength,
          license: cand.license,
          sourceUrl: cand.pageUrl || url,
        };
      }
    }
  }
  return null;
}

// 對圖片搜尋候選項目依網域權重與關鍵字評分排序
function rankCandidates(
  candidates: SearchCandidate[],
  item: CatalogItem
): SearchCandidate[] {
  const preferred = (item.preferred_sources || []).map((s) => s.toLowerCase());
  const avoid = (item.avoid_keywords || []).map((k) => k.toLowerCase());

  let officialHost = '';
  if (item.official_page_url && isSafeHttpUrl(item.official_page_url)) {
    officialHost = new URL(item.official_page_url).hostname.replace(/^www\./, '').toLowerCase();
  }

  return [...candidates]
    .map((c) => {
      let score = 0;
      const targetText = `${c.imageUrl} ${c.pageUrl || ''} ${c.source || ''}`.toLowerCase();
      const titleLower = (c.title || '').toLowerCase();

      if (c.width && c.height) {
        if (c.width >= 600 && c.height >= 450) score += 15;
        else if (c.width >= 400 && c.height >= 350) score += 8;
        else score -= 20;
      }

      if (officialHost && targetText.includes(officialHost)) {
        score += 40;
      }

      for (const pref of preferred) {
        const domains = SOURCE_DOMAIN_MAP[pref];
        if (domains && domains.some((d) => targetText.includes(d))) {
          score += 20;
        }
      }

      // 避免關鍵字在標題採「扣分」而非硬砍，以免誤殺所有電商商品
      for (const kw of avoid) {
        if (kw && c.imageUrl.toLowerCase().includes(kw)) score -= 25;
        else if (kw && titleLower.includes(kw)) score -= 6;
      }

      return { c, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.c);
}

// 圖源 A：從官方商品頁 / grounding 頁面擷取 JSON-LD Product.image 或 og:image
function extractJsonLdImages(node: any, out: string[] = []): string[] {
  if (!node) return out;
  if (Array.isArray(node)) {
    for (const item of node) extractJsonLdImages(item, out);
    return out;
  }
  if (typeof node !== 'object') return out;

  const type = node['@type'];
  const isProduct =
    type === 'Product' || (Array.isArray(type) && type.includes('Product'));
  if (isProduct && node.image) {
    const imgs = Array.isArray(node.image) ? node.image : [node.image];
    for (const img of imgs) {
      if (typeof img === 'string') out.push(img);
      else if (typeof img?.url === 'string') out.push(img.url);
    }
  }
  if (node['@graph']) extractJsonLdImages(node['@graph'], out);
  return out;
}

async function extractPageProductImages(pageUrl: string): Promise<SearchCandidate[]> {
  if (!pageUrl || !isSafeHttpUrl(pageUrl)) return [];
  try {
    const res = await fetch(pageUrl, {
      headers: {
        'User-Agent': BROWSER_UA,
        Accept: 'text/html,application/xhtml+xml',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return [];
    const ctype = (res.headers.get('content-type') || '').toLowerCase();
    if (!ctype.includes('text/html')) return [];

    const html = await res.text();
    const found: string[] = [];

    // 1. JSON-LD Product.image（改用 exec 迴圈，相容 ES5 編譯目標）
    const ldRegex =
      /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let m: RegExpExecArray | null;
    while ((m = ldRegex.exec(html)) !== null) {
      try {
        const parsed = JSON.parse(m[1].trim());
        extractJsonLdImages(parsed, found);
      } catch {
        // 忽略單段不合法的 LD-JSON
      }
    }

    // 2. Open Graph & Twitter image
    const metaPatterns = [
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
      /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i,
    ];
    for (const regex of metaPatterns) {
      const m = html.match(regex);
      if (m?.[1]) found.push(m[1]);
    }

    const host = new URL(pageUrl).hostname.replace(/^www\./, '');
    const uniqueUrls = Array.from(
      new Set(
        found
          .map((raw) => {
            try {
              return new URL(raw, pageUrl).toString();
            } catch {
              return '';
            }
          })
          .filter((u) => Boolean(u) && isCleanImageUrl(u))
      )
    );

    return uniqueUrls.slice(0, 4).map((imageUrl) => ({
      imageUrl,
      pageUrl,
      source: host,
      license: `Page Meta · ${host}`,
    }));
  } catch {
    return [];
  }
}

// 從呼叫端傳入的 groundingUrls（例如 Gemini groundingChunks）挑出最相關頁面
function pickMatchingGroundingUrls(item: CatalogItem, groundingUrls: string[]): string[] {
  if (!groundingUrls.length) return [];
  const tokens = `${item.name} ${item.english_name || ''}`
    .toLowerCase()
    .split(/[\s/／・·()（）,-]+/)
    .filter((t) => t.length >= 2);
  if (!tokens.length) return [];

  return groundingUrls
    .filter((u) => isSafeHttpUrl(u))
    .map((u) => {
      const lower = decodeURIComponent(u).toLowerCase();
      const hits = tokens.filter((t) => lower.includes(t)).length;
      return { u, hits };
    })
    .filter((x) => x.hits >= 1)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 2)
    .map((x) => x.u);
}

// 圖源 B：Serper.dev Google Images API（適合台灣商品實拍/官方圖）
async function searchSerperImages(query: string): Promise<SearchCandidate[]> {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey || !query) return [];
  try {
    const res = await fetch('https://google.serper.dev/images', {
      method: 'POST',
      headers: {
        'X-API-KEY': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ q: query, gl: 'tw', hl: 'zh-tw', num: 8 }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const images = Array.isArray(data?.images) ? data.images : [];

    return images
      .filter((img: any) => typeof img?.imageUrl === 'string')
      .map((img: any) => ({
        imageUrl: img.imageUrl,
        thumbnailUrl: typeof img.thumbnailUrl === 'string' ? img.thumbnailUrl : undefined,
        pageUrl: typeof img.link === 'string' ? img.link : undefined,
        title: typeof img.title === 'string' ? img.title : undefined,
        source: typeof img.source === 'string' ? img.source : undefined,
        width: Number(img.imageWidth) || undefined,
        height: Number(img.imageHeight) || undefined,
        license: img.source ? `Web · ${img.source}` : 'Google Images (Serper)',
      }));
  } catch {
    return [];
  }
}

// 圖源 C：SerpApi Google Images API（Serper 備援）
async function searchSerpApiImages(query: string): Promise<SearchCandidate[]> {
  const apiKey = process.env.SERPAPI_API_KEY;
  if (!apiKey || !query) return [];
  try {
    const endpoint = `https://serpapi.com/search.json?engine=google_images&q=${encodeURIComponent(
      query
    )}&gl=tw&hl=zh-tw&safe=active&api_key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) return [];
    const data = await res.json();
    const results = Array.isArray(data?.images_results) ? data.images_results : [];

    return results
      .slice(0, 8)
      .filter((img: any) => typeof img?.original === 'string')
      .map((img: any) => ({
        imageUrl: img.original,
        thumbnailUrl: typeof img.thumbnail === 'string' ? img.thumbnail : undefined,
        pageUrl: typeof img.link === 'string' ? img.link : undefined,
        title: typeof img.title === 'string' ? img.title : undefined,
        source: typeof img.source === 'string' ? img.source : undefined,
        width: Number(img.original_width) || undefined,
        height: Number(img.original_height) || undefined,
        license: img.source ? `Web · ${img.source}` : 'Google Images (SerpApi)',
      }));
  } catch {
    return [];
  }
}

// 圖源 D：Pexels 免費情境圖庫
async function searchPexelsImages(query: string): Promise<SearchCandidate[]> {
  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey || !query) return [];
  try {
    const endpoint = `https://api.pexels.com/v1/search?query=${encodeURIComponent(
      query
    )}&per_page=6&locale=en-US`;
    const res = await fetch(endpoint, {
      headers: { Authorization: apiKey },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const photos = Array.isArray(data?.photos) ? data.photos : [];

    return photos
      .filter((p: any) => p?.src?.large || p?.src?.medium)
      .map((p: any) => ({
        imageUrl: p.src.large || p.src.medium,
        thumbnailUrl: p.src.medium,
        pageUrl: p.url,
        title: p.alt,
        source: 'pexels.com',
        width: Number(p.width) || undefined,
        height: Number(p.height) || undefined,
        license: p.photographer ? `Pexels · ${p.photographer}` : 'Pexels',
      }));
  } catch {
    return [];
  }
}

// 圖源 E：Unsplash 免費情境圖庫
async function searchUnsplashImages(query: string): Promise<SearchCandidate[]> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey || !query) return [];
  try {
    const endpoint = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
      query
    )}&per_page=6`;
    const res = await fetch(endpoint, {
      headers: { Authorization: `Client-ID ${accessKey}` },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const results = Array.isArray(data?.results) ? data.results : [];

    return results
      .filter((p: any) => p?.urls?.raw || p?.urls?.regular)
      .map((p: any) => {
        // 保留 raw 內含的 ixid 並縮小寬度，兼顧合規與 Vercel 回應大小
        const resizedUrl = p.urls.raw
          ? `${p.urls.raw}&w=960&q=75&fm=jpg&fit=max`
          : p.urls.regular;
        return {
          imageUrl: resizedUrl,
          thumbnailUrl: p.urls.small || p.urls.regular,
          pageUrl: p.links?.html,
          title: p.alt_description,
          source: 'unsplash.com',
          width: Number(p.width) || undefined,
          height: Number(p.height) || undefined,
          license: p.user?.name ? `Unsplash · ${p.user.name}` : 'Unsplash',
        };
      });
  } catch {
    return [];
  }
}

// 圖源 F：Wikimedia Commons（保留原本實景/文化/歷史圖庫）
async function searchWikimediaCandidates(query: string): Promise<SearchCandidate[]> {
  if (!query) return [];
  try {
    const endpoint = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      `filetype:bitmap ${query}`
    )}&gsrnamespace=6&gsrlimit=4&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=960&format=json`;

    const res = await fetch(endpoint, {
      headers: { 'User-Agent': WIKIMEDIA_UA },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];

    const data = await res.json();
    const pages = data?.query?.pages;
    if (!pages) return [];

    return (Object.values(pages) as any[])
      .map((page) => {
        const info = page?.imageinfo?.[0];
        const imageUrl = info?.thumburl || info?.url;
        if (!imageUrl) return null;
        return {
          imageUrl,
          pageUrl: info?.descriptionurl,
          title: page?.title,
          source: 'commons.wikimedia.org',
          license: info?.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons',
        } as SearchCandidate;
      })
      .filter((x): x is SearchCandidate => Boolean(x));
  } catch {
    return [];
  }
}

// 圖源 G：Google Places API (New)（保留原本實體地標實拍圖）
async function searchGooglePlaceImage(placesQuery: string): Promise<FetchedImage | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey || !placesQuery) return null;

  try {
    const searchRes = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.photos',
      },
      body: JSON.stringify({ textQuery: placesQuery, maxResultCount: 1 }),
      signal: AbortSignal.timeout(8000),
    });

    if (!searchRes.ok) return null;
    const searchData = await searchRes.json();
    const photoName = searchData?.places?.[0]?.photos?.[0]?.name;
    if (!photoName) return null;

    const photoMediaUrl = `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=960&key=${apiKey}`;
    const dl = await imageUrlToDataUrl(photoMediaUrl);
    if (!dl) return null;

    return {
      dataUrl: dl.dataUrl,
      byteLength: dl.byteLength,
      license: 'Google Places Photo',
      sourceUrl: '',
    };
  } catch {
    return null;
  }
}

// 核心分流：依 asset_type 派發給最適合的圖源鏈
async function resolveImageByAssetType(
  item: CatalogItem,
  groundingUrls: string[],
  claimedUrls: Set<string>
): Promise<{ fetched: FetchedImage | null; reason?: string; assetType: AssetType }> {
  const assetType = inferAssetType(item);
  const queryZh = item.image_query_zh?.trim() || item.name?.trim() || '';
  const queryEn =
    item.image_query_en?.trim() ||
    item.wikimedia_query?.trim() ||
    item.english_name?.trim() ||
    '';
  const wikiQuery = item.wikimedia_query?.trim() || item.english_name?.trim() || '';
  const placeQuery = item.places_query?.trim() || `${item.name} ${item.location || ''}`.trim();

  // 輔助：執行 SERP 圖片搜尋（Serper → SerpApi）
  const trySerp = async (q: string): Promise<FetchedImage | null> => {
    if (!q) return null;
    const serper = rankCandidates(await searchSerperImages(q), item);
    const fromSerper = await tryDownloadCandidates(serper, claimedUrls);
    if (fromSerper) return fromSerper;

    const serpApi = rankCandidates(await searchSerpApiImages(q), item);
    return tryDownloadCandidates(serpApi, claimedUrls);
  };

  // 輔助：執行免費情境圖庫搜尋（Pexels → Unsplash）
  const tryStock = async (q: string): Promise<FetchedImage | null> => {
    if (!q) return null;
    const pexels = await searchPexelsImages(q);
    const fromPexels = await tryDownloadCandidates(pexels, claimedUrls);
    if (fromPexels) return fromPexels;

    const unsplash = await searchUnsplashImages(q);
    return tryDownloadCandidates(unsplash, claimedUrls);
  };

  // 路線 1：真實商品主圖 / 品牌細節（禁止亂塞無關圖庫商品）
  if (assetType === 'product_packshot' || assetType === 'brand_detail') {
    const pageCandidates: string[] = [];
    if (item.official_page_url && isSafeHttpUrl(item.official_page_url)) {
      pageCandidates.push(item.official_page_url);
    }
    pageCandidates.push(...pickMatchingGroundingUrls(item, groundingUrls));

    for (const pageUrl of Array.from(new Set(pageCandidates))) {
      const metaCands = rankCandidates(await extractPageProductImages(pageUrl), item);
      const fromPage = await tryDownloadCandidates(metaCands, claimedUrls);
      if (fromPage) return { fetched: fromPage, assetType };
    }

    const fromSerpZh = await trySerp(queryZh);
    if (fromSerpZh) return { fetched: fromSerpZh, assetType };

    if (queryEn && queryEn !== queryZh) {
      const fromSerpEn = await trySerp(queryEn);
      if (fromSerpEn) return { fetched: fromSerpEn, assetType };
    }

    // brand_detail 允許退回英文圖庫找材質/情境細節；product_packshot 不亂退圖庫以免誤導
    if (assetType === 'brand_detail' && queryEn) {
      const fromStock = await tryStock(queryEn);
      if (fromStock) return { fetched: fromStock, assetType };
    }

    const hasSerpKey = Boolean(process.env.SERPER_API_KEY || process.env.SERPAPI_API_KEY);
    return {
      fetched: null,
      assetType,
      reason: hasSerpKey
        ? '商品頁與圖片搜尋未命中有效圖片（可能尺寸過小、被防盜鏈阻擋或網址無效）'
        : '未設定 SERPER_API_KEY / SERPAPI_API_KEY，且官方商品頁未取得有效圖片',
    };
  }

  // 路線 2：使用情境 / 知識場景圖（Pexels → Unsplash → SERP → Wikimedia）
  if (assetType === 'product_lifestyle' || assetType === 'scene') {
    const fromStock = await tryStock(queryEn || queryZh);
    if (fromStock) return { fetched: fromStock, assetType };

    const fromSerp = await trySerp(queryZh || queryEn);
    if (fromSerp) return { fetched: fromSerp, assetType };

    if (wikiQuery) {
      const wikiCands = await searchWikimediaCandidates(wikiQuery);
      const fromWiki = await tryDownloadCandidates(wikiCands, claimedUrls, { isWikimedia: true });
      if (fromWiki) return { fetched: fromWiki, assetType };
    }

    const hasStockOrSerpKey = Boolean(
      process.env.PEXELS_API_KEY ||
        process.env.UNSPLASH_ACCESS_KEY ||
        process.env.SERPER_API_KEY ||
        process.env.SERPAPI_API_KEY
    );
    return {
      fetched: null,
      assetType,
      reason: hasStockOrSerpKey
        ? '情境圖庫與備援搜尋皆未命中有效圖片'
        : '未設定 PEXELS_API_KEY / UNSPLASH_ACCESS_KEY（也未設定 SERP 金鑰）',
    };
  }

  // 路線 3：實體地標 / 文化景點（維持 Wikimedia → Places 並補圖庫/SERP備援）
  if (wikiQuery) {
    const wikiCands = await searchWikimediaCandidates(wikiQuery);
    const fromWiki = await tryDownloadCandidates(wikiCands, claimedUrls, { isWikimedia: true });
    if (fromWiki) return { fetched: fromWiki, assetType };
  }

  if (placeQuery) {
    const fromPlace = await searchGooglePlaceImage(placeQuery);
    if (fromPlace) return { fetched: fromPlace, assetType };
  }

  const fromStock = await tryStock(queryEn || wikiQuery);
  if (fromStock) return { fetched: fromStock, assetType };

  const fromSerp = await trySerp(queryZh || placeQuery);
  if (fromSerp) return { fetched: fromSerp, assetType };

  return { fetched: null, assetType, reason: 'Wikimedia、Google Places 與備援圖源皆未命中有效圖片' };
}

function parseCatalogJson(text: string): CatalogItem[] | null {
  const match = text.match(/\[ATTRACTION_CATALOG_START\]([\s\S]*?)\[ATTRACTION_CATALOG_END\]/);
  if (!match?.[1]) return [];

  const cleaned = match[1]
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    // 清除 AI 偶爾多打的結尾逗號
    .replace(/,\s*([}\]])/g, '$1')
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = body?.text;
    const groundingUrls: string[] = Array.isArray(body?.groundingUrls)
      ? body.groundingUrls.filter((u: unknown): u is string => typeof u === 'string')
      : [];

    if (!text || typeof text !== 'string') {
      return setCorsHeaders(NextResponse.json({ error: '缺少 Step 1 文本內容' }, { status: 400 }));
    }

    const catalog = parseCatalogJson(text);
    if (catalog === null) {
      return setCorsHeaders(
        NextResponse.json({ error: '無法解析視覺清單 JSON 格式' }, { status: 422 })
      );
    }
    if (catalog.length === 0) {
      return setCorsHeaders(NextResponse.json({ success: true, figures: [], failed: [] }));
    }

    const claimedUrls = new Set<string>();
    const results = await Promise.all(
      catalog.map(async (item, index) => {
        const { fetched, reason, assetType } = await resolveImageByAssetType(
          item,
          groundingUrls,
          claimedUrls
        );

        if (!fetched) {
          return {
            ok: false as const,
            failed: { id: item.id, name: item.name, assetType, reason: reason || '下載失敗' },
          };
        }

        // 完整保留前端既有 ExtractedFigure 六個欄位，並附上選用中繼資料
        return {
          ok: true as const,
          figure: {
            id: item.name,
            title: `${item.id} · ${item.english_name || item.name} (${fetched.license})`,
            page: index + 1,
            dataUrl: fetched.dataUrl,
            box_2d: [0, 0, 1000, 1000] as [number, number, number, number],
            caption: item.caption || `${item.name}（${item.location || ''}）`,
            assetType,
            sourceUrl: fetched.sourceUrl,
          },
        };
      })
    );

    // 總 payload 大小保護，避免多張 Base64 圖片撐爆 Vercel 4.5MB 回應限制
    let totalDataUrlChars = 0;
    const validFigures: any[] = [];
    const failedItems: any[] = [];

    for (const r of results) {
      if (!r.ok) {
        failedItems.push(r.failed);
        continue;
      }
      if (totalDataUrlChars + r.figure.dataUrl.length > MAX_TOTAL_DATAURL_CHARS) {
        failedItems.push({
          id: r.figure.id,
          name: r.figure.id,
          assetType: r.figure.assetType,
          reason: '已達單次回應 Base64 容量安全上限（建議改存雲端空間回傳網址）',
        });
        continue;
      }
      totalDataUrlChars += r.figure.dataUrl.length;
      validFigures.push(r.figure);
    }

    return setCorsHeaders(
      NextResponse.json({
        success: true,
        figures: validFigures,
        failed: failedItems,
      })
    );
  } catch (err: any) {
    console.error('[fetch-attractions] 解析或抓圖失敗:', err);
    return setCorsHeaders(
      NextResponse.json({ error: err?.message || '伺服器內部錯誤' }, { status: 500 })
    );
  }
}
