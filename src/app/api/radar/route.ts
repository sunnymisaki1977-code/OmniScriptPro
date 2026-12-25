import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

interface FeedSource {
  name: string;
  url: string;
  maxItems?: number;
}

interface ParsedNewsItem {
  title: string;
  summary: string;
  pubDate: string;
  link: string;
  source?: string;
  titleZh?: string;
  summaryZh?: string;
  area?: string;
  category?: string;
  score?: number;
}

interface InternalNewsItem extends ParsedNewsItem {
  _timestamp: number;
}

interface RankedNewsItem extends ParsedNewsItem {
  _origIdx: number;
  _score: number;
}

interface ThemeRssConfig {
  keyword: string;
  isYahooFinance: boolean;
  googleNewsLocale?: { hl: string; gl: string; ceid: string };
}

interface GeminiTravelItem {
  index?: number;
  titleZh?: string;
  summaryZh?: string;
  area?: string;
  category?: string;
  score?: number;
}

// 排除純企業營運／投資／人事類雜訊（可透過 ?mode=all 停用）
const JP_NOISE_REGEX =
  /(中期経営計画|決算|業績予想|営業利益|最終利益|上方修正|下方修正|人事異動|組織変更|株主総会|増資|株式譲渡|資本業務提携|採用情報|新卒採用|中途採用)/i;

// 常見台灣繁體地區名稱 → 日本搜尋漢字對照
const AREA_JP_MAP: Record<string, string> = {
  關西: "関西",
  關東: "関東",
  沖繩: "沖縄",
  橫濱: "横浜",
  廣島: "広島",
  靜岡: "静岡",
  金澤: "金沢",
  四國: "四国",
  中國地區: "中国地方",
  北陸: "北陸",
  九州: "九州",
  北海道: "北海道",
  東北: "東北",
  中部: "中部",
  東京: "東京",
  京都: "京都",
  大阪: "大阪",
  奈良: "奈良",
  神戶: "神戸",
  福岡: "福岡",
  札幌: "札幌",
  仙台: "仙台",
  名古屋: "名古屋",
  長野: "長野",
  箱根: "箱根",
  輕井澤: "軽井沢",
  河口湖: "河口湖",
  鎌倉: "鎌倉",
  熊本: "熊本",
  鹿兒島: "鹿児島",
  青森: "青森",
  秋田: "秋田",
  山形: "山形",
  岡山: "岡山",
  松山: "松山",
  那霸: "那覇",
};

const THEME_RSS_MAP: Record<string, ThemeRssConfig> = {
  // 優化關鍵字：包含繞境、進香、拜拜、神明、風水等多元熱門詞彙
  heritage: {
    keyword:
      "(民俗 OR 宗教 OR 信仰 OR 廟會 OR 遶境 OR 進香 OR 宮廟 OR 拜拜 OR 神明 OR 陣頭 OR 節慶 OR 風水)",
    isYahooFinance: false,
  },
  beauty: { keyword: "美妝保養 OR 保養品 OR 醫美", isYahooFinance: false },
  // 旅遊主題由 buildTravelFeeds() 動態組裝直連日本網站＋Google News 日本版條件搜尋
  travelpreneur: {
    keyword:
      "(日本旅行 OR 新規オープン OR 期間限定イベント OR 鉄道 OR 温泉宿) -決算 -IR -採用 when:7d",
    isYahooFinance: false,
    googleNewsLocale: { hl: "ja", gl: "JP", ceid: "JP:ja" },
  },
  brandVisual: {
    keyword: "旅遊品牌設計 OR 旅遊行銷 OR 東南旅遊",
    isYahooFinance: false,
  },
  spatialAesthetics: {
    keyword: "門市櫥窗設計 OR 零售空間美學 OR 展覽陳列",
    isYahooFinance: false,
  },
  eventVisual: {
    keyword: "國際旅展 OR 品牌快閃活動 OR 策展設計",
    isYahooFinance: false,
  },
  food: { keyword: "美食推薦 OR 餐廳評鑑 OR 料理食譜", isYahooFinance: false },
  pet: { keyword: "寵物照護 OR 毛小孩 OR 獸醫", isYahooFinance: false },
  fintech: { keyword: "", isYahooFinance: true },
};

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (raw, hex) => {
      const code = parseInt(hex, 16);
      return code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : raw;
    })
    .replace(/&#(\d+);/g, (raw, dec) => {
      const code = parseInt(dec, 10);
      return code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : raw;
    })
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ");
}

