/**
 * PDF 圖表自動裁切與視覺定位模組 (pdfFigureCropper)
 * 支援 Gemini 3.1 Flash 原生 2D Bounding Box [ymin, xmin, ymax, xmax] 空間座標
 * 透過瀏覽器端的 pdf.js 與 HTML5 Canvas，無須伺服器即可直接無損擷取論文原生高清圖表。
 */

export interface FigureCatalogItem {
  id: string; // 如 "Figure 1", "Figure 2", "Table 1"
  title: string;
  page: number; // 實體頁碼 (從 1 起算)
  box_2d: [number, number, number, number]; // [ymin, xmin, ymax, xmax]，0 ~ 1000 歸一化
  caption?: string;
}

export interface ExtractedFigure {
  id: string;
  title: string;
  page: number;
  dataUrl: string; // image/png DataURL
  box_2d: [number, number, number, number];
  caption?: string;
}

/**
 * 動態載入瀏覽器端 pdf.js (避免 Next.js SSR 伺服器端打包衝突)
 */
export async function ensurePdfJsLoaded(): Promise<any> {
  if (typeof window === 'undefined') {
    throw new Error('PDF 裁切功能僅能在瀏覽器端運行');
  }

  if ((window as any).pdfjsLib) {
    return (window as any).pdfjsLib;
  }

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector('script[src*="pdf.js"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => {
        (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
        resolve((window as any).pdfjsLib);
      });
      existingScript.addEventListener('error', reject);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js';
    script.onload = () => {
      (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
      resolve((window as any).pdfjsLib);
    };
    script.onerror = (err) => reject(new Error('載入 pdf.js 失敗: ' + err));
    document.head.appendChild(script);
  });
}

/**
 * 從 Step 1 的文字輸出中解析出 [FIGURE_CATALOG_START] ... [FIGURE_CATALOG_END]
 */
export function extractFigureCatalogFromText(text: string): FigureCatalogItem[] {
  if (!text) return [];

  try {
    // 優先匹配 [FIGURE_CATALOG_START] ... [FIGURE_CATALOG_END]
    const markerRegex = /\[FIGURE_CATALOG_START\]([\s\S]*?)\[FIGURE_CATALOG_END\]/i;
    const markerMatch = text.match(markerRegex);
    let jsonStr = '';

    if (markerMatch && markerMatch[1]) {
      jsonStr = markerMatch[1].trim();
    } else {
      // 容錯匹配 JSON 區塊中包含 "box_2d" 的部分
      const jsonBlockRegex = /```(?:json)?\s*(\[\s*\{[\s\S]*?"box_2d"[\s\S]*?\}\s*\])\s*```/i;
      const jsonBlockMatch = text.match(jsonBlockRegex);
      if (jsonBlockMatch && jsonBlockMatch[1]) {
        jsonStr = jsonBlockMatch[1].trim();
      }
    }

    if (!jsonStr) return [];

    // 去除多餘 Markdown 標記
    jsonStr = jsonStr.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();

    const parsed = JSON.parse(jsonStr);
    if (!Array.isArray(parsed)) return [];

    // 驗證結構並標準化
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
          Math.max(0, Math.min(1000, Number(item.box_2d[3]) || 1000))
        ],
        caption: item.caption ? String(item.caption).trim() : undefined
      });
    }

    return catalog;
  } catch (err) {
    console.warn('[pdfFigureCropper] 解析圖表目錄 JSON 失敗:', err);
    return [];
  }
}

/**
 * 將 Base64 字串轉換為 Uint8Array
 */
