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
  'loading',
  'blank',
];

const GENERIC_EN_STOPWORDS = new Set([
  'product',
  'packshot',
  'official',
  'photo',
  'photos',
  'image',
  'images',
  'picture',
  'white',
  'background',
  'clean',
  'lifestyle',
  'photography',
  'detail',
  'details',
  'realistic',
  'studio',
  'high',
  'resolution',
  'hd',
  '4k',
  'tw',
  'taiwan',
  'com',
  'www',
  'warm',
  'cozy',
  'soft',
  'lighting',
  'mini',
  'box',
  'pack',
  'set',
  'new',
]);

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

const MIN_IMAGE_BYTES = 10_000;          // 擋掉追蹤像素與極小圖示（保留壓縮率高的白底商品圖）
const MAX_SINGLE_BYTES = 900_000;        // 單張原始圖片大小上限（約 900KB）
const MAX_TOTAL_DATAURL_CHARS = 3_800_000; // 避免 Vercel 單次 JSON 回應爆掉

const WIKIMEDIA_UA =
  'OmniScriptPro/1.0 (https://omni-script-pro.vercel.app; contact@omniscript.pro)';
const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// 可透過環境變數覆寫接地搜尋用的 Gemini 模型（預設使用支援搜尋接地的 gemini-3.5-flash-lite）
const GEMINI_GROUNDING_MODEL =
  process.env.GEMINI_GROUNDING_MODEL || 'gemini-3.5-flash-lite';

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

// 擋掉純首頁（避免誤抓首頁通用 Banner 或形象風景圖）
function isLikelyDetailPageUrl(rawUrl: string): boolean {
  if (!isSafeHttpUrl(rawUrl)) return false;
  try {
    const parsed = new URL(rawUrl);
    const path = parsed.pathname.replace(/\/+$/, '');
    if (!path && !parsed.search) return false;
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

// 萃取英數關鍵詞（品牌 / 型號）與中文連續片段（相容無空白中文品名）
function getMatchTokens(item: CatalogItem): { ascii: string[]; cjk: string[] } {
  const combined = `${item.name || ''} ${item.english_name || ''}`;
  const asciiRaw = combined.toLowerCase().match(/[a-z0-9][a-z0-9\-]{1,}/g) || [];
  const ascii = Array.from(
    new Set(
      asciiRaw.filter(
        (t) => !GENERIC_EN_STOPWORDS.has(t) && !/^\d+$/.test(t)
      )
    )
  );

  const strippedCjk = combined.replace(
    /官方|商品|主圖|白底|情境圖|情境|禮盒|分享盒|分享|綜合|台灣|版/g,
    ' '
  );
  const segments = strippedCjk.match(/[\u4e00-\u9fff]{2,}/g) || [];
  const cjkSlices: string[] = [];
  for (let s = 0; s < segments.length; s++) {
    const seg = segments[s];
    if (seg.length === 2) {
      cjkSlices.push(seg);
    } else {
      const limit = Math.min(seg.length, 10);
      for (let i = 0; i <= limit - 3; i++) {
        cjkSlices.push(seg.slice(i, i + 3));
      }
    }
  }

  return { ascii, cjk: Array.from(new Set(cjkSlices)) };
}

function countRelevanceHits(text: string, item: CatalogItem): number {
  if (!text) return 0;
  const lower = text.toLowerCase();
  const compact = lower.replace(/[\s/／・·()（）,，、\-_|]+/g, '');
  const { ascii, cjk } = getMatchTokens(item);

  let hits = 0;
  for (let i = 0; i < ascii.length; i++) {
    if (lower.includes(ascii[i])) hits += 1;
  }
  for (let i = 0; i < cjk.length; i++) {
    if (compact.includes(cjk[i])) hits += 1;
  }
  return hits;
}

// 精簡英文情境圖查詢詞，提升 Openverse / Pexels / Unsplash 命中率
function simplifyStockQuery(raw: string, maxWords = 5): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const words = trimmed
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !GENERIC_EN_STOPWORDS.has(w));
  if (words.length === 0) return trimmed;
  return Array.from(new Set(words)).slice(0, maxWords).join(' ');
}