function normalizeUrlKey(rawUrl: string, fallbackTitle: string): string {
  if (!rawUrl) {
    return fallbackTitle.replace(/\s+/g, "").toLowerCase();
  }
  try {
    const u = new URL(rawUrl);
    const removeKeys = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "ref",
      "fbclid",
      "gclid",
    ];
    for (let i = 0; i < removeKeys.length; i++) {
      u.searchParams.delete(removeKeys[i]);
    }
    u.hash = "";
    return (u.origin + u.pathname.replace(/\/+$/, "") + u.search).toLowerCase();
  } catch (e) {
    return rawUrl.trim().toLowerCase();
  }
}

function normalizeAreaToJapanese(rawArea: string): string {
  const cleaned = rawArea.replace(/[\r\n\t]/g, "").trim().slice(0, 20);
  if (!cleaned) return "";
  if (AREA_JP_MAP[cleaned]) {
    return AREA_JP_MAP[cleaned];
  }
  return cleaned;
}

function extractLink(content: string): string {
  // 1. RSS 2.0 / RSS 1.0 RDF 文字型 <link>（支援純文字與 CDATA）
  const textMatch =
    /<link\b[^>]*>(?:\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*|([^<]+))<\/link>/i.exec(
      content
    );
  if (textMatch) {
    const raw = textMatch[1] || textMatch[2] || "";
    const cleaned = decodeHtmlEntities(raw).replace(/<[^>]+>/g, "").trim();
    if (cleaned) return cleaned;
  }

  // 2. Atom <link href="..." />（優先選 rel="alternate" 或無 rel 屬性者）
  const linkTags = content.match(/<link\b[^>]*>/gi) || [];
  let fallbackHref = "";
  for (let i = 0; i < linkTags.length; i++) {
    const tag = linkTags[i];
    const hrefMatch = /\bhref=["']([^"']+)["']/i.exec(tag);
    if (!hrefMatch) continue;
    const relMatch = /\brel=["']([^"']+)["']/i.exec(tag);
    if (!relMatch || relMatch[1].toLowerCase() === "alternate") {
      return decodeHtmlEntities(hrefMatch[1]).trim();
    }
    if (!fallbackHref) {
      fallbackHref = decodeHtmlEntities(hrefMatch[1]).trim();
    }
  }
  return fallbackHref;
}

// 零依賴解析函數：同時相容 RSS 2.0 (<item> / <pubDate>)、RSS 1.0 RDF (<dc:date>) 與 Atom (<entry> / <published> / <updated>)
function parseRssItems(
  xml: string,
  limit = 10,
  sourceName?: string
): InternalNewsItem[] {
  const items: InternalNewsItem[] = [];
  const blockRegex = /<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi;
  let match;

  while ((match = blockRegex.exec(xml)) !== null && items.length < limit) {
    const content = match[2];
    const getTag = (tag: string) => {
      const regex = new RegExp(
        `<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`,
        "i"
      );
      const res = regex.exec(content);
      if (!res) return "";
      const decoded = decodeHtmlEntities(res[1]);
      return decoded.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    };

    const title = getTag("title");
    const summary =
      getTag("description") || getTag("summary") || getTag("content");
    const rawDate =
      getTag("pubDate") ||
      getTag("dc:date") ||
      getTag("published") ||
      getTag("updated");
    const link = extractLink(content);

    if (
      title &&
      title !== "Yahoo股市" &&
      title !== "Google 新聞" &&
      title !== "Google ニュース"
    ) {
      let formattedDate = rawDate;
      let timestamp = 0;
      try {
        if (rawDate) {
          const d = new Date(rawDate);
          if (!isNaN(d.getTime())) {
            timestamp = d.getTime();
            formattedDate = d.toLocaleString("zh-TW", {
              timeZone: "Asia/Taipei",
              hour12: false,
            });
          }
        }
      } catch (e) {}

      items.push({
        title,
        summary: summary.slice(0, 220),
        pubDate: formattedDate,
        link,
        ...(sourceName ? { source: sourceName } : {}),
        _timestamp: timestamp,
      });
    }
  }
  return items;
}