function base64ToUint8Array(base64: string): Uint8Array {
  const cleanBase64 = base64.replace(/^data:[^;]+;base64,/, '').trim();
  const binaryString = window.atob(cleanBase64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

/**
 * 依據座標從 PDF 裁切圖表
 * @param pdfBase64 原始 PDF 的 Base64 字串 (可含 data: 開頭)
 * @param catalog 解析出的圖表座標清單
 * @param scale 渲染倍率 (預設 2.0，提供 Retina 銳利畫質)
 * @param onProgress 進度回報回呼函式
 */
export async function cropFiguresFromPdf(
  pdfBase64: string,
  catalog: FigureCatalogItem[],
  scale = 2.0,
  onProgress?: (current: number, total: number, figureId: string) => void
): Promise<Record<string, ExtractedFigure>> {
  if (!pdfBase64 || !catalog || catalog.length === 0) {
    return {};
  }

  const pdfjsLib = await ensurePdfJsLoaded();
  const pdfBytes = base64ToUint8Array(pdfBase64);
  const loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
  const pdfDoc = await loadingTask.promise;
  const totalPages = pdfDoc.numPages;

  const results: Record<string, ExtractedFigure> = {};

  // 按頁碼分組，避免同一頁重複向 pdf.js 請求渲染
  const pageMap = new Map<number, FigureCatalogItem[]>();
  for (const item of catalog) {
    const p = Math.min(Math.max(1, item.page), totalPages);
    if (!pageMap.has(p)) {
      pageMap.set(p, []);
    }
    pageMap.get(p)!.push(item);
  }

  let processedCount = 0;
  const totalFigures = catalog.length;

  for (const [pageNum, items] of Array.from(pageMap.entries())) {
    try {
      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale });

      // 建立該頁的隱藏畫布
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = viewport.width;
      pageCanvas.height = viewport.height;
      const pageCtx = pageCanvas.getContext('2d', { willReadFrequently: true });
      if (!pageCtx) continue;

      await page.render({
        canvasContext: pageCtx,
        viewport
      }).promise;

      // 針對該頁中的每張圖進行座標裁切
      for (const item of items) {
        try {
          const [ymin, xmin, ymax, xmax] = item.box_2d;

          // 將 0 ~ 1000 歸一化座標轉換為 Canvas 實際像素
          let sx = Math.floor((xmin / 1000) * viewport.width);
          let sy = Math.floor((ymin / 1000) * viewport.height);
          let sw = Math.ceil(((xmax - xmin) / 1000) * viewport.width);
          let sh = Math.ceil(((ymax - ymin) / 1000) * viewport.height);

          // 邊界微調與防爆
          sx = Math.max(0, Math.min(sx, viewport.width - 10));
          sy = Math.max(0, Math.min(sy, viewport.height - 10));
          sw = Math.min(sw, viewport.width - sx);
          sh = Math.min(sh, viewport.height - sy);

          if (sw < 20 || sh < 20) {
            console.warn(`[pdfFigureCropper] 圖表 ${item.id} 尺寸過小 (${sw}x${sh})，跳過`);
            continue;
          }

          // 建立獨立的圖表畫布並截圖
          const cropCanvas = document.createElement('canvas');
          cropCanvas.width = sw;
          cropCanvas.height = sh;
          const cropCtx = cropCanvas.getContext('2d');
          if (!cropCtx) continue;

          // 填充白底以防透明圖層在黑底上失真
          cropCtx.fillStyle = '#FFFFFF';
          cropCtx.fillRect(0, 0, sw, sh);

          cropCtx.drawImage(pageCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
          const dataUrl = cropCanvas.toDataURL('image/png', 0.95);

          results[item.id] = {
            id: item.id,
            title: item.title,
            page: pageNum,
            dataUrl,
            box_2d: item.box_2d,
            caption: item.caption
          };

          processedCount++;
          if (onProgress) {
            onProgress(processedCount, totalFigures, item.id);
          }
        } catch (cropErr) {
          console.error(`[pdfFigureCropper] 裁切圖表 ${item.id} 失敗:`, cropErr);
        }
      }
    } catch (pageErr) {
      console.error(`[pdfFigureCropper] 渲染 PDF 第 ${pageNum} 頁失敗:`, pageErr);
    }
  }

  return results;
}