// 將遠端圖片安全下載並轉為 Base64 DataURL
async function imageUrlToDataUrl(
  imageUrl: string,
  options?: { referer?: string; descriptiveUA?: boolean; attempts?: string[] }
): Promise<{ dataUrl: string; byteLength: number } | null> {
  if (!isSafeHttpUrl(imageUrl)) return null;
  try {
    const headers: Record<string, string> = {
      'User-Agent': options?.descriptiveUA ? WIKIMEDIA_UA : BROWSER_UA,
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
    if (!res.ok) {
      options?.attempts?.push(`dl-http-${res.status}`);
      return null;
    }

    if (res.url && !isSafeHttpUrl(res.url)) {
      options?.attempts?.push('dl-unsafe-redirect');
      return null;
    }

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.startsWith('image/') || contentType.includes('svg')) {
      options?.attempts?.push(`dl-bad-ctype`);
      return null;
    }

    const arrayBuffer = await res.arrayBuffer();
    if (arrayBuffer.byteLength < MIN_IMAGE_BYTES) {
      options?.attempts?.push('dl-too-small');
      return null;
    }
    if (arrayBuffer.byteLength > MAX_SINGLE_BYTES) {
      options?.attempts?.push('dl-too-large');
      return null;
    }

    const mime = contentType.split(';')[0].trim();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    return {
      dataUrl: `data:${mime};base64,${base64}`,
      byteLength: arrayBuffer.byteLength,
    };
  } catch (err: any) {
    options?.attempts?.push(`dl-err-${err?.name || 'fetch'}`);
    return null;
  }
}

// 依序嘗試候選圖片並進行去重（避免併發撞圖）
async function tryDownloadCandidates(
  candidates: SearchCandidate[],
  claimedUrls: Set<string>,
  options?: { descriptiveUA?: boolean; attempts?: string[] }
): Promise<FetchedImage | null> {
  let dlFailCount = 0;
  for (let i = 0; i < candidates.length; i++) {
    const cand = candidates[i];
    const urlsToTry = [cand.imageUrl, cand.thumbnailUrl].filter(
      (u): u is string => Boolean(u) && isCleanImageUrl(u as string)
    );

    for (let j = 0; j < urlsToTry.length; j++) {
      const url = urlsToTry[j];
      if (claimedUrls.has(url)) continue;
      claimedUrls.add(url); // await 前同步佔位，避免併發抓到同一張圖

      const dl = await imageUrlToDataUrl(url, {
        referer: cand.pageUrl,
        descriptiveUA: options?.descriptiveUA,
        attempts: dlFailCount < 3 ? options?.attempts : undefined,
      });
      if (dl) {
        return {
          dataUrl: dl.dataUrl,
          byteLength: dl.byteLength,
          license: cand.license,
          sourceUrl: cand.pageUrl || url,
        };
      }
      dlFailCount += 1;
    }
  }
  return null;
}