function decodeXmlBuffer(buffer: ArrayBuffer, contentType: string): string {
  const bytes = new Uint8Array(buffer);
  let charset = "";

  const headerCharset = /charset=([^\s;]+)/i.exec(contentType);
  if (headerCharset && headerCharset[1]) {
    charset = headerCharset[1].replace(/["']/g, "").trim();
  }

  if (!charset) {
    const previewLen = Math.min(bytes.length, 400);
    let preview = "";
    for (let i = 0; i < previewLen; i++) {
      preview += String.fromCharCode(bytes[i]);
    }
    const xmlCharset = /encoding=["']([^"']+)["']/i.exec(preview);
    if (xmlCharset && xmlCharset[1]) {
      charset = xmlCharset[1].trim();
    }
  }

  if (charset) {
    try {
      return new TextDecoder(charset).decode(bytes);
    } catch (e) {}
  }
  return new TextDecoder("utf-8").decode(bytes);
}

async function fetchRssXml(
  url: string,
  timeoutMs = 8000,
  revalidateSeconds = 60
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const rssRes = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "application/rss+xml, application/rdf+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
      },
      signal: controller.signal,
      next: { revalidate: revalidateSeconds },
    });

    if (!rssRes.ok) {
      throw new Error(`RSS 回應失敗 (HTTP ${rssRes.status})`);
    }
    const buffer = await rssRes.arrayBuffer();
    const contentType = rssRes.headers.get("content-type") || "";
    return decodeXmlBuffer(buffer, contentType);
  } finally {
    clearTimeout(timer);
  }
}

function buildGoogleNewsRssUrl(
  keyword: string,
  locale = { hl: "zh-TW", gl: "TW", ceid: "TW:zh-Hant" }
): string {
  return `https://news.google.com/rss/search?q=${encodeURIComponent(
    keyword
  )}&hl=${locale.hl}&gl=${locale.gl}&ceid=${locale.ceid}`;
}

function buildTravelFeeds(areaKeywordJp: string): FeedSource[] {
  const areaPrefix = areaKeywordJp ? `${areaKeywordJp} ` : "";
  const prQuery = `${areaPrefix}site:prtimes.jp (ホテル OR 旅館 OR 観光 OR 鉄道 OR 温泉 OR 企画展 OR 新規オープン) -決算 -IR -採用 -人事 when:7d`;
  const generalQuery = `${areaPrefix}(日本旅行 OR 新規オープン OR 期間限定イベント OR 鉄道 OR 温泉宿) -決算 -IR -採用 when:7d`;

  // 若指定了特定地區，提高 Google News 條件搜尋配額
  const hasArea = Boolean(areaKeywordJp);

  return [
    {
      name: "トラベル Watch",
      url: "https://travel.watch.impress.co.jp/data/rss/1.0/trw/feed.rdf",
      maxItems: hasArea ? 2 : 3,
    },
    {
      name: "TRAICY",
      url: "https://www.traicy.com/feed",
      maxItems: hasArea ? 2 : 2,
    },
    {
      name: "トラベルボイス",
      url: "https://www.travelvoice.jp/feed",
      maxItems: 2,
    },
    {
      name: "Fashion Press",
      url: "https://www.fashion-press.net/news/line.rss",
      maxItems: hasArea ? 2 : 3,
    },
    {
      name: "PR TIMES (旅遊精選)",
      url: buildGoogleNewsRssUrl(prQuery, {
        hl: "ja",
        gl: "JP",
        ceid: "JP:ja",
      }),
      maxItems: hasArea ? 4 : 3,
    },
    {
      name: "Google ニュース (JP)",
      url: buildGoogleNewsRssUrl(generalQuery, {
        hl: "ja",
        gl: "JP",
        ceid: "JP:ja",
      }),
      maxItems: hasArea ? 5 : 3,
    },
  ];
}

