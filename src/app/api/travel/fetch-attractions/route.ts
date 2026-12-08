import { NextResponse } from 'next/server';

interface AttractionCatalogItem {
  id: string;
  name: string;
  english_name?: string;
  location?: string;
  wikimedia_query?: string;
  places_query?: string;
  caption?: string;
}

function setCorsHeaders(res: NextResponse) {
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

export async function OPTIONS() {
  return setCorsHeaders(new NextResponse(null, { status: 200 }));
}

// 輔助函式：將遠端圖片轉為 Base64 DataURL（附帶合法 User-Agent 避免 Wikimedia 403 阻擋）
async function imageUrlToDataUrl(imageUrl: string): Promise<string | null> {
  try {
    const res = await fetch(imageUrl, {
      headers: {
        'User-Agent': 'OmniScriptPro/1.0 (https://omni-script-pro.vercel.app; contact@omniscript.pro)',
      },
    });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || 'image/jpeg';
    const arrayBuffer = await res.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    return `data:${contentType};base64,${base64}`;
  } catch {
    return null;
  }
}

// 圖源 1：Wikimedia Commons 免費高畫質實景圖庫
async function searchWikimediaImage(query: string): Promise<{ dataUrl: string; license: string } | null> {
  if (!query) return null;
  try {
    const endpoint = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      `filetype:bitmap ${query}`
    )}&gsrnamespace=6&gsrlimit=3&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280&format=json`;

    const res = await fetch(endpoint, {
      headers: {
        'User-Agent': 'OmniScriptPro/1.0 (https://omni-script-pro.vercel.app; contact@omniscript.pro)',
      },
    });
    if (!res.ok) return null;

    const data = await res.json();
    const pages = data?.query?.pages;
    if (!pages) return null;

    const pageList = Object.values(pages) as any[];
    for (const page of pageList) {
      const info = page?.imageinfo?.[0];
      const targetUrl = info?.thumburl || info?.url;
      if (!targetUrl) continue;

      const dataUrl = await imageUrlToDataUrl(targetUrl);
      if (dataUrl) {
        const license = info?.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons';
        return { dataUrl, license };
      }
    }
    return null;
  } catch {
    return null;
  }
}

// 圖源 2（選用備援）：Google Places API (New) 真實地標實拍圖
async function searchGooglePlaceImage(placesQuery: string): Promise<{ dataUrl: string; license: string } | null> {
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
    });

    if (!searchRes.ok) return null;
    const searchData = await searchRes.json();
    const photoName = searchData?.places?.[0]?.photos?.[0]?.name;
    if (!photoName) return null;

    const photoMediaUrl = `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=1280&key=${apiKey}`;
    const dataUrl = await imageUrlToDataUrl(photoMediaUrl);
    if (!dataUrl) return null;

    return { dataUrl, license: 'Google Places Photo' };
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = body?.text;

    if (!text || typeof text !== 'string') {
      return setCorsHeaders(NextResponse.json({ error: '缺少 Step 1 文本內容' }, { status: 400 }));
    }

    // 1. 解析 [ATTRACTION_CATALOG_START] ... [ATTRACTION_CATALOG_END]
    const match = text.match(/\[ATTRACTION_CATALOG_START\]([\s\S]*?)\[ATTRACTION_CATALOG_END\]/);
    if (!match || !match[1]) {
      return setCorsHeaders(NextResponse.json({ success: true, figures: [] }));
    }

    const cleanJsonStr = match[1]
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim();

    const catalog: AttractionCatalogItem[] = JSON.parse(cleanJsonStr);
    if (!Array.isArray(catalog) || catalog.length === 0) {
      return setCorsHeaders(NextResponse.json({ success: true, figures: [] }));
    }

    // 2. 平行檢索並下載各景點實景圖片
    const results = await Promise.all(
      catalog.map(async (item, index) => {
        const wikiQuery = item.wikimedia_query || item.english_name || '';
        const placeQuery = item.places_query || `${item.name} ${item.location || ''}`.trim();

        let fetched = await searchWikimediaImage(wikiQuery);
        if (!fetched) {
          fetched = await searchGooglePlaceImage(placeQuery);
        }
        if (!fetched) return null;

        // 對齊前端 ExtractedFigure 資料結構，讓資產庫與 Extreme 分鏡無縫共用
        return {
          id: item.name,
          title: `${item.id} · ${item.english_name || item.name} (${fetched.license})`,
          page: index + 1,
          dataUrl: fetched.dataUrl,
          box_2d: [0, 0, 1000, 1000] as [number, number, number, number],
          caption: item.caption || `${item.name}（${item.location || ''}）`,
        };
      })
    );

    const validFigures = results.filter(Boolean);
    return setCorsHeaders(NextResponse.json({ success: true, figures: validFigures }));
  } catch (err: any) {
    console.error('[fetch-attractions] 解析或抓圖失敗:', err);
    return setCorsHeaders(
      NextResponse.json({ error: err?.message || '伺服器內部錯誤' }, { status: 500 })
    );
  }
}