// 依相關性、解析度、來源網域權重與避免詞排序
function rankCandidates(
  candidates: SearchCandidate[],
  item: CatalogItem,
  requireRelevance = false,
  attempts?: string[]
): SearchCandidate[] {
  const preferred = (item.preferred_sources || []).map((s) => s.toLowerCase());
  const avoid = (item.avoid_keywords || []).map((k) => k.toLowerCase());

  let officialHost = '';
  if (item.official_page_url && isLikelyDetailPageUrl(item.official_page_url)) {
    officialHost = new URL(item.official_page_url)
      .hostname.replace(/^www\./, '')
      .toLowerCase();
  }

  const tokens = getMatchTokens(item);
  const hasTokens = tokens.ascii.length > 0 || tokens.cjk.length > 0;

  const scored = candidates.map((c) => {
    let score = 0;
    const targetText = `${c.imageUrl} ${c.pageUrl || ''} ${c.source || ''}`.toLowerCase();
    const titleLower = (c.title || '').toLowerCase();
    const relevanceHits = countRelevanceHits(
      `${c.title || ''} ${c.pageUrl || ''} ${c.imageUrl}`,
      item
    );

    if (relevanceHits > 0) {
      score += Math.min(relevanceHits * 18, 54);
    }

    if (c.width && c.height) {
      if (c.width >= 600 && c.height >= 450) score += 15;
      else if (c.width >= 400 && c.height >= 350) score += 8;
      else score -= 20;
    }

    if (officialHost && targetText.includes(officialHost)) {
      score += 35;
    }

    for (let i = 0; i < preferred.length; i++) {
      const domains = SOURCE_DOMAIN_MAP[preferred[i]];
      if (domains && domains.some((d) => targetText.includes(d))) {
        score += 20;
      }
    }

    for (let i = 0; i < avoid.length; i++) {
      const kw = avoid[i];
      if (!kw) continue;
      if (c.imageUrl.toLowerCase().includes(kw)) score -= 25;
      else if (titleLower.includes(kw)) score -= 6;
    }

    return { c, score, relevanceHits };
  });

  if (requireRelevance && hasTokens) {
    const matched = scored.filter((x) => x.relevanceHits >= 1);
    if (matched.length === 0) {
      attempts?.push('rank:no-relevant-match');
      return [];
    }
    matched.sort((a, b) => b.score - a.score);
    return matched.map((x) => x.c);
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((x) => x.c);
}

// 圖源 A：從官方商品頁 / grounding 頁面擷取 JSON-LD Product.image 或 og:image
function extractJsonLdImages(node: any, out: string[] = []): string[] {
  if (!node) return out;
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) extractJsonLdImages(node[i], out);
    return out;
  }
  if (typeof node !== 'object') return out;

  const type = node['@type'];
  const isProduct =
    type === 'Product' || (Array.isArray(type) && type.includes('Product'));
  if (isProduct && node.image) {
    const imgs = Array.isArray(node.image) ? node.image : [node.image];
    for (let i = 0; i < imgs.length; i++) {
      const img = imgs[i];
      if (typeof img === 'string') out.push(img);
      else if (typeof img?.url === 'string') out.push(img.url);
    }
  }
  if (node['@graph']) extractJsonLdImages(node['@graph'], out);
  return out;
}

