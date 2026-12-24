import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

interface FeedSource {
  name: string;
  url: string;
}

interface ParsedNewsItem {
  title: string;
  summary: string;
  pubDate: string;
  link: string;
  source?: string;
}

interface InternalNewsItem extends ParsedNewsItem {
  _timestamp: number;
}

interface ThemeRssConfig {
  keyword: string;
  isYahooFinance: boolean;
  directFeeds?: FeedSource[];
  googleNewsLocale?: { hl: string; gl: string; ceid: string };
}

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

// 簡易零依賴 RSS 解析函數：同時相容 RSS 2.0 (<item> / <pubDate>) 與 RSS 1.0 RDF (<item rdf:about=...> / <dc:date>)
function parseRssItems(
  xml: string,
  limit = 10,
  sourceName?: string
): InternalNewsItem[] {
  const items: InternalNewsItem[] = [];
  const itemRegex = /<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi;
  let match;

  while ((match = itemRegex.exec(xml)) !== null && items.length < limit) {
    const content = match[1];
    const getTag = (tag: string) => {
      const regex = new RegExp(
        `<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`,
        "i"
      );
      const res = regex.exec(content);
      if (!res) return "";
      const decoded = decodeHtmlEntities(res[1]);
      return decoded.replace(/<[^>]+>/g, "").trim();
    };

    const title = getTag("title");
    const summary = getTag("description") || getTag("summary");
    const rawDate = getTag("pubDate") || getTag("dc:date");
    const link = getTag("link");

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
        summary: summary.slice(0, 200),
        pubDate: formattedDate,
        link,
        ...(sourceName ? { source: sourceName } : {}),
        _timestamp: timestamp,
      });
    }
  }
  return items;
}

async function fetchRssXml(url: string, timeoutMs = 8000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const rssRes = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "application/rss+xml, application/rdf+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
      },
      signal: controller.signal,
      next: { revalidate: 60 }, // 快取 60 秒
    });

    if (!rssRes.ok) {
      throw new Error(`RSS 回應失敗 (HTTP ${rssRes.status})`);
    }
    return await rssRes.text();
  } finally {
    clearTimeout(timer);
  }
}

