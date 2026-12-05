import { NextResponse } from 'next/server';

export interface FigureCatalogItem {
  id: string;
  title: string;
  page: number;
  box_2d: [number, number, number, number];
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

function extractFigureCatalogFromText(text: string): FigureCatalogItem[] {
  if (!text) return [];

  try {
    const markerRegex = /\[FIGURE_CATALOG_START\]([\s\S]*?)\[FIGURE_CATALOG_END\]/i;
    const markerMatch = text.match(markerRegex);
    let jsonStr = '';

    if (markerMatch && markerMatch[1]) {
      jsonStr = markerMatch[1].trim();
    } else {
      const jsonBlockRegex = /```(?:json)?\s*(\[\s*\{[\s\S]*?"box_2d"[\s\S]*?\}\s*\])\s*```/i;
      const jsonBlockMatch = text.match(jsonBlockRegex);
      if (jsonBlockMatch && jsonBlockMatch[1]) {
        jsonStr = jsonBlockMatch[1].trim();
      }
    }

    if (!jsonStr) return [];

    jsonStr = jsonStr.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();

    const parsed = JSON.parse(jsonStr);
    if (!Array.isArray(parsed)) return [];

    const catalog: FigureCatalogItem[] = [];
    for (const item of parsed) {
      if (!item.id || !item.page || !Array.isArray(item.box_2d) || item.box_2d.length !== 4) {
        continue;
      }

      catalog.push({
        id: String(item.id).trim(),
        title: String(item.title || item.id).trim(),
        page: Math.max(1, parseInt(String(item.page), 10) || 1),
        box_2d: [
          Math.max(0, Math.min(1000, Number(item.box_2d[0]) || 0)),
          Math.max(0, Math.min(1000, Number(item.box_2d[1]) || 0)),
          Math.max(0, Math.min(1000, Number(item.box_2d[2]) || 1000)),
          Math.max(0, Math.min(1000, Number(item.box_2d[3]) || 1000)),
        ],
        caption: item.caption ? String(item.caption).trim() : undefined,
      });
    }

    return catalog;
  } catch (err) {
    console.warn('[parse-figures] 解析圖表目錄 JSON 失敗:', err);
    return [];
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = typeof body?.text === 'string' ? body.text : '';

    if (!text) {
      return setCorsHeaders(NextResponse.json({ catalog: [] }));
    }

    const catalog = extractFigureCatalogFromText(text);
    return setCorsHeaders(NextResponse.json({ catalog }));
  } catch (err: any) {
    console.error('[parse-figures] API 錯誤:', err);
    return setCorsHeaders(
      NextResponse.json({ error: err?.message || '解析圖表目錄失敗', catalog: [] }, { status: 500 })
    );
  }
}