async function extractPageProductImages(
  pageUrl: string,
  item: CatalogItem,
  attempts: string[]
): Promise<SearchCandidate[]> {
  if (!isLikelyDetailPageUrl(pageUrl)) {
    attempts.push(`page:skip-root`);
    return [];
  }
  try {
    const res = await fetch(pageUrl, {
      headers: {
        'User-Agent': BROWSER_UA,
        Accept: 'text/html,application/xhtml+xml',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(6500),
    });
    if (!res.ok) {
      attempts.push(`page:http-${res.status}`);
      return [];
    }

    // 使用轉址後的最終網址解析相對圖片路徑，並再次檢查安全性與是否為純首頁
    const finalUrl = res.url || pageUrl;
    if (!isLikelyDetailPageUrl(finalUrl)) {
      attempts.push('page:redirected-root');
      return [];
    }

    const ctype = (res.headers.get('content-type') || '').toLowerCase();
    if (!ctype.includes('text/html')) {
      attempts.push('page:non-html');
      return [];
    }

    const html = await res.text();
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const pageTitle = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '';

    // 確認抓到的頁面確實與商品有關，避免誤抓無關橫幅或錯連網域
    const tokens = getMatchTokens(item);
    const hasTokens = tokens.ascii.length > 0 || tokens.cjk.length > 0;
    if (
      hasTokens &&
      pageTitle &&
      countRelevanceHits(`${pageTitle} ${finalUrl}`, item) === 0
    ) {
      attempts.push(`page:irrelevant`);
      return [];
    }

    const found: string[] = [];

    // 1. JSON-LD Product.image（使用 exec + while，相容 ES5 編譯目標）
    const ldRegex =
      /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let m: RegExpExecArray | null;
    while ((m = ldRegex.exec(html)) !== null) {
      try {
        extractJsonLdImages(JSON.parse(m[1].trim()), found);
      } catch {
        // 忽略單段不合法的 JSON-LD
      }
    }

    // 2. Open Graph & Twitter image
    const metaPatterns = [
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
      /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i,
    ];
    for (let i = 0; i < metaPatterns.length; i++) {
      const mm = html.match(metaPatterns[i]);
      if (mm?.[1]) found.push(mm[1]);
    }

    const host = new URL(finalUrl).hostname.replace(/^www\./, '');
    const uniqueUrls = Array.from(
      new Set(
        found
          .map((raw) => {
            try {
              return new URL(raw, finalUrl).toString();
            } catch {
              return '';
            }
          })
          .filter((u) => Boolean(u) && isCleanImageUrl(u))
      )
    );

    attempts.push(`page:${host}-hits-${uniqueUrls.length}`);
    return uniqueUrls.slice(0, 4).map((imageUrl) => ({
      imageUrl,
      pageUrl: finalUrl,
      title: pageTitle || item.name,
      source: host,
      license: `Page Meta · ${host}`,
    }));
  } catch (err: any) {
    attempts.push(`page:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 從呼叫端傳入的 groundingUrls 挑出最相關頁面
function pickMatchingGroundingUrls(
  item: CatalogItem,
  groundingUrls: string[]
): string[] {
  if (!groundingUrls.length) return [];
  const scored = groundingUrls
    .filter((u) => isLikelyDetailPageUrl(u))
    .map((u) => {
      let decoded = u;
      try {
        decoded = decodeURIComponent(u);
      } catch {
        // 保留原字串
      }
      return { u, hits: countRelevanceHits(decoded, item) };
    })
    .filter((x) => x.hits >= 1);

  scored.sort((a, b) => b.hits - a.hits);
  return scored.slice(0, 2).map((x) => x.u);
}

// 零新金鑰補查：利用既有 GEMINI_API_KEY + Google 搜尋接地反查真實商品頁網址
async function findProductPagesWithGeminiGrounding(
  item: CatalogItem,
  attempts: string[]
): Promise<string[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    attempts.push('gemini-ground:no-key');
    return [];
  }

  const query = `${item.name} ${item.english_name || ''} 官方網站 OR pchome OR momoshop`.trim();
  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      GEMINI_GROUNDING_MODEL
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `請搜尋以下台灣商品的官方商品頁或大型電商單品頁，只需簡短列出名稱：${query}`,
              },
            ],
          },
        ],
        tools: [{ google_search: {} }],
      }),
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok) {
      attempts.push(`gemini-ground:http-${res.status}`);
      return [];
    }

    const data = await res.json();
    const chunks = data?.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (!Array.isArray(chunks)) {
      attempts.push('gemini-ground:no-chunks');
      return [];
    }

    const uris: string[] = [];
    for (let i = 0; i < chunks.length; i++) {
      const uri = chunks[i]?.web?.uri;
      if (typeof uri === 'string' && isLikelyDetailPageUrl(uri)) {
        uris.push(uri);
      }
    }

    const unique = Array.from(new Set(uris)).slice(0, 4);
    attempts.push(`gemini-ground:urls-${unique.length}`);
    return unique;
  } catch (err: any) {
    attempts.push(`gemini-ground:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 圖源 B：Serper.dev Google Images API（選配，適合台灣商品主圖）
async function searchSerperImages(
  query: string,
  attempts: string[]
): Promise<SearchCandidate[]> {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) {
    attempts.push('serper:no-key');
    return [];
  }
  if (!query) return [];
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
    if (!res.ok) {
      attempts.push(`serper:http-${res.status}`);
      return [];
    }
    const data = await res.json();
    const images = Array.isArray(data?.images) ? data.images : [];
    attempts.push(`serper:hits-${images.length}`);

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
  } catch (err: any) {
    attempts.push(`serper:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 圖源 C：SerpApi Google Images API（選配，Serper 備援）
async function searchSerpApiImages(
  query: string,
  attempts: string[]
): Promise<SearchCandidate[]> {
  const apiKey = process.env.SERPAPI_API_KEY;
  if (!apiKey) {
    attempts.push('serpapi:no-key');
    return [];
  }
  if (!query) return [];
  try {
    const endpoint = `https://serpapi.com/search.json?engine=google_images&q=${encodeURIComponent(
      query
    )}&gl=tw&hl=zh-tw&safe=active&api_key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) {
      attempts.push(`serpapi:http-${res.status}`);
      return [];
    }
    const data = await res.json();
    const results = Array.isArray(data?.images_results) ? data.images_results : [];
    attempts.push(`serpapi:hits-${results.length}`);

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
  } catch (err: any) {
    attempts.push(`serpapi:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 圖源 D：Pexels 情境圖庫（選配）
async function searchPexelsImages(
  query: string,
  attempts: string[]
): Promise<SearchCandidate[]> {
  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) {
    attempts.push('pexels:no-key');
    return [];
  }
  if (!query) return [];
  try {
    const endpoint = `https://api.pexels.com/v1/search?query=${encodeURIComponent(
      query
    )}&per_page=6&locale=en-US`;
    const res = await fetch(endpoint, {
      headers: { Authorization: apiKey },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      attempts.push(`pexels:http-${res.status}`);
      return [];
    }
    const data = await res.json();
    const photos = Array.isArray(data?.photos) ? data.photos : [];
    attempts.push(`pexels:hits-${photos.length}`);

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
  } catch (err: any) {
    attempts.push(`pexels:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 圖源 E：Unsplash 情境圖庫（選配）
async function searchUnsplashImages(
  query: string,
  attempts: string[]
): Promise<SearchCandidate[]> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    attempts.push('unsplash:no-key');
    return [];
  }
  if (!query) return [];
  try {
    const endpoint = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
      query
    )}&per_page=6`;
    const res = await fetch(endpoint, {
      headers: { Authorization: `Client-ID ${accessKey}` },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      attempts.push(`unsplash:http-${res.status}`);
      return [];
    }
    const data = await res.json();
    const results = Array.isArray(data?.results) ? data.results : [];
    attempts.push(`unsplash:hits-${results.length}`);

    return results
      .filter((p: any) => p?.urls?.raw || p?.urls?.regular)
      .map((p: any) => {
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
  } catch (err: any) {
    attempts.push(`unsplash:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 免金鑰圖源 F：Openverse 公開授權圖片