const THEME_RSS_MAP: Record<string, ThemeRssConfig> = {
  // 優化關鍵字：包含繞境、進香、拜拜、神明、風水等多元熱門詞彙
  heritage: {
    keyword:
      "(民俗 OR 宗教 OR 信仰 OR 廟會 OR 遶境 OR 進香 OR 宮廟 OR 拜拜 OR 神明 OR 陣頭 OR 節慶 OR 風水)",
    isYahooFinance: false,
  },
  beauty: { keyword: "美妝保養 OR 保養品 OR 醫美", isYahooFinance: false },
  // 旅遊改為直接抓取日本旅遊/觀光網站 RSS，並以日本版 Google News 作為備援
  travelpreneur: {
    keyword: "(日本旅行 OR 観光 OR ホテル開業 OR 航空券 OR 鉄道 OR 温泉)",
    isYahooFinance: false,
    directFeeds: [
      {
        name: "トラベル Watch",
        url: "https://travel.watch.impress.co.jp/data/rss/1.0/trw/feed.rdf",
      },
      {
        name: "TRAICY",
        url: "https://www.traicy.com/feed",
      },
      {
        name: "トラベルボイス",
        url: "https://www.travelvoice.jp/feed",
      },
    ],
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

function buildGoogleNewsRssUrl(
  keyword: string,
  locale = { hl: "zh-TW", gl: "TW", ceid: "TW:zh-Hant" }
): string {
  return `https://news.google.com/rss/search?q=${encodeURIComponent(
    keyword
  )}&hl=${locale.hl}&gl=${locale.gl}&ceid=${locale.ceid}`;
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const theme = url.searchParams.get("theme") || "fintech";
    const config = THEME_RSS_MAP[theme] || THEME_RSS_MAP["fintech"];

    let mergedItems: InternalNewsItem[] = [];

    if (config.directFeeds && config.directFeeds.length > 0) {
      console.log(
        `📡 [AI 雷達] 正在並行抓取主題 [${theme}] 的 ${config.directFeeds.length} 個直連網站 RSS...`
      );
      const results = await Promise.allSettled(
        config.directFeeds.map(async (feed) => {
          const xmlText = await fetchRssXml(feed.url);
          return parseRssItems(xmlText, 10, feed.name);
        })
      );

      for (let idx = 0; idx < results.length; idx++) {
        const result = results[idx];
        if (result.status === "fulfilled") {
          mergedItems = mergedItems.concat(result.value);
        } else {
          console.warn(
            `⚠️ [AI 雷達] 來源 [${config.directFeeds[idx].name}] 抓取失敗:`,
            result.reason
          );
        }
      }

      // 依連結（或標題）去重，再依發布時間由新到舊取前 10 筆
      const seen = new Set<string>();
      mergedItems = mergedItems
        .filter((item) => {
          const key = item.link || item.title;
          if (!key || seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .sort((a, b) => b._timestamp - a._timestamp)
        .slice(0, 10);

      // 若直連網站全部失敗或無資料，退回備援 Google News RSS
      if (mergedItems.length === 0 && config.keyword) {
        const fallbackUrl = buildGoogleNewsRssUrl(
          config.keyword,
          config.googleNewsLocale
        );
        console.log(
          `⚠️ [AI 雷達] 直連網站皆無資料，切換備援 RSS: ${fallbackUrl}`
        );
        const xmlText = await fetchRssXml(fallbackUrl);
        mergedItems = parseRssItems(xmlText, 10);
      }
    } else {
      const RSS_URL = config.isYahooFinance
        ? "https://tw.stock.yahoo.com/rss?category=news"
        : buildGoogleNewsRssUrl(config.keyword, config.googleNewsLocale);

      console.log(`📡 [AI 雷達] 正在抓取主題 [${theme}] 的 RSS: ${RSS_URL}`);
      const xmlText = await fetchRssXml(RSS_URL);
      mergedItems = parseRssItems(xmlText, 10);
    }

    const newsList: ParsedNewsItem[] = mergedItems.map(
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

    // 呼叫 Gemini 2.5 Flash 進行智能分析
    let analysisResult = {
      trigger: false,
      theme: newsList[0]?.title || "最新趨勢解析",
    };
    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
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

      const roleStr =
        theme === "fintech"
          ? "專業的華爾街與台灣股市財經警報器"
          : "專業的社群趨勢分析師與話題發掘器";
      const criteriaStr =
        theme === "fintech"
          ? "判斷其中是否包含『可能造成全球或台灣股市劇烈震盪或大跌』的突發重大事件"
          : "判斷其中是否包含『能引發大量社群共鳴、具備病毒式傳播潛力』的重大趨勢或突發話題";
      const langHintStr =
        theme === "travelpreneur"
          ? "（註：以下快訊來源為日本網站日文報導，請精準理解日文語意並轉化為台灣讀者熟悉的自然繁體中文用語。）"
          : "";

      const prompt = `你是一個${roleStr}。請閱讀以下 ${newsList.length} 則最新快訊標題與簡介。
${criteriaStr}。${langHintStr}

【最新快訊清單】：
${newsTextPayload}

請嚴格依照以下 JSON 格式回傳，且務必全數使用「繁體中文（台灣習慣用語）」輸出，不要包含任何其他文字：
如果有重大事件或超級爆款話題，回傳：{"trigger": true, "theme": "將該新聞濃縮為一句極具吸引力與社群擴散力的繁體中文爆款短片標題"}
如果皆為一般日常新聞，回傳：{"trigger": false, "theme": "將最熱門的一則新聞濃縮為一句吸睛的繁體中文短片標題"}`;

      const aiRes = await model.generateContent(prompt);
      const rawJson = aiRes.response.text().trim();
      analysisResult = JSON.parse(rawJson);
    } catch (aiErr) {
      console.warn("⚠️ [AI 雷達] Gemini 判讀發生警告，使用預設標題:", aiErr);
    }

    return NextResponse.json({
      success: true,
      news: newsList,
      analysis: analysisResult,
    });
  } catch (error: any) {
    console.error("❌ [AI 雷達] 抓取或判讀錯誤:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "未知錯誤",
      },
      { status: 500 }
    );
  }
}