function curateMergedItems(
  buckets: InternalNewsItem[][],
  maxPerBucket: number[],
  filterNoise: boolean,
  totalLimit = 10,
  areaKeywordJp = ""
): InternalNewsItem[] {
  const seen = new Set<string>();
  const now = Date.now();
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  const collected: InternalNewsItem[] = [];

  const runPass = (enforceFreshness: boolean) => {
    for (let b = 0; b < buckets.length; b++) {
      const cap = maxPerBucket[b] || 3;
      const rawList = buckets[b].slice().sort((a, c) => c._timestamp - a._timestamp);

      // 若有指定地區，優先挑選標題或摘要命中地區關鍵字的項目
      let sortedList = rawList;
      if (areaKeywordJp) {
        const matched: InternalNewsItem[] = [];
        const rest: InternalNewsItem[] = [];
        for (let m = 0; m < rawList.length; m++) {
          const item = rawList[m];
          const text = item.title + " " + item.summary;
          if (text.indexOf(areaKeywordJp) !== -1) {
            matched.push(item);
          } else {
            rest.push(item);
          }
        }
        sortedList = matched.concat(rest);
      }

      let kept = 0;
      for (let i = 0; i < sortedList.length && kept < cap; i++) {
        const item = sortedList[i];
        if (
          filterNoise &&
          JP_NOISE_REGEX.test(item.title + " " + item.summary)
        ) {
          continue;
        }
        if (
          enforceFreshness &&
          item._timestamp > 0 &&
          now - item._timestamp > sevenDaysMs
        ) {
          continue;
        }
        const key = normalizeUrlKey(item.link, item.title);
        if (!key || seen.has(key)) continue;
        seen.add(key);
        collected.push(item);
        kept++;
      }
    }
  };

  // 第一輪：嚴格保留 7 天內時效
  runPass(true);

  // 若 7 天內不足 3 筆，放寬時效再補齊（仍維持去重與雜訊過濾）
  if (collected.length < 3) {
    runPass(false);
  }

  return collected
    .sort((a, b) => b._timestamp - a._timestamp)
    .slice(0, totalLimit);
}