async function searchOpenverseImages(
  query: string,
  attempts: string[]
): Promise<SearchCandidate[]> {
  if (!query) return [];
  try {
    const endpoint = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(
      query
    )}&license_type=commercial&page_size=8`;

    const res = await fetch(endpoint, {
      headers: { 'User-Agent': WIKIMEDIA_UA },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      attempts.push(`openverse:http-${res.status}`);
      return [];
    }

    const data = await res.json();
    const results = Array.isArray(data?.results) ? data.results : [];
    attempts.push(`openverse(${query}):hits-${results.length}`);

    return results
      .filter((img: any) => typeof (img?.url || img?.thumbnail) === 'string')
      .map((img: any) => {
        const licenseLabel = img.license
          ? `CC-${String(img.license).toUpperCase()}`
          : 'Openverse';
        const author = img.creator ? ` · ${img.creator}` : '';
        return {
          imageUrl: img.url || img.thumbnail,
          thumbnailUrl: typeof img.thumbnail === 'string' ? img.thumbnail : undefined,
          pageUrl:
            typeof img.foreign_landing_url === 'string'
              ? img.foreign_landing_url
              : undefined,
          title: typeof img.title === 'string' ? img.title : undefined,
          source: 'openverse.org',
          width: Number(img.width) || undefined,
          height: Number(img.height) || undefined,
          license: `Openverse ${licenseLabel}${author}`,
        };
      });
  } catch (err: any) {
    attempts.push(`openverse:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 免金鑰圖源 G：Wikimedia Commons（實景/文化/歷史圖庫）
async function searchWikimediaCandidates(
  query: string,
  attempts: string[]
): Promise<SearchCandidate[]> {
  if (!query) return [];
  try {
    const endpoint = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      `filetype:bitmap ${query}`
    )}&gsrnamespace=6&gsrlimit=4&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=960&format=json`;

    const res = await fetch(endpoint, {
      headers: { 'User-Agent': WIKIMEDIA_UA },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      attempts.push(`wikimedia:http-${res.status}`);
      return [];
    }

    const data = await res.json();
    const pages = data?.query?.pages;
    if (!pages) {
      attempts.push('wikimedia:hits-0');
      return [];
    }

    const list = (Object.values(pages) as any[])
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

    attempts.push(`wikimedia:hits-${list.length}`);
    return list;
  } catch (err: any) {
    attempts.push(`wikimedia:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 圖源 H：Google Places API (New)（實體地標實拍圖）
async function searchGooglePlaceImage(
  placesQuery: string,
  attempts: string[]
): Promise<FetchedImage | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    attempts.push('places:no-key');
    return null;
  }
  if (!placesQuery) return null;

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

    if (!searchRes.ok) {
      attempts.push(`places:http-${searchRes.status}`);
      return null;
    }
    const searchData = await searchRes.json();
    const photoName = searchData?.places?.[0]?.photos?.[0]?.name;
    if (!photoName) {
      attempts.push('places:no-photo');
      return null;
    }

    const photoMediaUrl = `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=960&key=${apiKey}`;
    const dl = await imageUrlToDataUrl(photoMediaUrl, { attempts });
    if (!dl) return null;

    return {
      dataUrl: dl.dataUrl,
      byteLength: dl.byteLength,
      license: 'Google Places Photo',
      sourceUrl: '',
    };
  } catch (err: any) {
    attempts.push(`places:err-${err?.name || 'fetch'}`);
    return null;
  }
}

