import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 60;

type AssetType =
  | 'product_packshot'
  | 'product_lifestyle'
  | 'brand_detail'
  | 'restaurant'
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
  'restaurant',
  'landmark',
  'scene',
]);

// 使用路徑/分隔字元邊界比對，避免誤殺含有 icon / banner 等子字串的正常圖檔名
const BAD_URL_TOKEN_REGEX =
  /(?:^|[/_.\-?&=])(logo|icon|icons|sprite|banner|badge|watermark|avatar|placeholder|spacer|pixel|favicon|loading|blank)(?:[/_.\-?&=]|$)/i;

const LOCALE_HOME_PATH_REGEX =
  /^\/(tw|zh|zh-tw|zh-hant|zh-cn|en|en-us|en-gb|ja|jp|hk|sg|cn)$/i;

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
  'jp',
  'japan',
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
  'restaurant',
  'cafe',
  'coffee',
  'shop',
  'store',
  'hotel',
  'temple',
  'shrine',
  'park',
  'station',
]);

// 地點/餐廳名稱比對時排除的通用詞，降低「某某拉麵」誤配「另一家拉麵」的機率
const GENERIC_PLACE_BIGRAMS = new Set([
  '咖啡',
  '拉麵',
  '餐廳',
  '小吃',
  '美食',
  '料理',
  '居酒',
  '酒屋',
  '火鍋',
  '燒肉',
  '甜點',
  '茶飲',
  '飲料',
  '門市',
  '總店',
  '分店',
  '本店',
  '台灣',
  '日本',
  '台北',
  '新北',
  '台中',
  '台南',
  '高雄',
  '東京',
  '大阪',
  '京都',
  '飯店',
  '酒店',
  '民宿',
  '旅館',
  '車站',
  '公園',
  '夜市',
  '老街',
  '市場',
  '神社',
  '廣場',
  '大樓',
  '百貨',
  '推薦',
  '必吃',
  '必訪',
  '景點',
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

const FETCHABLE_RETAIL_HINTS = [
  'pchome.com.tw',
  'books.com.tw',
  'yahoo.com',
  'pinkoi.com',
  'eslite.com',
  'rakuten.com.tw',
  'idodo.com.tw',
  'mi.com',
  'nakay.com.tw',
  'costco.com.tw',
  'watsons.com.tw',
  'cosmed.com.tw',
  'pxmart.com.tw',
];

const ANTI_BOT_RETAIL_HINTS = ['momoshop.com.tw', 'shopee.tw'];

const FETCHABLE_RESTAURANT_HINTS = [
  'inline.app',
  'ichefpos.com',
  'eztable.com',
  'opentable.com',
  'opentable.com.tw',
  'opentable.jp',
  'tabelog.com',
  'gnavi.co.jp',
  'hotpepper.jp',
  'pixnet.net',
  'walkerland.com.tw',
  'popdaily.com.tw',
  'bella.tw',
  'storm.mg',
  'udn.com',
  'tvbs.com.tw',
  'travel.taipei',
  'taiwan.net.tw',
  'eslite.com',
  'pinkoi.com',
];

const FETCHABLE_LANDMARK_HINTS = [
  'gov.tw',
  'org.tw',
  'wikipedia.org',
  'travel.taipei',
  'taiwan.net.tw',
  'jnto.go.jp',
  'japan-guide.com',
  'klook.com',
  'kkday.com',
  'pixnet.net',
  'walkerland.com.tw',
  'udn.com',
  'tvbs.com.tw',
  'storm.mg',
  'trip.com',
];

const BLOCKED_PAGE_HOSTS = [
  'facebook.com',
  'instagram.com',
  'threads.net',
  'tiktok.com',
  'x.com',
  'twitter.com',
  'accounts.google.com',
];

const ANTI_BOT_PLACE_HINTS = [
  'momoshop.com.tw',
  'shopee.tw',
  'facebook.com',
  'instagram.com',
  'threads.net',
  'x.com',
  'twitter.com',
  'tiktok.com',
  'google.com/maps',
  'maps.app.goo.gl',
];

const PRODUCT_LD_TYPES = new Set(['Product']);
const PLACE_LD_TYPES = new Set([
  'Restaurant',
  'FoodEstablishment',
  'LocalBusiness',
  'CafeOrCoffeeShop',
  'Bakery',
  'BarOrPub',
  'IceCreamShop',
  'FastFoodRestaurant',
  'TouristAttraction',
  'LandmarksOrHistoricalBuildings',
  'Place',
  'LodgingBusiness',
  'Hotel',
  'Store',
  'Article',
  'BlogPosting',
  'NewsArticle',
]);

const MIN_IMAGE_BYTES = 5_000;
const MAX_SINGLE_BYTES = 900_000;
const MAX_TOTAL_DATAURL_CHARS = 3_800_000;
const GROUNDED_PAGE_BUDGET_MS = 28_000;

const WIKIMEDIA_UA =
  'OmniScriptPro/1.0 (https://omni-script-pro.vercel.app; contact@omniscript.pro)';
const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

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

function decodeHtmlEntities(raw: string): string {
  return raw
    .replace(/&amp;/gi, '&')
    .replace(/&#38;/g, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x2F;/gi, '/')
    .trim();
}

function normalizeMatchText(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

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

// 擋掉純首頁與純語系首頁（例如 https://www.idodo.com.tw/ 與 https://www.mi.com/tw/）
function isLikelyDetailPageUrl(rawUrl: string): boolean {
  if (!isSafeHttpUrl(rawUrl)) return false;
  try {
    const parsed = new URL(rawUrl);
    const path = parsed.pathname.replace(/\/+$/, '');
    if (!parsed.search) {
      if (!path) return false;
      if (LOCALE_HOME_PATH_REGEX.test(path)) return false;
    }
    return true;
  } catch {
    return false;
  }
}

function isCleanImageUrl(url: string): boolean {
  if (!isSafeHttpUrl(url)) return false;
  const lower = url.toLowerCase();
  if (/\.svg(\?|$)|\.ico(\?|$)/.test(lower)) return false;
  if (BAD_URL_TOKEN_REGEX.test(lower)) return false;
  return true;
}

function inferAssetType(item: CatalogItem): AssetType {
  if (item.asset_type && VALID_ASSET_TYPES.has(item.asset_type)) {
    return item.asset_type;
  }
  return 'landmark';
}

function isBlockedPageHost(finalUrl: string): string | null {
  try {
    const parsed = new URL(finalUrl);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const lowerUrl = finalUrl.toLowerCase();
    for (let i = 0; i < BLOCKED_PAGE_HOSTS.length; i++) {
      const blocked = BLOCKED_PAGE_HOSTS[i];
      if (host === blocked || host.endsWith(`.${blocked}`)) {
        return host;
      }
    }
    if (lowerUrl.includes('google.com/maps')) {
      return 'google.com/maps';
    }
    return null;
  } catch {
    return null;
  }
}

// 檢查標題或網址是否命中指定網域（避免短字串如 "mi" 誤中 "mini"，且含 "/" 路徑不拆 label）
function matchesDomainHint(
  lowerTitle: string,
  lowerUri: string,
  domains: string[]
): boolean {
  for (let i = 0; i < domains.length; i++) {
    const domain = domains[i];
    if (lowerUri.includes(domain) || lowerTitle.includes(domain)) return true;
    if (domain.indexOf('/') !== -1) continue;
    const label = domain.split('.')[0];
    if (label.length >= 4 && lowerTitle.includes(label)) return true;
  }
  return false;
}

// 萃取型號代碼（如 AFG-18、A2663 等）與規格數字（如 10000、20000）
function extractModelAndSpecs(item: CatalogItem): {
  modelCodes: string[];
  specNumbers: string[];
} {
  const combined = `${item.name || ''} ${item.english_name || ''} ${item.image_query_zh || ''}`;
  const modelRaw = combined.match(/\b[A-Za-z]{2,8}[-_]?\d{2,}[A-Za-z0-9\-]*\b/g) || [];
  const modelCodes = Array.from(
    new Set(
      modelRaw
        .map((m) => m.toLowerCase())
        .filter((m) => !/^(1080p|720p|4k|usb\d?|pd\d+)$/i.test(m))
    )
  );

  const numRaw = combined.match(/\b\d{4,6}\b/g) || [];
  const specNumbers = Array.from(new Set(numRaw));
  return { modelCodes, specNumbers };
}

function extractBrandAndSpec(item: CatalogItem): {
  brand: string;
  coreText: string;
  packNumber: string;
} {
  const rawName = (item.name || '').trim();
  const packMatch = rawName.match(/(\d{1,4})\s*(?:入|包|片|顆|盒|罐|瓶|袋)/);
  const packNumber = packMatch ? packMatch[1] : '';

  const parts = rawName.split(/\s+/).filter((p) => p.length > 0);
  const brand =
    parts.length >= 2 && parts[0].length >= 2 && parts[0].length <= 8
      ? parts[0]
      : '';

  const rest = brand ? parts.slice(1).join(' ') : rawName;
  const coreText = rest
    .replace(/\b[A-Za-z]{2,8}[-_]?\d{2,}[A-Za-z0-9\-]*\b/g, ' ')
    .replace(
      /\d{1,4}\s*(?:入|包|片|顆|盒|罐|瓶|袋|ml|g|kg|pcs)(?:分享盒|獨享盒|禮盒|箱裝|組)?/gi,
      ' '
    )
    .replace(
      /官方圖|官方商品圖|白底商品圖|產品主圖|獨享迷你盒|迷你盒|分享盒|獨享|禮盒|鐵盒|盒裝|箱裝|白底|主圖|商品圖|台灣版|官方|產品/g,
      ' '
    )
    .replace(/\s+/g, ' ')
    .trim();

  return { brand, coreText, packNumber };
}

function getMatchTokens(item: CatalogItem): {
  brandLower: string;
  ascii: string[];
  cjk2: string[];
  cjk3: string[];
  modelCodes: string[];
  specNumbers: string[];
  packNumber: string;
} {
  const { brand, coreText, packNumber } = extractBrandAndSpec(item);
  const combined = normalizeMatchText(`${item.name || ''} ${item.english_name || ''}`);
  const asciiRaw = combined.match(/[a-z0-9][a-z0-9\-]{1,}/g) || [];
  const ascii = Array.from(
    new Set(
      asciiRaw.filter((t) => !GENERIC_EN_STOPWORDS.has(t) && !/^\d+$/.test(t))
    )
  );

  // 非品牌區同時切 2 字詞與 3 字詞（含日文假名與漢字）
  const strippedCore = coreText.replace(
    /綜合|經典|精選|旗艦|限定|熱銷|口味|台灣/g,
    ' '
  );
  const segments = strippedCore.match(/[\u3040-\u30ff\u4e00-\u9fff]{2,}/g) || [];
  const cjk2: string[] = [];
  const cjk3: string[] = [];
  for (let s = 0; s < segments.length; s++) {
    const seg = segments[s];
    const limit = Math.min(seg.length, 10);
    for (let i = 0; i <= limit - 2; i++) {
      cjk2.push(seg.slice(i, i + 2));
    }
    if (seg.length === 2) continue;
    for (let i = 0; i <= limit - 3; i++) {
      cjk3.push(seg.slice(i, i + 3));
    }
  }

  const { modelCodes, specNumbers } = extractModelAndSpecs(item);
  return {
    brandLower: normalizeMatchText(brand),
    ascii,
    cjk2: Array.from(new Set(cjk2)),
    cjk3: Array.from(new Set(cjk3)),
    modelCodes,
    specNumbers,
    packNumber,
  };
}

function countRelevanceHits(text: string, item: CatalogItem): number {
  if (!text) return 0;
  const lower = normalizeMatchText(text);
  const compact = lower.replace(/[\s/／・·()（）,，、\-_|]+/g, '');
  const tokens = getMatchTokens(item);

  let hits = 0;
  if (tokens.brandLower && compact.includes(tokens.brandLower)) hits += 2;
  for (let i = 0; i < tokens.modelCodes.length; i++) {
    if (lower.includes(tokens.modelCodes[i])) hits += 4;
  }
  for (let i = 0; i < tokens.ascii.length; i++) {
    if (lower.includes(tokens.ascii[i])) hits += 1;
  }
  for (let i = 0; i < tokens.cjk2.length; i++) {
    if (compact.includes(tokens.cjk2[i])) hits += 1;
  }
  for (let i = 0; i < tokens.cjk3.length; i++) {
    if (compact.includes(tokens.cjk3[i])) hits += 1;
  }
  for (let i = 0; i < tokens.specNumbers.length; i++) {
    if (lower.includes(tokens.specNumbers[i])) hits += 1;
  }
  return hits;
}

function isRelevantProductText(text: string, item: CatalogItem): boolean {
  if (!text) return false;
  const lower = normalizeMatchText(text);
  const compact = lower.replace(/[\s/／・·()（）,，、\-_|]+/g, '');
  const tokens = getMatchTokens(item);

  for (let i = 0; i < tokens.modelCodes.length; i++) {
    if (lower.includes(tokens.modelCodes[i])) return true;
  }

  let coreHits = 0;
  for (let i = 0; i < tokens.cjk2.length; i++) {
    if (compact.includes(tokens.cjk2[i])) coreHits += 1;
  }
  if (tokens.brandLower && compact.includes(tokens.brandLower)) {
    if (tokens.cjk2.length === 0 || coreHits >= 1) return true;
    return false;
  }

  if (coreHits >= 2) return true;

  return countRelevanceHits(text, item) >= 2;
}

function buildPChomeSearchQueries(item: CatalogItem): string[] {
  const queries: string[] = [];
  const { brand, coreText, packNumber } = extractBrandAndSpec(item);
  const { modelCodes } = extractModelAndSpecs(item);

  if (modelCodes.length > 0) {
    const codeUpper = modelCodes[0].toUpperCase();
    if (brand && !codeUpper.includes(brand.toUpperCase())) {
      queries.push(`${brand} ${codeUpper}`);
    }
    queries.push(codeUpper);
  }

  const noFlavor = coreText
    .replace(/^(綜合|經典|精選|旗艦|限定|熱銷)/, '')
    .trim();

  if (brand && noFlavor) {
    if (packNumber) queries.push(`${brand} ${noFlavor} ${packNumber}入`);
    queries.push(`${brand} ${noFlavor}`);
    if (coreText !== noFlavor) queries.push(`${brand} ${coreText}`);

    if (noFlavor.length >= 4) {
      const head2 = noFlavor.slice(0, 2);
      const tail2 = noFlavor.slice(-2);
      if (/^[\u4e00-\u9fff]{2}$/.test(head2)) queries.push(`${brand} ${head2}`);
      if (/^[\u4e00-\u9fff]{2}$/.test(tail2) && tail2 !== head2) {
        queries.push(`${brand} ${tail2}`);
      }
    }
  } else if (coreText) {
    queries.push(coreText);
  }

  if (noFlavor && noFlavor.length >= 3) {
    queries.push(noFlavor);
  }

  return Array.from(new Set(queries.filter((q) => q.length >= 2))).slice(0, 4);
}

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
      options?.attempts?.push('dl-bad-ctype');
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
      claimedUrls.add(url);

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
  const hasTokens =
    Boolean(tokens.brandLower) ||
    tokens.ascii.length > 0 ||
    tokens.cjk2.length > 0 ||
    tokens.modelCodes.length > 0;

  const scored = candidates.map((c) => {
    let score = 0;
    const targetText = `${c.imageUrl} ${c.pageUrl || ''} ${c.source || ''}`.toLowerCase();
    const titleLower = (c.title || '').toLowerCase();
    const relevanceHits = countRelevanceHits(
      `${c.title || ''} ${c.pageUrl || ''} ${c.imageUrl}`,
      item
    );

    if (relevanceHits > 0) {
      score += Math.min(relevanceHits * 18, 90);
    }

    if (
      tokens.packNumber &&
      new RegExp(`(?:^|[^0-9])${tokens.packNumber}\\s*(?:入|包|片|顆|盒|罐|瓶)`).test(
        titleLower
      )
    ) {
      score += 25;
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
    const matched = scored.filter((x) =>
      isRelevantProductText(`${x.c.title || ''} ${x.c.pageUrl || ''}`, item)
    );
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

// 免金鑰台灣商品主圖主力：PChome 24h 公開商品搜尋 API（v3.3 + v4.3 雙相容）
async function searchPChomeProductImages(
  item: CatalogItem,
  attempts: string[]
): Promise<SearchCandidate[]> {
  const queries = buildPChomeSearchQueries(item);
  const collected: SearchCandidate[] = [];

  for (let qi = 0; qi < queries.length; qi++) {
    const q = queries[qi];
    const endpoints = [
      `https://ecshweb.pchome.com.tw/search/v3.3/all/results?q=${encodeURIComponent(
        q
      )}&page=1&sort=rnk/dc`,
      `https://ecshweb.pchome.com.tw/search/v4.3/all/results?q=${encodeURIComponent(
        q
      )}&page=1&sort=rnk/dc`,
    ];

    for (let ei = 0; ei < endpoints.length; ei++) {
      try {
        const res = await fetch(endpoints[ei], {
          headers: {
            'User-Agent': BROWSER_UA,
            Referer: 'https://24h.pchome.com.tw/',
            Accept: 'application/json, text/plain, */*',
          },
          signal: AbortSignal.timeout(7000),
        });
        if (!res.ok) {
          attempts.push(`pchome-v${ei === 0 ? '3' : '4'}:http-${res.status}`);
          continue;
        }
        const data = await res.json();
        const prods = Array.isArray(data?.prods)
          ? data.prods
          : Array.isArray(data?.Prods)
          ? data.Prods
          : [];

        if (prods.length === 0) {
          if (ei === 0) continue;
          attempts.push(`pchome(${q}):hits-0`);
          break;
        }

        let matchedThisQuery = 0;
        for (let pi = 0; pi < Math.min(prods.length, 15); pi++) {
          const p = prods[pi];
          const prodId = String(p?.Id || p?.id || '').trim();
          const prodName = String(p?.name || p?.Name || '').trim();
          const picPath = String(p?.picB || p?.PicB || p?.picS || p?.PicS || '').trim();
          if (!picPath || !prodName) continue;

          if (!isRelevantProductText(prodName, item)) {
            continue;
          }

          const imageUrl = picPath.startsWith('http')
            ? picPath
            : picPath.startsWith('//')
            ? `https:${picPath}`
            : `https://d.ecimg.tw${picPath.startsWith('/') ? '' : '/'}${picPath}`;
          const thumbnailUrl = picPath.startsWith('http')
            ? undefined
            : picPath.startsWith('//')
            ? undefined
            : `https://cs-b.ecimg.tw${picPath.startsWith('/') ? '' : '/'}${picPath}`;

          collected.push({
            imageUrl,
            thumbnailUrl,
            pageUrl: prodId
              ? `https://24h.pchome.com.tw/prod/${prodId}`
              : 'https://24h.pchome.com.tw/',
            title: prodName,
            source: '24h.pchome.com.tw',
            license: 'PChome 24h',
          });
          matchedThisQuery += 1;
        }

        attempts.push(`pchome(${q}):raw-${prods.length}/rel-${matchedThisQuery}`);
        if (matchedThisQuery > 0) {
          return rankCandidates(collected, item, true, attempts);
        }
        break;
      } catch (err: any) {
        attempts.push(`pchome-v${ei === 0 ? '3' : '4'}:err-${err?.name || 'fetch'}`);
      }
    }
  }

  return rankCandidates(collected, item, true, attempts);
}

// 圖源 A：從官方頁 / 訂位頁 / 食記與旅遊文章擷取 JSON-LD image 或 og:image
function extractJsonLdImages(
  node: any,
  allowedTypes: Set<string>,
  out: string[] = []
): string[] {
  if (!node) return out;
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) {
      extractJsonLdImages(node[i], allowedTypes, out);
    }
    return out;
  }
  if (typeof node !== 'object') return out;

  const rawType = node['@type'];
  let isMatch = false;
  if (typeof rawType === 'string') {
    isMatch = allowedTypes.has(rawType);
  } else if (Array.isArray(rawType)) {
    for (let i = 0; i < rawType.length; i++) {
      if (typeof rawType[i] === 'string' && allowedTypes.has(rawType[i])) {
        isMatch = true;
        break;
      }
    }
  }

  if (isMatch && node.image) {
    const imgs = Array.isArray(node.image) ? node.image : [node.image];
    for (let i = 0; i < imgs.length; i++) {
      const img = imgs[i];
      if (typeof img === 'string') out.push(img);
      else if (typeof img?.url === 'string') out.push(img.url);
      else if (typeof img?.contentUrl === 'string') out.push(img.contentUrl);
    }
  }
  if (node['@graph']) extractJsonLdImages(node['@graph'], allowedTypes, out);
  return out;
}

async function extractPageImages(
  pageUrl: string,
  item: CatalogItem,
  attempts: string[],
  options?: { allowPlaceTypes?: boolean }
): Promise<SearchCandidate[]> {
  if (!isLikelyDetailPageUrl(pageUrl)) {
    attempts.push('page:skip-root');
    return [];
  }
  const initialBlocked = isBlockedPageHost(pageUrl);
  if (initialBlocked) {
    attempts.push(`page:skip-blocked-${initialBlocked}`);
    return [];
  }

  try {
    const res = await fetch(pageUrl, {
      headers: {
        'User-Agent': BROWSER_UA,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'zh-TW,zh;q=0.9,ja;q=0.8,en;q=0.7',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(5500),
    });
    if (!res.ok) {
      attempts.push(`page:http-${res.status}`);
      return [];
    }

    const finalUrl = res.url || pageUrl;
    if (!isLikelyDetailPageUrl(finalUrl)) {
      attempts.push('page:redirected-root');
      return [];
    }
    const finalBlocked = isBlockedPageHost(finalUrl);
    if (finalBlocked) {
      attempts.push(`page:skip-blocked-${finalBlocked}`);
      return [];
    }

    const ctype = (res.headers.get('content-type') || '').toLowerCase();
    if (!ctype.includes('text/html')) {
      attempts.push('page:non-html');
      return [];
    }

    const html = await res.text();
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const pageTitle = titleMatch
      ? decodeHtmlEntities(titleMatch[1].replace(/\s+/g, ' ').trim())
      : '';

    const tokens = getMatchTokens(item);
    const hasTokens =
      Boolean(tokens.brandLower) ||
      tokens.ascii.length > 0 ||
      tokens.cjk2.length > 0 ||
      tokens.modelCodes.length > 0;
    if (
      hasTokens &&
      pageTitle &&
      countRelevanceHits(`${pageTitle} ${finalUrl}`, item) === 0
    ) {
      attempts.push('page:irrelevant');
      return [];
    }

    const found: string[] = [];
    const allowedTypes = options?.allowPlaceTypes ? PLACE_LD_TYPES : PRODUCT_LD_TYPES;

    const ldRegex =
      /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let m: RegExpExecArray | null;
    while ((m = ldRegex.exec(html)) !== null) {
      try {
        extractJsonLdImages(JSON.parse(m[1].trim()), allowedTypes, found);
      } catch {
        // 忽略單段不合法的 JSON-LD
      }
    }

    const metaPatterns = [
      /<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image(?::secure_url)?["']/i,
      /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i,
      /<meta[^>]+itemprop=["']image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+itemprop=["']image["']/i,
      /<link[^>]+rel=["']image_src["'][^>]+href=["']([^"']+)["']/i,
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
              const cleaned = decodeHtmlEntities(raw);
              return new URL(cleaned, finalUrl).toString();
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

function pickMatchingGroundingUrls(
  item: CatalogItem,
  groundingUrls: string[]
): string[] {
  if (!groundingUrls.length) return [];
  const scored = groundingUrls
    .filter((u) => isLikelyDetailPageUrl(u) && !isBlockedPageHost(u))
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

// 零新金鑰補查：既有 GEMINI_API_KEY + Google 搜尋接地反查真實商品/餐廳/景點頁
async function findPagesWithGeminiGrounding(
  item: CatalogItem,
  mode: 'product' | 'restaurant' | 'landmark',
  attempts: string[]
): Promise<string[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    attempts.push('gemini-ground:no-key');
    return [];
  }

  let promptText = '';
  let boostHints = FETCHABLE_RETAIL_HINTS;
  let penaltyHints = ANTI_BOT_RETAIL_HINTS;

  if (mode === 'product') {
    const { modelCodes } = extractModelAndSpecs(item);
    const query = `${item.name} ${modelCodes[0] || ''} ${item.english_name || ''}`.trim();
    promptText = `請用 Google 搜尋找出「${query}」在台灣的單一商品購買頁（品牌官方網站單品頁優先，其次為 PChome、全電商、博客來、Yahoo購物、Pinkoi、誠品等，避開首頁及 momo、蝦皮），只需列出 3 個網頁標題。`;
  } else if (mode === 'restaurant') {
    const query = `${item.name} ${item.location || ''} ${item.english_name || ''}`.trim();
    promptText = `請用 Google 搜尋找出「${query}」的官方網站、線上訂位頁（如 inline、EZTABLE、OpenTable、Tabelog）或介紹該店的食記專文（避開 Facebook、Instagram、Threads 與 Google 地圖頁面），只需列出 3 個網頁標題。`;
    boostHints = FETCHABLE_RESTAURANT_HINTS;
    penaltyHints = ANTI_BOT_PLACE_HINTS;
  } else {
    const query = `${item.name} ${item.location || ''} ${item.english_name || ''}`.trim();
    promptText = `請用 Google 搜尋找出「${query}」的官方觀光網站、維基百科或介紹該景點的專文（避開 Facebook、Instagram、Threads 與 Google 地圖頁面），只需列出 3 個網頁標題。`;
    boostHints = FETCHABLE_LANDMARK_HINTS;
    penaltyHints = ANTI_BOT_PLACE_HINTS;
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      GEMINI_GROUNDING_MODEL
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        tools: [{ google_search: {} }],
      }),
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok) {
      let detail = '';
      try {
        const errBody = await res.json();
        detail = String(errBody?.error?.message || '').slice(0, 60);
      } catch {
        // 忽略解析失敗
      }
      attempts.push(
        `gemini-ground:http-${res.status}${detail ? `(${detail})` : ''}`
      );
      return [];
    }

    const data = await res.json();
    const chunks = data?.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (!Array.isArray(chunks)) {
      attempts.push('gemini-ground:no-chunks');
      return [];
    }

    const scored: { uri: string; score: number }[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < chunks.length; i++) {
      const uri = chunks[i]?.web?.uri;
      const title = String(chunks[i]?.web?.title || '');
      if (
        typeof uri !== 'string' ||
        !isLikelyDetailPageUrl(uri) ||
        isBlockedPageHost(uri) ||
        seen.has(uri)
      ) {
        continue;
      }
      seen.add(uri);
      let score = countRelevanceHits(`${title} ${uri}`, item) * 10;
      const lowerTitle = title.toLowerCase();
      const lowerUri = uri.toLowerCase();
      if (matchesDomainHint(lowerTitle, lowerUri, penaltyHints)) {
        score -= 15;
      } else if (matchesDomainHint(lowerTitle, lowerUri, boostHints)) {
        score += 20;
      }
      scored.push({ uri, score });
    }

    scored.sort((a, b) => b.score - a.score);
    const topUrls = scored.slice(0, 8).map((x) => x.uri);
    attempts.push(`gemini-ground(${mode}):urls-${topUrls.length}`);
    return topUrls;
  } catch (err: any) {
    attempts.push(`gemini-ground:err-${err?.name || 'fetch'}`);
    return [];
  }
}

// 圖源 B：Serper.dev Google Images API（選配）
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

// 圖源 C：SerpApi Google Images API（選配）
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

// 圖源 D：Pexels（選配，僅用於情境圖／brand_detail）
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

// 圖源 E：Unsplash（選配，僅用於情境圖／brand_detail）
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

// 免金鑰圖源 F：Openverse（僅用於情境圖／brand_detail，不供地點/餐廳/商品主圖充數）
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

// 免金鑰圖源 G：Wikimedia Commons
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

// 嚴格比對 Google Places 候選店家/地標名稱，並以地區/路名替同名分店加分
function scoreGooglePlace(
  place: any,
  item: CatalogItem,
  placesQuery: string
): { nameScore: number; totalScore: number } {
  const displayNameRaw = String(place?.displayName?.text || '');
  const addressRaw = String(place?.formattedAddress || '');
  if (!displayNameRaw) return { nameScore: 0, totalScore: 0 };

  const normDisplay = normalizeMatchText(displayNameRaw);
  const compactDisplay = normDisplay.replace(/[\s/／・·()（）,，、\-_|]+/g, '');
  const normAddress = normalizeMatchText(addressRaw);
  const compactAddress = normAddress.replace(/[\s/／・·()（）,，、\-_|]+/g, '');

  const targetNameNorm = normalizeMatchText(item.name || '');
  const compactTargetName = targetNameNorm.replace(/[\s/／・·()（）,，、\-_|]+/g, '');
  const targetEnNorm = normalizeMatchText(item.english_name || '');
  const compactTargetEn = targetEnNorm.replace(/[\s/／・·()（）,，、\-_|]+/g, '');

  let nameScore = 0;

  // 1) 完整名稱包含比對（中/日/英）
  if (
    compactTargetName.length >= 2 &&
    (compactDisplay.includes(compactTargetName) ||
      (compactDisplay.length >= 2 && compactTargetName.includes(compactDisplay)))
  ) {
    nameScore += 60;
  }
  if (
    compactTargetEn.length >= 3 &&
    (compactDisplay.includes(compactTargetEn) ||
      (compactDisplay.length >= 3 && compactTargetEn.includes(compactDisplay)))
  ) {
    nameScore += 50;
  }

  // 2) 中文/日文假名 2 字切片比對（排除「拉麵、咖啡、台北」等通用詞，除非全部都是通用詞）
  const nameSegs =
    (item.name || '').match(/[\u3040-\u30ff\u4e00-\u9fff]{2,}/g) || [];
  const allBigrams: string[] = [];
  for (let s = 0; s < nameSegs.length; s++) {
    const seg = nameSegs[s];
    const limit = Math.min(seg.length, 12);
    for (let i = 0; i <= limit - 2; i++) {
      allBigrams.push(seg.slice(i, i + 2));
    }
  }
  const uniqueBigrams = Array.from(new Set(allBigrams));
  const specificBigrams = uniqueBigrams.filter((b) => !GENERIC_PLACE_BIGRAMS.has(b));
  const effectiveBigrams =
    specificBigrams.length > 0 ? specificBigrams : uniqueBigrams;

  let bigramHits = 0;
  for (let i = 0; i < effectiveBigrams.length; i++) {
    if (compactDisplay.includes(effectiveBigrams[i])) bigramHits += 1;
  }
  nameScore += Math.min(bigramHits * 15, 45);

  // 3) 英文/羅馬拼音詞比對（僅比對 displayName）
  const enRaw =
    `${targetNameNorm} ${targetEnNorm}`.match(/[a-z0-9][a-z0-9\-]{2,}/g) || [];
  const enTokens = Array.from(
    new Set(enRaw.filter((t) => !GENERIC_EN_STOPWORDS.has(t) && !/^\d+$/.test(t)))
  );
  let enHits = 0;
  for (let i = 0; i < enTokens.length; i++) {
    if (normDisplay.includes(enTokens[i])) enHits += 1;
  }
  nameScore += Math.min(enHits * 15, 45);

  // 名稱零命中直接判定無關，避免只靠地址抓到同條街的別間店
  if (nameScore === 0) return { nameScore: 0, totalScore: 0 };

  // 4) 地區/路名加分（用於辨識連鎖品牌與同名分店）
  let addressScore = 0;
  const locSource = `${item.location || ''} ${placesQuery}`;
  const locSegs = locSource.match(/[\u3040-\u30ff\u4e00-\u9fff]{2,}/g) || [];
  const locTokens: string[] = [];
  for (let s = 0; s < locSegs.length; s++) {
    const seg = locSegs[s];
    const limit = Math.min(seg.length, 8);
    for (let i = 0; i <= limit - 2; i++) {
      const bg = seg.slice(i, i + 2);
      if (!compactTargetName.includes(bg)) locTokens.push(bg);
    }
  }
  const uniqueLocTokens = Array.from(new Set(locTokens));
  for (let i = 0; i < uniqueLocTokens.length; i++) {
    if (compactAddress.includes(uniqueLocTokens[i])) addressScore += 8;
  }
  addressScore = Math.min(addressScore, 32);

  return { nameScore, totalScore: nameScore + addressScore };
}

// 圖源 H：Google Places API (New)（含名稱驗證、作者歸屬與 Google 地圖連結）
async function searchGooglePlaceImage(
  item: CatalogItem,
  placesQuery: string,
  claimedUrls: Set<string>,
  attempts: string[]
): Promise<FetchedImage | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    attempts.push('places:no-key');
    return null;
  }
  if (!placesQuery) return null;

  try {
    const bodyPayload: Record<string, any> = {
      textQuery: placesQuery,
      maxResultCount: 3,
    };
    if (/[\u4e00-\u9fff]/.test(placesQuery)) {
      bodyPayload.languageCode = 'zh-TW';
    }

    const searchRes = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask':
          'places.id,places.displayName,places.formattedAddress,places.googleMapsUri,places.photos',
      },
      body: JSON.stringify(bodyPayload),
      signal: AbortSignal.timeout(8000),
    });

    if (!searchRes.ok) {
      let detail = '';
      try {
        const errBody = await searchRes.json();
        detail = String(errBody?.error?.message || '').slice(0, 60);
      } catch {
        // 忽略解析失敗
      }
      attempts.push(`places:http-${searchRes.status}${detail ? `(${detail})` : ''}`);
      return null;
    }

    const searchData = await searchRes.json();
    const places = Array.isArray(searchData?.places) ? searchData.places : [];
    if (places.length === 0) {
      attempts.push('places:hits-0');
      return null;
    }

    const scoredPlaces: { place: any; score: number }[] = [];
    for (let i = 0; i < places.length; i++) {
      const p = places[i];
      const { nameScore, totalScore } = scoreGooglePlace(p, item, placesQuery);
      if (nameScore > 0) {
        scoredPlaces.push({ place: p, score: totalScore });
      }
    }

    if (scoredPlaces.length === 0) {
      attempts.push(`places:no-relevant-match(hits-${places.length})`);
      return null;
    }

    scoredPlaces.sort((a, b) => b.score - a.score);
    const bestPlace = scoredPlaces[0].place;
    const matchedName = String(bestPlace?.displayName?.text || '');
    const mapsUri =
      typeof bestPlace?.googleMapsUri === 'string' ? bestPlace.googleMapsUri : '';

    const photos = Array.isArray(bestPlace?.photos) ? bestPlace.photos : [];
    const rankedPhotos = photos
      .filter((p: any) => typeof p?.name === 'string' && p.name.length > 0)
      .slice()
      .sort((a: any, b: any) => {
        const aw = Number(a?.widthPx) || 0;
        const ah = Number(a?.heightPx) || 0;
        const bw = Number(b?.widthPx) || 0;
        const bh = Number(b?.heightPx) || 0;
        const aLand = aw > ah && aw >= 600 ? 1 : 0;
        const bLand = bw > bh && bw >= 600 ? 1 : 0;
        if (aLand !== bLand) return bLand - aLand;
        return bw * bh - aw * ah;
      });

    if (rankedPhotos.length === 0) {
      attempts.push(`places:no-photo(${matchedName.slice(0, 20)})`);
      return null;
    }

    const maxTry = Math.min(rankedPhotos.length, 3);
    for (let pi = 0; pi < maxTry; pi++) {
      const photo = rankedPhotos[pi];
      const photoName = String(photo.name);
      if (claimedUrls.has(photoName)) continue;
      claimedUrls.add(photoName);

      const photoMediaUrl = `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=960&key=${encodeURIComponent(
        apiKey
      )}`;
      const dl = await imageUrlToDataUrl(photoMediaUrl, { attempts });
      if (!dl) continue;

      const rawAttrs = Array.isArray(photo?.authorAttributions)
        ? photo.authorAttributions
        : [];
      const authorNames: string[] = [];
      for (let ai = 0; ai < rawAttrs.length; ai++) {
        const author = String(rawAttrs[ai]?.displayName || '').trim();
        if (author && authorNames.indexOf(author) === -1) {
          authorNames.push(author);
        }
      }
      const license =
        authorNames.length > 0
          ? `Google Places · ${authorNames.slice(0, 2).join(', ')}`
          : 'Google Places Photo';

      attempts.push(
        `places:matched-${matchedName.slice(0, 20)}(score-${scoredPlaces[0].score})`
      );
      return {
        dataUrl: dl.dataUrl,
        byteLength: dl.byteLength,
        license,
        sourceUrl: mapsUri,
      };
    }

    attempts.push(`places:dl-failed(${matchedName.slice(0, 20)})`);
    return null;
  } catch (err: any) {
    attempts.push(`places:err-${err?.name || 'fetch'}`);
    return null;
  }
}

// 核心分流：依 asset_type 派發最適合且不充數的圖源鏈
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

  const wikiQuery =
    item.wikimedia_query?.trim() ||
    (assetType === 'landmark' ? item.english_name?.trim() || '' : '');
  const placeQuery =
    item.places_query?.trim() ||
    (assetType === 'landmark' || assetType === 'restaurant'
      ? `${item.name} ${item.location || ''}`.trim()
      : '');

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

  const tryExplicitPages = async (
    allowPlaceTypes: boolean
  ): Promise<FetchedImage | null> => {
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
        await extractPageImages(uniquePages[i], item, attempts, { allowPlaceTypes }),
        item,
        false,
        attempts
      );
      const fromPage = await tryDownloadCandidates(metaCands, claimedUrls, { attempts });
      if (fromPage) return fromPage;
    }
    return null;
  };

  const tryGroundedPages = async (
    mode: 'product' | 'restaurant' | 'landmark'
  ): Promise<FetchedImage | null> => {
    const groundedPages = await findPagesWithGeminiGrounding(item, mode, attempts);
    const loopDeadline = Date.now() + GROUNDED_PAGE_BUDGET_MS;
    const allowPlaceTypes = mode !== 'product';

    for (let i = 0; i < groundedPages.length; i++) {
      if (Date.now() > loopDeadline) {
        attempts.push('gemini-ground:time-budget');
        break;
      }
      const gMeta = rankCandidates(
        await extractPageImages(groundedPages[i], item, attempts, { allowPlaceTypes }),
        item,
        false,
        attempts
      );
      const fromG = await tryDownloadCandidates(gMeta, claimedUrls, { attempts });
      if (fromG) return fromG;
    }
    return null;
  };

  // 路線 1：真實商品主圖 / 品牌細節
  if (assetType === 'product_packshot' || assetType === 'brand_detail') {
    const fromExplicit = await tryExplicitPages(false);
    if (fromExplicit) return { fetched: fromExplicit, assetType, attempts };

    const pchomeCands = await searchPChomeProductImages(item, attempts);
    const fromPChome = await tryDownloadCandidates(pchomeCands, claimedUrls, { attempts });
    if (fromPChome) return { fetched: fromPChome, assetType, attempts };

    if (process.env.SERPER_API_KEY || process.env.SERPAPI_API_KEY) {
      const fromSerpZh = await trySerp(queryZh, assetType === 'product_packshot');
      if (fromSerpZh) return { fetched: fromSerpZh, assetType, attempts };
      if (queryEn && queryEn !== queryZh) {
        const fromSerpEn = await trySerp(queryEn, assetType === 'product_packshot');
        if (fromSerpEn) return { fetched: fromSerpEn, assetType, attempts };
      }
    }

    const fromGrounded = await tryGroundedPages('product');
    if (fromGrounded) return { fetched: fromGrounded, assetType, attempts };

    if (assetType === 'brand_detail' && queryEn) {
      const fromStock = await tryStock(queryEn);
      if (fromStock) return { fetched: fromStock, assetType, attempts };
    }

    return {
      fetched: null,
      assetType,
      attempts,
      reason:
        '單品頁、PChome 24h 公開圖源與 Gemini 接地反查皆未取得有效商品圖（請對照下方追蹤紀錄）',
    };
  }

  // 路線 2：使用情境 / 知識場景圖（保留免費圖庫）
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

  // 路線 3：餐廳 / 咖啡店 / 特色店家（嚴禁退回 Openverse 塞無關食物圖）
  if (assetType === 'restaurant') {
    const fromExplicit = await tryExplicitPages(true);
    if (fromExplicit) return { fetched: fromExplicit, assetType, attempts };

    if (placeQuery) {
      const fromPlace = await searchGooglePlaceImage(
        item,
        placeQuery,
        claimedUrls,
        attempts
      );
      if (fromPlace) return { fetched: fromPlace, assetType, attempts };
    }

    if (wikiQuery) {
      const wikiCands = await searchWikimediaCandidates(wikiQuery, attempts);
      const fromWiki = await tryDownloadCandidates(wikiCands, claimedUrls, {
        descriptiveUA: true,
        attempts,
      });
      if (fromWiki) return { fetched: fromWiki, assetType, attempts };
    }

    const fromGrounded = await tryGroundedPages('restaurant');
    if (fromGrounded) return { fetched: fromGrounded, assetType, attempts };

    if (process.env.SERPER_API_KEY || process.env.SERPAPI_API_KEY) {
      const fromSerp = await trySerp(queryZh || placeQuery, false);
      if (fromSerp) return { fetched: fromSerp, assetType, attempts };
    }

    return {
      fetched: null,
      assetType,
      attempts,
      reason:
        '餐廳官網／訂位頁、Google Places 與 Gemini 接地反查皆未取得真實店家照片（已略過通用圖庫，避免文圖不符）',
    };
  }

  // 路線 4：實體地標 / 文化景點（Wikimedia → 官網/接地單頁 → Places → 接地反查 → SERP；不塞圖庫）
  if (wikiQuery) {
    const wikiCands = await searchWikimediaCandidates(wikiQuery, attempts);
    const fromWiki = await tryDownloadCandidates(wikiCands, claimedUrls, {
      descriptiveUA: true,
      attempts,
    });
    if (fromWiki) return { fetched: fromWiki, assetType, attempts };
  }

  const fromExplicit = await tryExplicitPages(true);
  if (fromExplicit) return { fetched: fromExplicit, assetType, attempts };

  if (placeQuery) {
    const fromPlace = await searchGooglePlaceImage(
      item,
      placeQuery,
      claimedUrls,
      attempts
    );
    if (fromPlace) return { fetched: fromPlace, assetType, attempts };
  }

  const fromGrounded = await tryGroundedPages('landmark');
  if (fromGrounded) return { fetched: fromGrounded, assetType, attempts };

  if (process.env.SERPER_API_KEY || process.env.SERPAPI_API_KEY) {
    const fromSerp = await trySerp(queryZh || placeQuery, false);
    if (fromSerp) return { fetched: fromSerp, assetType, attempts };
  }

  return {
    fetched: null,
    assetType,
    attempts,
    reason:
      'Wikimedia、Google Places、官方／旅遊頁面與 Gemini 接地反查皆未取得真實地點照片（已略過通用圖庫，避免文圖不符）',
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
          reason: '已達單次回應 Base64 容量安全上限',
          attempts: ['payload-cap'],
        });
        continue;
      }
      totalDataUrlChars += r.figure.dataUrl.length;
      validFigures.push(r.figure);
    }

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
      hasDedicatedPlacesKey: Boolean(process.env.GOOGLE_PLACES_API_KEY),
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