function stripJsonFence(raw: string): string {
  return raw
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const theme = url.searchParams.get("theme") || "fintech";
    const areaRaw = url.searchParams.get("area") || "";
    const mode = url.searchParams.get("mode") || "curated";
    const filterNoise = mode !== "all";
    const areaKeywordJp = normalizeAreaToJapanese(areaRaw);

    const config = THEME_RSS_MAP[theme] || THEME_RSS_MAP["fintech"];
    const isTravel = theme === "travelpreneur";
    const revalidateSeconds = isTravel ? 900 : 60;

    let mergedItems: InternalNewsItem[] = [];

    if (isTravel) {
      const feeds = buildTravelFeeds(areaKeywordJp);
      console.log(
        `📡 [AI 雷達] 正在並行抓取主題 [${theme}] 的 ${feeds.length} 個日本來源 RSS${
          areaKeywordJp ? `（地區：${areaKeywordJp}）` : ""
        }...`
      );

      const results = await Promise.allSettled(
        feeds.map(async (feed) => {
          const xmlText = await fetchRssXml(feed.url, 8000, revalidateSeconds);
          return parseRssItems(xmlText, 15, feed.name);
        })
      );

      const buckets: InternalNewsItem[][] = [];
      const maxPerBucket: number[] = [];

      for (let idx = 0; idx < results.length; idx++) {
        const result = results[idx];
        if (result.status === "fulfilled") {
          buckets.push(result.value);
          maxPerBucket.push(feeds[idx].maxItems || 3);
        } else {
          console.warn(
            `⚠️ [AI 雷達] 來源 [${feeds[idx].name}] 抓取失敗:`,
            result.reason
          );
        }
      }

      mergedItems = curateMergedItems(
        buckets,
        maxPerBucket,
        filterNoise,
        10,
        areaKeywordJp
      );

      // 若直連與條件搜尋皆無可用結果，退回基礎備援查詢
      if (mergedItems.length === 0 && config.keyword) {
        const fallbackQuery = areaKeywordJp
          ? `${areaKeywordJp} ${config.keyword}`
          : config.keyword;
        const fallbackUrl = buildGoogleNewsRssUrl(
          fallbackQuery,
          config.googleNewsLocale
        );
        console.log(
          `⚠️ [AI 雷達] 主要來源皆無資料，切換備援 RSS: ${fallbackUrl}`
        );
        const xmlText = await fetchRssXml(fallbackUrl, 8000, revalidateSeconds);
        mergedItems = parseRssItems(xmlText, 10);
      }
    } else {
      const RSS_URL = config.isYahooFinance
        ? "https://tw.stock.yahoo.com/rss?category=news"
        : buildGoogleNewsRssUrl(config.keyword, config.googleNewsLocale);

      console.log(`📡 [AI 雷達] 正在抓取主題 [${theme}] 的 RSS: ${RSS_URL}`);
      const xmlText = await fetchRssXml(RSS_URL, 8000, revalidateSeconds);
      mergedItems = parseRssItems(xmlText, 10);
    }

    let newsList: ParsedNewsItem[] = mergedItems.map(
      ({ _timestamp, ...rest }) => rest
    );

    if (newsList.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "無法從 RSS 解析出任何新聞",
          news: [],
        },
        { status: 404 }
      );
    }

    // 呼叫 Gemini 3.5 Flash-Lite 進行智能分析（旅遊主題同步執行繁中批次翻譯與策展評分）
    let analysisResult = {
      trigger: false,
      theme: newsList[0]?.title || "最新趨勢解析",
    };

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-3.5-flash-lite",
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      });

      const newsTextPayload = newsList
        .map(
          (n, i) =>
            `${i + 1}. ${n.source ? `[${n.source}] ` : ""}標題：${n.title}\n   簡介：${n.summary}`
        )
        .join("\n");

      if (isTravel) {
        const travelPrompt = `你是服務台灣自由行與文化策展讀者的日本旅遊主編。
請閱讀以下 ${newsList.length} 則來自日本網站的報導，排除廣告感過強的雜訊視角，並全數轉化為台灣慣用的「繁體中文」。${
          areaKeywordJp ? `\n（註：使用者目前關注地區為「${areaKeywordJp}」，請優先提高該地區相關報導的 score 評分。）` : ""
        }

【日本最新情報】：
${newsTextPayload}

請嚴格依照以下 JSON 格式回傳，不要包含任何額外文字：
{
  "trigger": true,
  "theme": "挑選最具題材價值的一則，濃縮為一句吸睛的繁體中文短片／專題標題",
  "items": [
    {
      "index": 1,
      "titleZh": "精準自然的繁體中文標題",
      "summaryZh": "一句話點出台灣旅人為什麼該關注（地點／亮點／時間）",
      "area": "東京|關西|北海道|九州|東北|中部|沖繩|全國",
      "category": "新開幕|展覽活動|交通票券|旅宿溫泉|地方深度|航空促銷|產業趨勢",
      "score": 8
    }
  ]
}
補充：trigger 在出現重大交通票券變動、重磅新設施開幕或高討論度季節限定活動時為 true，否則為 false；score 為 1 到 10 的整數，越高越適合改寫為旅遊企劃或短片。`;

        const aiRes = await model.generateContent(travelPrompt);
        const rawJson = stripJsonFence(aiRes.response.text());
        const parsed = JSON.parse(rawJson) as {
          trigger?: boolean;
          theme?: string;
          items?: GeminiTravelItem[];
        };

        analysisResult = {
          trigger: Boolean(parsed.trigger),
          theme:
            typeof parsed.theme === "string" && parsed.theme.trim()
              ? parsed.theme.trim()
              : analysisResult.theme,
        };

       if (Array.isArray(parsed.items)) {
          const enriched: RankedNewsItem[] = newsList.map((item, idx) => ({
            ...item,
            _origIdx: idx,
            _score: 0,
          }));

          const aiItems: GeminiTravelItem[] = parsed.items;
          for (let j = 0; j < aiItems.length; j++) {
            const entry: GeminiTravelItem | undefined = aiItems[j];
            if (!entry || typeof entry !== "object") continue;

            const idx: number =
              typeof entry.index === "number" ? entry.index - 1 : j;
            if (idx < 0 || idx >= enriched.length) continue;

            const current: RankedNewsItem | undefined = enriched[idx];
            if (!current) continue;

            const clampedScore: number =
              typeof entry.score === "number" && !isNaN(entry.score)
                ? Math.max(1, Math.min(10, Math.round(entry.score)))
                : 0;

            const titleZh: string =
              typeof entry.titleZh === "string" ? entry.titleZh.trim() : "";
            const summaryZh: string =
              typeof entry.summaryZh === "string" ? entry.summaryZh.trim() : "";
            const area: string =
              typeof entry.area === "string" ? entry.area.trim() : "";
            const category: string =
              typeof entry.category === "string" ? entry.category.trim() : "";

            enriched[idx] = {
              ...current,
              ...(titleZh ? { titleZh } : {}),
              ...(summaryZh ? { summaryZh } : {}),
              ...(area ? { area } : {}),
              ...(category ? { category } : {}),
              ...(clampedScore > 0 ? { score: clampedScore } : {}),
              _score: clampedScore,
            };
          }

          enriched.sort((a, b) => {
            if (b._score !== a._score) return b._score - a._score;
            return a._origIdx - b._origIdx;
          });

          newsList = enriched.map(({ _origIdx, _score, ...rest }) => rest);
        }
        
      } else {
        const roleStr =
          theme === "fintech"
            ? "專業的華爾街與台灣股市財經警報器"
            : "專業的社群趨勢分析師與話題發掘器";
        const criteriaStr =
          theme === "fintech"
            ? "判斷其中是否包含『可能造成全球或台灣股市劇烈震盪或大跌』的突發重大事件"
            : "判斷其中是否包含『能引發大量社群共鳴、具備病毒式傳播潛力』的重大趨勢或突發話題";

        const prompt = `你是一個${roleStr}。請閱讀以下 ${newsList.length} 則最新快訊標題與簡介。
${criteriaStr}。

【最新快訊清單】：
${newsTextPayload}

請嚴格依照以下 JSON 格式回傳，且務必全數使用「繁體中文（台灣習慣用語）」輸出，不要包含任何其他文字：
如果有重大事件或超級爆款話題，回傳：{"trigger": true, "theme": "將該新聞濃縮為一句極具吸引力與社群擴散力的繁體中文爆款短片標題"}
如果皆為一般日常新聞，回傳：{"trigger": false, "theme": "將最熱門的一則新聞濃縮為一句吸睛的繁體中文短片標題"}`;

        const aiRes = await model.generateContent(prompt);
        const rawJson = stripJsonFence(aiRes.response.text());
        const parsed = JSON.parse(rawJson) as {
          trigger?: boolean;
          theme?: string;
        };
        analysisResult = {
          trigger: Boolean(parsed.trigger),
          theme:
            typeof parsed.theme === "string" && parsed.theme.trim()
              ? parsed.theme.trim()
              : analysisResult.theme,
        };
      }
    } catch (aiErr) {
      console.warn("⚠️ [AI 雷達] Gemini 判讀發生警告，使用預設標題:", aiErr);
    }

    const cacheHeader = isTravel
      ? "public, s-maxage=900, stale-while-revalidate=300"
      : "public, s-maxage=60, stale-while-revalidate=30";

    return NextResponse.json(
      {
        success: true,
        news: newsList,
        analysis: analysisResult,
      },
      {
        headers: {
          "Cache-Control": cacheHeader,
        },
      }
    );
  } catch (error: unknown) {
    console.error("❌ [AI 雷達] 抓取或判讀錯誤:", error);
    const message = error instanceof Error ? error.message : "未知錯誤";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