// 核心分流：依 asset_type 派發給最適合的圖源鏈
async function resolveImageByAssetType(
  item: CatalogItem,
  groundingUrls: string[],
  claimedUrls: Set<string>
): Promise<{
  fetched: FetchedImage | null;
  reason?: string;
  assetType: AssetType;
  attempts: string[];
}> {
  const attempts: string[] = [];
  const assetType = inferAssetType(item);
  const queryZh = item.image_query_zh?.trim() || item.name?.trim() || '';
  const queryEn = item.image_query_en?.trim() || item.english_name?.trim() || '';

  // 嚴格尊重空字串：僅在 landmark 才允許拿 english_name / name 查 Wikimedia 或 Places
  const wikiQuery =
    item.wikimedia_query?.trim() ||
    (assetType === 'landmark' ? item.english_name?.trim() || '' : '');
  const placeQuery =
    item.places_query?.trim() ||
    (assetType === 'landmark' ? `${item.name} ${item.location || ''}`.trim() : '');

  const trySerp = async (
    q: string,
    requireRelevance: boolean
  ): Promise<FetchedImage | null> => {
    if (!q) return null;
    const serperRaw = await searchSerperImages(q, attempts);
    const serper = rankCandidates(serperRaw, item, requireRelevance, attempts);
    const fromSerper = await tryDownloadCandidates(serper, claimedUrls, { attempts });
    if (fromSerper) return fromSerper;

    const serpApiRaw = await searchSerpApiImages(q, attempts);
    const serpApi = rankCandidates(serpApiRaw, item, requireRelevance, attempts);
    return tryDownloadCandidates(serpApi, claimedUrls, { attempts });
  };

  const tryStock = async (q: string): Promise<FetchedImage | null> => {
    if (!q) return null;
    const cleanQ = simplifyStockQuery(q, 5);
    if (!cleanQ) return null;

    const pexels = await searchPexelsImages(cleanQ, attempts);
    const fromPexels = await tryDownloadCandidates(pexels, claimedUrls, { attempts });
    if (fromPexels) return fromPexels;

    const unsplash = await searchUnsplashImages(cleanQ, attempts);
    const fromUnsplash = await tryDownloadCandidates(unsplash, claimedUrls, { attempts });
    if (fromUnsplash) return fromUnsplash;

    // 免金鑰主力：Openverse（若 5 詞查無可用圖，自動縮減為 3 詞重試）
    const ovFull = await searchOpenverseImages(cleanQ, attempts);
    const fromOvFull = await tryDownloadCandidates(ovFull, claimedUrls, {
      descriptiveUA: true,
      attempts,
    });
    if (fromOvFull) return fromOvFull;

    const shortWords = cleanQ.split(/\s+/);
    if (shortWords.length > 3) {
      const shortQ = shortWords.slice(0, 3).join(' ');
      const ovShort = await searchOpenverseImages(shortQ, attempts);
      const fromOvShort = await tryDownloadCandidates(ovShort, claimedUrls, {
        descriptiveUA: true,
        attempts,
      });
      if (fromOvShort) return fromOvShort;
    }

    return null;
  };

  // 路線 1：真實商品主圖 / 品牌細節（嚴禁退回無關風景圖或通用圖庫充數）
  if (assetType === 'product_packshot' || assetType === 'brand_detail') {
    const pageCandidates: string[] = [];
    if (item.official_page_url && isLikelyDetailPageUrl(item.official_page_url)) {
      pageCandidates.push(item.official_page_url);
    } else if (item.official_page_url) {
      attempts.push('official_page_url:skip-root');
    }
    pageCandidates.push(...pickMatchingGroundingUrls(item, groundingUrls));

    const uniquePages = Array.from(new Set(pageCandidates));
    for (let i = 0; i < uniquePages.length; i++) {
      const metaCands = rankCandidates(
        await extractPageProductImages(uniquePages[i], item, attempts),
        item,
        false,
        attempts
      );
      const fromPage = await tryDownloadCandidates(metaCands, claimedUrls, { attempts });
      if (fromPage) return { fetched: fromPage, assetType, attempts };
    }

    // 優先使用 Serper / SerpApi（若有設定金鑰）
    const fromSerpZh = await trySerp(queryZh, assetType === 'product_packshot');
    if (fromSerpZh) return { fetched: fromSerpZh, assetType, attempts };

    if (queryEn && queryEn !== queryZh) {
      const fromSerpEn = await trySerp(queryEn, assetType === 'product_packshot');
      if (fromSerpEn) return { fetched: fromSerpEn, assetType, attempts };
    }

    // 若無 SERP 金鑰或 SERP 未命中，用既有 GEMINI_API_KEY 接地反查真實商品頁
    const groundedPages = await findProductPagesWithGeminiGrounding(item, attempts);
    for (let i = 0; i < groundedPages.length; i++) {
      const gMeta = rankCandidates(
        await extractPageProductImages(groundedPages[i], item, attempts),
        item,
        false,
        attempts
      );
      const fromG = await tryDownloadCandidates(gMeta, claimedUrls, { attempts });
      if (fromG) return { fetched: fromG, assetType, attempts };
    }

    // 僅 brand_detail 允許退回情境圖庫找材質/氛圍細節；product_packshot 不亂塞圖庫
    if (assetType === 'brand_detail' && queryEn) {
      const fromStock = await tryStock(queryEn);
      if (fromStock) return { fetched: fromStock, assetType, attempts };
    }

    return {
      fetched: null,
      assetType,
      attempts,
      reason:
        '真實商品頁、接地反查與圖片搜尋皆未取得有效商品圖（部分電商會阻擋伺服器直抓，可改設免費 SERPER_API_KEY 或手動替換圖檔）',
    };
  }

  // 路線 2：使用情境 / 知識場景圖（Pexels → Unsplash → Openverse 免金鑰 → SERP）
  if (assetType === 'product_lifestyle' || assetType === 'scene') {
    const fromStock = await tryStock(queryEn || queryZh);
    if (fromStock) return { fetched: fromStock, assetType, attempts };

    const fromSerp = await trySerp(queryZh || queryEn, false);
    if (fromSerp) return { fetched: fromSerp, assetType, attempts };

    if (wikiQuery) {
      const wikiCands = await searchWikimediaCandidates(wikiQuery, attempts);
      const fromWiki = await tryDownloadCandidates(wikiCands, claimedUrls, {
        descriptiveUA: true,
        attempts,
      });
      if (fromWiki) return { fetched: fromWiki, assetType, attempts };
    }

    return {
      fetched: null,
      assetType,
      attempts,
      reason: '情境圖庫（含免金鑰 Openverse）與備援圖源皆未命中有效圖片',
    };
  }

  // 路線 3：實體地標 / 文化景點（Wikimedia → Google Places → 情境圖庫 → SERP）
  if (wikiQuery) {
    const wikiCands = await searchWikimediaCandidates(wikiQuery, attempts);
    const fromWiki = await tryDownloadCandidates(wikiCands, claimedUrls, {
      descriptiveUA: true,
      attempts,
    });
    if (fromWiki) return { fetched: fromWiki, assetType, attempts };
  }

  if (placeQuery) {
    const fromPlace = await searchGooglePlaceImage(placeQuery, attempts);
    if (fromPlace) return { fetched: fromPlace, assetType, attempts };
  }

  const fromStock = await tryStock(queryEn || wikiQuery);
  if (fromStock) return { fetched: fromStock, assetType, attempts };

  const fromSerp = await trySerp(queryZh || placeQuery, false);
  if (fromSerp) return { fetched: fromSerp, assetType, attempts };

  return {
    fetched: null,
    assetType,
    attempts,
    reason: 'Wikimedia、Google Places 與備援圖源皆未命中有效圖片',
  };
}

function parseCatalogJson(text: string): CatalogItem[] | null {
  const match = text.match(
    /\[ATTRACTION_CATALOG_START\]([\s\S]*?)\[ATTRACTION_CATALOG_END\]/
  );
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
      return setCorsHeaders(
        NextResponse.json({ error: '缺少 Step 1 文本內容' }, { status: 400 })
      );
    }

    const catalog = parseCatalogJson(text);
    if (catalog === null) {
      return setCorsHeaders(
        NextResponse.json({ error: '無法解析視覺清單 JSON 格式' }, { status: 422 })
      );
    }
    if (catalog.length === 0) {
      return setCorsHeaders(
        NextResponse.json({ success: true, figures: [], failed: [] })
      );
    }

    const claimedUrls = new Set<string>();
    const results = await Promise.all(
      catalog.map(async (item, index) => {
        const { fetched, reason, assetType, attempts } =
          await resolveImageByAssetType(item, groundingUrls, claimedUrls);

        if (!fetched) {
          return {
            ok: false as const,
            failed: {
              id: item.id,
              name: item.name,
              assetType,
              reason: reason || '下載失敗',
              attempts,
            },
          };
        }

        // 完整保留前端既有 ExtractedFigure 六個欄位，並附上選用中繼資料
        return {
          ok: true as const,
          catalogId: item.id,
          name: item.name,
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

    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      if (!r.ok) {
        failedItems.push(r.failed);
        continue;
      }
      if (totalDataUrlChars + r.figure.dataUrl.length > MAX_TOTAL_DATAURL_CHARS) {
        failedItems.push({
          id: r.catalogId,
          name: r.name,
          assetType: r.figure.assetType,
          reason: '已達單次回應 Base64 容量安全上限（建議改存雲端空間回傳網址）',
          attempts: ['payload-cap'],
        });
        continue;
      }
      totalDataUrlChars += r.figure.dataUrl.length;
      validFigures.push(r.figure);
    }

    // 僅回傳布林值，方便從 DevTools Network 一秒排查金鑰狀態（穩定後可移除）
    const envStatus = {
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
      groundingModel: GEMINI_GROUNDING_MODEL,
      hasSerperKey: Boolean(process.env.SERPER_API_KEY),
      hasSerpApiKey: Boolean(process.env.SERPAPI_API_KEY),
      hasPexelsKey: Boolean(process.env.PEXELS_API_KEY),
      hasUnsplashKey: Boolean(process.env.UNSPLASH_ACCESS_KEY),
      hasPlacesKey: Boolean(
        process.env.GOOGLE_PLACES_API_KEY || process.env.GEMINI_API_KEY
      ),
      groundingUrlsCount: groundingUrls.length,
    };

    return setCorsHeaders(
      NextResponse.json({
        success: true,
        envStatus,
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
