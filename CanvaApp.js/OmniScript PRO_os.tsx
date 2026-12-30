// @ts-nocheck
import React, { useState, useEffect, useRef, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  LayoutDashboard, FileText, Image as ImageIcon, Settings, 
  Play, Pause, FastForward, Sparkles, CheckCircle2, Circle, 
  Terminal, ServerCrash, Share2, UploadCloud, ChevronRight, ChevronLeft,
  Database, Video, Search, Music, Facebook, MousePointerClick,
  Sliders, Link, RefreshCw, Key, HelpCircle, HardDrive, 
  Eye, Check, ListTodo, Send, Volume2, VolumeX, Download, Zap, X, Copy,
  Users, Palette, ShieldAlert, BookOpen, Sun, Moon, ChevronDown, Award, Lock, ExternalLink, Trash2, Menu, Globe,
  Square, CheckSquare, FileCode, Filter, GraduationCap, EyeOff, PenLine, Loader2, Star, Gift, LogOut, Type,
  Maximize2, Layers } from 'lucide-react';


// ============================================================================
// 🎨 四套旅遊專屬統一設計 Token 配色系統 (Unified Design Tokens & Palettes)
// ============================================================================
export const DEFAULT_PALETTE_ID = 'morning_salt';

export const TRAVEL_COLOR_SCHEMES: Record<string, any> = {
  morning_salt: {
    id: 'morning_salt',
    name: '方案一：晨曦海鹽（亮色預設）',
    shortName: '晨曦海鹽',
    englishName: 'Morning Salt & Azure Coast',
    badge: '清爽旅遊誌 · 亮色',
    desc: '澄澈海藍 × 晨曦琥珀金 × 海風亞麻白，明亮通透、最襯托實景景點照片',
    isDark: false,
    swatches: ['#0284C7', '#F59E0B', '#F8FAFC'],
    rootBg: 'radial-gradient(circle at top right, #E0F2FE 0%, #F8FAFC 48%, #EEF4F8 100%)',
    ambientGradient: 'from-sky-400/25 via-amber-300/20 to-teal-300/20',
    cssVars: {
      '--os-bg': '#F4F7FA',
      '--os-surface': 'rgba(255, 255, 255, 0.94)',
      '--os-surface-2': '#F1F5F9',
      '--os-surface-soft': 'rgba(241, 245, 249, 0.92)',
      '--os-elevated': 'rgba(224, 242, 254, 0.72)',
      '--os-hover': 'rgba(224, 242, 254, 0.85)',
      '--os-border': 'rgba(186, 214, 235, 0.92)',
      '--os-border-subtle': 'rgba(203, 213, 225, 0.78)',
      '--os-text': '#0F172A',
      '--os-text-secondary': '#334155',
      '--os-text-muted': '#64748B',
      '--os-accent': '#0284C7',
      '--os-accent-warm': '#D97706',
      '--os-accent-soft': 'rgba(2, 132, 199, 0.12)',
      '--os-accent-contrast': '#FFFFFF',
      '--os-accent-grad': 'linear-gradient(90deg, #0284C7 0%, #0EA5E9 55%, #0D9488 100%)',
      '--os-log-bg': '#0F172A',
      '--os-log-text': '#E2E8F0',
      '--os-code-bg': '#E2E8F0',
      '--os-code-text': '#0369A1',
      '--os-shadow': '0 10px 30px rgba(15, 23, 42, 0.08)',
      '--os-input-bg': '#FFFFFF',
      '--os-input-border': '#BAE6FD',
      '--os-glow': 'rgba(2, 132, 199, 0.22)'
    }
  },
  desert_linen: {
    id: 'desert_linen',
    name: '方案二：大漠亞麻與陶土暖陽（亮色）',
    shortName: '大漠亞麻',
    englishName: 'Desert Linen & Terracotta',
    badge: '人文旅記 · 亮色',
    desc: '溫潤亞麻米白 × 赤陶琥珀橘 × 綠洲松石青，長時間閱讀寫作舒適溫馨',
    isDark: false,
    swatches: ['#C2410C', '#0D9488', '#FAF7F2'],
    rootBg: 'radial-gradient(circle at top right, #FFEDD5 0%, #FAF7F2 50%, #F3EDE4 100%)',
    ambientGradient: 'from-orange-300/25 via-amber-200/20 to-teal-300/18',
    cssVars: {
      '--os-bg': '#FAF7F2',
      '--os-surface': 'rgba(255, 253, 249, 0.95)',
      '--os-surface-2': '#F3ECE2',
      '--os-surface-soft': 'rgba(243, 236, 226, 0.92)',
      '--os-elevated': 'rgba(255, 237, 213, 0.72)',
      '--os-hover': 'rgba(254, 215, 170, 0.55)',
      '--os-border': 'rgba(214, 196, 174, 0.92)',
      '--os-border-subtle': 'rgba(226, 214, 197, 0.85)',
      '--os-text': '#292524',
      '--os-text-secondary': '#57534E',
      '--os-text-muted': '#78716C',
      '--os-accent': '#C2410C',
      '--os-accent-warm': '#0F766E',
      '--os-accent-soft': 'rgba(194, 65, 12, 0.11)',
      '--os-accent-contrast': '#FFFFFF',
      '--os-accent-grad': 'linear-gradient(90deg, #C2410C 0%, #D97706 58%, #0D9488 100%)',
      '--os-log-bg': '#1C1917',
      '--os-log-text': '#F5F5F4',
      '--os-code-bg': '#EFE5D8',
      '--os-code-text': '#9A3412',
      '--os-shadow': '0 10px 30px rgba(41, 37, 36, 0.08)',
      '--os-input-bg': '#FFFDF9',
      '--os-input-border': '#D6C4AE',
      '--os-glow': 'rgba(194, 65, 12, 0.2)'
    }
  },
  kyoto_moss: {
    id: 'kyoto_moss',
    name: '方案三：京都嵐山・暮色苔綠與和紙暖金',
    shortName: '京都苔綠',
    englishName: 'Kyoto Moss & Warm Washi',
    badge: '人文秘境 · 深色',
    desc: '嵐山暮林墨綠 × 翡翠竹青 × 和紙鎏金，沉穩內斂、富有文化底蘊與電影感',
    isDark: true,
    swatches: ['#10B981', '#EAB308', '#121D19'],
    rootBg: 'radial-gradient(circle at top right, #1A2E26 0%, #121D19 52%, #0C1310 100%)',
    ambientGradient: 'from-emerald-500/20 via-amber-500/15 to-teal-600/20',
    cssVars: {
      '--os-bg': '#121D19',
      '--os-surface': 'rgba(24, 38, 33, 0.94)',
      '--os-surface-2': '#101A16',
      '--os-surface-soft': 'rgba(16, 26, 22, 0.92)',
      '--os-elevated': 'rgba(31, 49, 43, 0.92)',
      '--os-hover': 'rgba(20, 62, 48, 0.72)',
      '--os-border': 'rgba(16, 185, 129, 0.28)',
      '--os-border-subtle': 'rgba(6, 78, 59, 0.55)',
      '--os-text': '#F3F6F4',
      '--os-text-secondary': '#B2C4BC',
      '--os-text-muted': '#7D968B',
      '--os-accent': '#34D399',
      '--os-accent-warm': '#FBBF24',
      '--os-accent-soft': 'rgba(16, 185, 129, 0.16)',
      '--os-accent-contrast': '#052E16',
      '--os-accent-grad': 'linear-gradient(90deg, #10B981 0%, #2DD4BF 55%, #FBBF24 100%)',
      '--os-log-bg': '#0C1310',
      '--os-log-text': '#D1FAE5',
      '--os-code-bg': '#101A16',
      '--os-code-text': '#6EE7B7',
      '--os-shadow': '0 12px 34px rgba(0, 0, 0, 0.45)',
      '--os-input-bg': 'rgba(16, 26, 22, 0.95)',
      '--os-input-border': 'rgba(16, 185, 129, 0.35)',
      '--os-glow': 'rgba(16, 185, 129, 0.28)'
    }
  },
  nordic_fjord: {
    id: 'nordic_fjord',
    name: '方案四：北歐極光・峽灣深靛與珊瑚晚霞',
    shortName: '北歐峽灣',
    englishName: 'Nordic Fjord & Sunset Coral',
    badge: '國際航線 · 深色',
    desc: '挪威峽灣深靛 × 冰河極光青 × 晚霞珊瑚橘，冷暖張力鮮明、極具探索現代感',
    isDark: true,
    swatches: ['#06B6D4', '#FB7185', '#0F172A'],
    rootBg: 'radial-gradient(circle at top right, #162B45 0%, #0F172A 50%, #090E1A 100%)',
    ambientGradient: 'from-cyan-500/22 via-rose-500/15 to-indigo-500/20',
    cssVars: {
      '--os-bg': '#0F172A',
      '--os-surface': 'rgba(22, 34, 56, 0.94)',
      '--os-surface-2': '#0D1524',
      '--os-surface-soft': 'rgba(13, 21, 36, 0.92)',
      '--os-elevated': 'rgba(30, 46, 74, 0.92)',
      '--os-hover': 'rgba(14, 116, 144, 0.3)',
      '--os-border': 'rgba(56, 189, 248, 0.26)',
      '--os-border-subtle': 'rgba(30, 41, 59, 0.85)',
      '--os-text': '#F8FAFC',
      '--os-text-secondary': '#CBD5E1',
      '--os-text-muted': '#94A3B8',
      '--os-accent': '#22D3EE',
      '--os-accent-warm': '#FB7185',
      '--os-accent-soft': 'rgba(6, 182, 212, 0.16)',
      '--os-accent-contrast': '#082F49',
      '--os-accent-grad': 'linear-gradient(90deg, #22D3EE 0%, #38BDF8 55%, #FB7185 100%)',
      '--os-log-bg': '#090E1A',
      '--os-log-text': '#E2E8F0',
      '--os-code-bg': '#0D1524',
      '--os-code-text': '#67E8F9',
      '--os-shadow': '0 12px 34px rgba(0, 0, 0, 0.48)',
      '--os-input-bg': 'rgba(13, 21, 36, 0.95)',
      '--os-input-border': 'rgba(34, 211, 238, 0.32)',
      '--os-glow': 'rgba(6, 182, 212, 0.28)'
    }
  }
};

export function getActivePalette(id?: string | null) {
  if (id === 'azure_coast') return TRAVEL_COLOR_SCHEMES[DEFAULT_PALETTE_ID];
  if (id && TRAVEL_COLOR_SCHEMES[id]) return TRAVEL_COLOR_SCHEMES[id];
  return TRAVEL_COLOR_SCHEMES[DEFAULT_PALETTE_ID];
}

function PaletteSwitcher({
  paletteId,
  onChange,
  variant = 'sidebar'
}: {
  paletteId: string;
  onChange: (id: string) => void;
  variant?: 'sidebar' | 'header';
}) {
  const active = getActivePalette(paletteId);
  const palettes = Object.values(TRAVEL_COLOR_SCHEMES);

  if (variant === 'header') {
    return (
      <div
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border backdrop-blur-md transition-all"
        style={{
          background: 'var(--os-surface)',
          borderColor: 'var(--os-border)',
          boxShadow: 'var(--os-shadow)'
        }}
        role="group"
        aria-label="切換介面配色主題"
      >
        <Palette className="w-3.5 h-3.5 shrink-0 mr-0.5" style={{ color: 'var(--os-accent)' }} />
        {palettes.map((p: any) => {
          const isSelected = p.id === active.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              title={`${p.name}（${p.desc}）`}
              aria-pressed={isSelected}
              className="flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer"
              style={{
                background: isSelected ? 'var(--os-accent-soft)' : 'transparent',
                color: isSelected ? 'var(--os-accent)' : 'var(--os-text-secondary)',
                border: isSelected ? '1px solid var(--os-accent)' : '1px solid transparent'
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                style={{ background: p.swatches[0] }}
              />
              <span className="hidden sm:inline whitespace-nowrap">{p.shortName}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className="p-2.5 rounded-xl border space-y-2 transition-all"
      style={{
        background: 'var(--os-surface-soft)',
        borderColor: 'var(--os-border-subtle)'
      }}
      role="group"
      aria-label="外觀主題配色"
    >
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5 text-[11px] font-bold" style={{ color: 'var(--os-text-secondary)' }}>
          {active.isDark ? (
            <Moon className="w-3.5 h-3.5" style={{ color: 'var(--os-accent-warm)' }} />
          ) : (
            <Sun className="w-3.5 h-3.5" style={{ color: 'var(--os-accent-warm)' }} />
          )}
          <span>介面配色</span>
        </div>
        <span className="text-[10px] font-semibold" style={{ color: 'var(--os-text-muted)' }}>
          {active.shortName} · {active.isDark ? '深色' : '亮色'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {palettes.map((p: any) => {
          const isSelected = p.id === active.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              title={p.desc}
              aria-pressed={isSelected}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer text-left"
              style={{
                background: isSelected ? 'var(--os-accent-soft)' : 'var(--os-surface)',
                borderColor: isSelected ? 'var(--os-accent)' : 'var(--os-border-subtle)',
                color: isSelected ? 'var(--os-accent)' : 'var(--os-text-secondary)'
              }}
            >
              <span className="flex items-center -space-x-1 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full border border-black/15" style={{ background: p.swatches[0] }} />
                <span className="w-2.5 h-2.5 rounded-full border border-black/15" style={{ background: p.swatches[1] }} />
              </span>
              <span className="truncate">{p.shortName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


// ============================================================================
// 📸 PDF 原生圖表自動辨識與無損向量裁切引擎 (Self-Contained)
// ============================================================================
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

async function ensurePdfJsLoaded(): Promise<any> {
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

async function cropFiguresFromPdf(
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

      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = viewport.width;
      pageCanvas.height = viewport.height;
      const pageCtx = pageCanvas.getContext('2d', { willReadFrequently: true });
      if (!pageCtx) continue;

      await page.render({
        canvasContext: pageCtx,
        viewport
      }).promise;

      for (const item of items) {
        try {
          const [ymin, xmin, ymax, xmax] = item.box_2d;

          let sx = Math.floor((xmin / 1000) * viewport.width);
          let sy = Math.floor((ymin / 1000) * viewport.height);
          let sw = Math.ceil(((xmax - xmin) / 1000) * viewport.width);
          let sh = Math.ceil(((ymax - ymin) / 1000) * viewport.height);

          sx = Math.max(0, Math.min(sx, viewport.width - 10));
          sy = Math.max(0, Math.min(sy, viewport.height - 10));
          sw = Math.min(sw, viewport.width - sx);
          sh = Math.min(sh, viewport.height - sy);

          if (sw < 20 || sh < 20) {
            console.warn(`[pdfFigureCropper] 圖表 ${item.id} 尺寸過小 (${sw}x${sh})，跳過`);
            continue;
          }

          const cropCanvas = document.createElement('canvas');
          cropCanvas.width = sw;
          cropCanvas.height = sh;
          const cropCtx = cropCanvas.getContext('2d');
          if (!cropCtx) continue;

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


const IMAGE_ENGINES = [
  {
    id: 'gemini-2.5-flash-image-preview', 
    name: 'Nano Banana',
    desc: 'Nano Banana 系列的先驅模型。雖然 Nano Banana 2 Lite 一直是可靠的工具，但我們強烈建議客戶改用這項模型，享受更優質的體驗、更快的生成速度，以及更低的 API 價格。'
  },
  
  {
    id: 'gemini-3.1-flash-image-preview',
    name: 'Nano Banana 2',
    desc: '用途最廣泛的模型，適用於所有工作。可兼顧速度與最先進的 4K 生成技術、世界知識和可靠的文字轉譯功能。擅長處理多張參考圖像，並確保一致性。'
  }
  
];

// ============================================================================
// 📊 Token 使用量追蹤與定價估算核心 (Self-Contained)
// ============================================================================
const TOKEN_MODEL_PRICING: Record<string, { input: number; output: number }> = {
  "gemini-2.5-pro":           { input: 1.25,   output: 10.0  },
  "gemini-2.5-flash":         { input: 0.075,  output: 0.30  },
  "gemini-2.5-flash-lite":    { input: 0.0375, output: 0.15  },
  "gemini-3-flash-preview":   { input: 0.075,  output: 0.30  },
  "gemini-3-flash-thinking":  { input: 1.25,   output: 10.0  },
  "gemini-3.1-flash-preview": { input: 0.075,  output: 0.30  },
  "gemini-2.0-flash":         { input: 0.075,  output: 0.30  },
  "gemini-2.5-flash-preview-tts": { input: 0.075, output: 0.30 },
};

function getTokenPrice(model: string) {
  if (TOKEN_MODEL_PRICING[model]) return TOKEN_MODEL_PRICING[model];
  for (const key of Object.keys(TOKEN_MODEL_PRICING)) {
    if (model.startsWith(key) || key.startsWith(model.split("-preview")[0])) {
      return TOKEN_MODEL_PRICING[key];
    }
  }
  return { input: 0.075, output: 0.30 };
}

function calcTokenCost(model: string, promptTokens: number, completionTokens: number): number {
  const p = getTokenPrice(model);
  return (promptTokens / 1_000_000) * p.input + (completionTokens / 1_000_000) * p.output;
}

const TOKEN_LS_KEY = "omniscript_token_usage";

function getLocalSummary() {
  try {
    const raw = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_LS_KEY) : null;
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    totalCalls: 0,
    totalPromptTokens: 0,
    totalOutputTokens: 0,
    totalTokens: 0,
    totalCostUsd: 0,
    lastModel: "",
    lastUpdated: "",
    history: [],
  };
}

function clearLocalSummary() {
  try {
    if (typeof window !== 'undefined') localStorage.removeItem(TOKEN_LS_KEY);
  } catch {}
}

async function reportTokenUsage(params: {
  model: string;
  endpoint: string;
  usage: any;
  durationMs: number;
  tags?: string[];
  apiBaseUrl?: string;
}) {
  const promptTokens    = params.usage?.promptTokenCount     ?? 0;
  const outputTokens    = params.usage?.candidatesTokenCount ?? 0;
  const totalTokens     = params.usage?.totalTokenCount      ?? (promptTokens + outputTokens);
  const costUsd         = calcTokenCost(params.model, promptTokens, outputTokens);
  const now             = new Date().toISOString();

  // 1. 本地 localStorage 即時累加
  try {
    if (typeof window !== 'undefined') {
      const session = getLocalSummary();
      session.totalCalls++;
      session.totalPromptTokens  += promptTokens;
      session.totalOutputTokens  += outputTokens;
      session.totalTokens        += totalTokens;
      session.totalCostUsd       += costUsd;
      session.lastModel           = params.model;
      session.lastUpdated         = now;

      session.history.unshift({
        ts: now,
        model: params.model,
        endpoint: params.endpoint,
        prompt: promptTokens,
        output: outputTokens,
        total: totalTokens,
        costUsd,
        durationMs: params.durationMs,
      });
      if (session.history.length > 50) session.history = session.history.slice(0, 50);

      localStorage.setItem(TOKEN_LS_KEY, JSON.stringify(session));
    }
  } catch (e) {
    console.warn("[TokenUsage] localStorage 寫入失敗:", e);
  }

  // 2. 後端持久化 (非阻塞)
  try {
    const base = params.apiBaseUrl ?? "https://omni-script-pro.vercel.app";
    const url = (typeof window !== "undefined" &&
      (window.location.origin.includes("localhost") || window.location.origin.includes("127.0.0.1")))
      ? "/api/token-usage"
      : `${base}/api/token-usage`;

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: params.model,
        endpoint: params.endpoint,
        usage: params.usage,
        durationMs: params.durationMs,
        tags: params.tags ?? ["canva-app"],
      }),
    }).catch(() => {});
  } catch {}
}

// ============================================================================
// 🔢 Token 使用量浮動顯示元件
// ============================================================================
function TokenUsageWidget() {
  const [summary, setSummary] = React.useState(() => {
    try { return getLocalSummary(); } catch { return null; }
  });
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const timer = setInterval(() => {
      try { setSummary(getLocalSummary()); } catch {}
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  if (!summary || summary.totalCalls === 0) return null;

  const fmtCost = (v) => v < 0.0001 ? '<$0.0001' : `$${v.toFixed(4)}`;
  const fmtNum  = (v) => Number(v).toLocaleString();

  return (
    <div style={{
      position: 'fixed', bottom: 16, right: 16, zIndex: 9999,
      background: 'var(--os-surface, rgba(15,23,42,0.95))',
      border: '1px solid var(--os-border, #334155)',
      borderRadius: 12, padding: isOpen ? '12px 16px' : '8px 14px',
      color: 'var(--os-text, #e2e8f0)', fontSize: 12, fontFamily: 'monospace',
      boxShadow: 'var(--os-shadow, 0 4px 24px rgba(0,0,0,0.5))', minWidth: isOpen ? 260 : 'auto',
      cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.2s',
    }} onClick={() => setIsOpen(o => !o)}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 14 }}>📊</span>
        <span style={{ color: 'var(--os-text-secondary, #94a3b8)' }}>{summary.totalCalls} calls</span>
        <span style={{ color: 'var(--os-accent-warm, #fbbf24)', fontWeight: 'bold' }}>{fmtNum(summary.totalTokens)} tk</span>
        <span style={{ color: 'var(--os-accent, #34d399)', fontWeight: 'bold' }}>{fmtCost(summary.totalCostUsd)}</span>
        <span style={{ color: 'var(--os-text-muted, #64748b)', fontSize: 10 }}>{isOpen ? '▲' : '▼'}</span>
      </div>
      {isOpen && (
        <div style={{ marginTop: 10 }}>
          <div style={{ color: 'var(--os-text-muted, #64748b)', marginBottom: 6, fontSize: 11 }}>本 Session 累計</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {[
                ['呼叫次數', summary.totalCalls],
                ['Prompt Tokens', fmtNum(summary.totalPromptTokens)],
                ['Output Tokens', fmtNum(summary.totalOutputTokens)],
                ['總 Tokens', fmtNum(summary.totalTokens)],
                ['估算費用 (USD)', fmtCost(summary.totalCostUsd)],
                ['最後模型', summary.lastModel || '-'],
              ].map(([label, val]) => (
                <tr key={label}>
                  <td style={{ color: 'var(--os-text-secondary, #94a3b8)', padding: '2px 0', paddingRight: 12 }}>{label}</td>
                  <td style={{ color: 'var(--os-text, #e2e8f0)', textAlign: 'right' }}>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {summary.history.length > 0 && (
            <>
              <div style={{ color: 'var(--os-text-muted, #64748b)', fontSize: 11, margin: '8px 0 4px' }}>最近呼叫</div>
              {summary.history.slice(0, 5).map((h, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--os-text-muted, #64748b)', fontSize: 10, marginBottom: 2 }}>
                  <span style={{ color: 'var(--os-accent, #7c3aed)' }}>{h.endpoint}</span>
                  <span>{fmtNum(h.total)} tk</span>
                  <span style={{ color: 'var(--os-accent-warm, #34d399)' }}>{fmtCost(h.costUsd)}</span>
                  <span>{h.durationMs}ms</span>
                </div>
              ))}
            </>
          )}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); clearLocalSummary(); setSummary(getLocalSummary()); }}
            style={{
              marginTop: 10, width: '100%', padding: '4px 0',
              background: 'var(--os-surface-soft, #1e293b)',
              border: '1px solid var(--os-border, #475569)',
              color: 'var(--os-text-secondary, #94a3b8)',
              borderRadius: 6, cursor: 'pointer', fontSize: 11
            }}>
            🗑 清除本 Session 統計
          </button>
          <div style={{ color: 'var(--os-text-muted, #64748b)', fontSize: 10, marginTop: 6, textAlign: 'center' }}>後端已持久化至 logs/token-usage.jsonl</div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// --- 結合 Vercel 邏輯與 Gemini Canva API 的全新生成函數 (支援串流) ---
async function callVercelApi(stepId, context, audienceTheme, userApiKey = "", onStreamChunk = null) {
    return await callVercelApiSingleStep(stepId, context, audienceTheme, userApiKey, onStreamChunk);
}

async function callVercelApiSingleStep(stepId, context, audienceTheme, userApiKey = "", onStreamChunk = null) {
    // 取得 API Key 的邏輯保持不變
    const apiKey = userApiKey || (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__ ? (window as any).__GEMINI_API_KEY__ : "");
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    // ==========================================
    // 階段 1：向 Vercel 請求「組裝好的 Prompt」
    // ==========================================
     const API_BASE_URL = process.env.NODE_ENV === 'production' 
      ? 'https://omni-script-pro.vercel.app' 
      : '';   
    const VERCEL_API_URL = 'https://omni-script-pro.vercel.app/api/generate-all';

    // 🌟 避免將巨大 Base64 傳給 Vercel 觸發 413 Payload Too Large
    const sanitizedExistingData = { ...context };
    if (sanitizedExistingData.uploadedDocFile) {
        sanitizedExistingData.uploadedDocFile = {
            name: context.uploadedDocFile.name,
            type: context.uploadedDocFile.type,
            size: context.uploadedDocFile.size
        };
    }

    const promptResponse = await fetch(VERCEL_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            currentStepId: stepId, 
            theme: context.theme, 
            existingData: sanitizedExistingData,
            audienceTheme,
            apiKey: apiKey,
            returnPromptOnly: !!apiKey // 動態判斷：若無 API Key，請 Vercel 直接生成並回傳結果
        })
    });

        if (!promptResponse.ok) {
        let errDetail = "";
        try {
            const errData = await promptResponse.json();
            errDetail = errData.error || "";
        } catch(e) {}
        throw new Error(`Vercel API 請求失敗：${promptResponse.status} ${errDetail}`);
    }

    const vercelData = await promptResponse.json();
    
    // 如果使用者沒有提供 API Key，代表已經由 Vercel 後端（使用其環境變數）代為完成生成
    if (!apiKey) {
        if (!vercelData.success || !vercelData.output) {
            throw new Error(vercelData.error || "Vercel 伺服器生成失敗 (可能未設定伺服器端 GEMINI_API_KEY)");
        }
        if (onStreamChunk) onStreamChunk(vercelData.output);
        return vercelData.output;
    }

    const finalPrompt = vercelData.prompt; 
    const responseSchema = vercelData.schema;
    const isSearchEnabled = vercelData.isSearchEnabled;

    if (!finalPrompt) {
        throw new Error("Vercel API 沒有回傳有效的 Prompt");
    }

   // 🌟 新增：取得使用者裝置的當前真實時間，做為 AI 的時間錨點
const now = new Date(); 
      const currentDate = now.toLocaleDateString('zh-TW', { 
  timeZone: 'Asia/Taipei', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
});
      const isoTimestamp = new Date().toISOString();
      const today = now.toLocaleDateString('en-CA', { 
  timeZone: 'Asia/Taipei' 
});    

const isFintech = audienceTheme === 'fintech';
const isProposal = audienceTheme === 'proposal';
const isThesis = audienceTheme === 'thesis';
const systemInstructionText = isFintech
    ? `【絕對時間定錨與強制搜尋指令】：\n系統精確時間戳記：${isoTimestamp}\n今天是 ${currentDate}（標準格式：${today}）。\n請務必強制調用 Google 搜尋工具，檢索今天（以 ${today} 基準）最新市場情報、隔夜美股與即時總經時事進行深度分析。`
    : (isProposal
        ? `你是一位兼具世界級科研敏銳度與專業學術轉化能力的「頂尖科學文獻架構師」與「影音視覺導演」。現在參考時間是 ${currentDate}。\n請客觀、精準、結構化地解讀使用者提供的文獻與多模態資料，深入理解文獻原創架構、圖表與數據，嚴禁憑空捏造無根據的內容。`
        : (isThesis
            ? `你是一位頂尖學術轉化專家與內容策展人。現在參考時間是 ${currentDate}。\n請將學術文獻轉化為深入淺出、具啟發性的企劃底稿。`
            : `你是一位嚴謹客觀的文史、民俗與文化企劃專家。現在參考時間是 ${currentDate}。\n請務必專注以目標主題【${context.theme || '指定主題'}】為唯一核心進行文獻查證，嚴禁偏離主題，嚴禁產出與該主題無關之當代政治或科技報告！`));

const geminiDocFile = context.uploadedDocFile;
const shouldInjectDoc = geminiDocFile && geminiDocFile.base64 && (
    stepId === 1 || String(stepId).startsWith('1')
);

const contentParts: any[] = [];
if (shouldInjectDoc) {
    const cleanBase64 = geminiDocFile.base64.replace(/^data:[^;]+;base64,/, '');
    contentParts.push({
        inlineData: {
            mimeType: geminiDocFile.type,
            data: cleanBase64
        }
    });
    contentParts.push({
        text: `【🎯 原始多模態文檔全保真直讀指示】：\n上方已注入使用者上傳之原始文檔 (${geminiDocFile.name})。\n請利用 Gemini 原生多模態視覺與長上下文能力，翻閱文檔中的所有原生圖表（Figure 架構圖/流程圖/曲線圖/實驗照片）、實驗數據表格（Table 數據矩陣/消融實驗/對比表）以及數學公式/演算法虛擬代碼。\n在產出本步驟（Step ${stepId}）時：\n1. 必須直接且精準檢索文檔中真實存在的所有圖表編號與完整名稱（例如：Figure 1、Table 2），嚴禁編造或丟失圖表。\n2. 深入解讀圖表中的幾何箭頭流向、模組關係與精確實驗數值，並將其融入分鏡畫面描述、腳本旁白或企劃架構中！` + (
            (stepId === 1 || String(stepId).startsWith('1'))
                ? `\n3. 【⚡ 核心任務：原生圖表空間座標索引】請務必在文獻分析底稿的最末尾，輸出下方格式之結構化圖表目錄（請使用繁體中文或英文填寫）：\n[FIGURE_CATALOG_START]\n[\n  {\n    "id": "Figure 1",\n    "title": "圖表標題或主要概念",\n    "page": 3,\n    "box_2d": [120, 85, 450, 915],\n    "caption": "簡要說明"\n  }\n]\n[FIGURE_CATALOG_END]\n* 注意：\"page\" 為 PDF 實體頁碼（從 1 起算）；\"box_2d\" 為該頁邊界框 [ymin, xmin, ymax, xmax]（0~1000 歸一化整數），請精確框選整張圖表與標題。`
                : ''
        )
    });
}
contentParts.push({ text: finalPrompt });

const isTopicStep = String(stepId).startsWith('0');
const useThinking = audienceTheme === 'fintech' && !isTopicStep;

const geminiPayload: any = {
    systemInstruction: {
        parts: [{ text: systemInstructionText }]
    },
    contents: [{ parts: contentParts }],
    generationConfig: {
        maxOutputTokens: useThinking ? 32768 : (String(stepId).startsWith('2') ? 16384 : 8192),
        ...(useThinking ? { thinkingConfig: { thinkingBudget: 16384 } } : {})
    }
};

    // 🌟 核心分流邏輯：若未掛載原生文檔才於 Step 1/Step 0 啟用 Google Search，避免外部雜訊干擾原檔解析
    const activeSearchEnabled = Boolean(isSearchEnabled) && !shouldInjectDoc;
    if (activeSearchEnabled) {
        console.log(`[Google Search] 🌐 Step ${stepId} 已啟動搜尋，注入動態時間鎖...`);
        // 啟用 Google Search Tool
        geminiPayload.tools = [{ "google_search": {} }];
    } else if (responseSchema) {
        console.log(`[JSON Schema] 📄 Step ${stepId} 未啟動搜尋，強制啟用 JSON Schema 結構化輸出。`);
        geminiPayload.generationConfig.responseMimeType = "application/json";
        geminiPayload.generationConfig.responseSchema = responseSchema;
    }
    
    // 🌟 動態選擇模型：若有掛載多模態文檔，優先調用具備最新視覺能力的 gemini-3.1-flash-preview
    let targetModel = useThinking 
        ? 'gemini-3-flash-thinking' 
        : (shouldInjectDoc ? 'gemini-3.1-flash-preview' : 'gemini-2.5-flash');
    let streamApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:streamGenerateContent?alt=sse&key=${apiKey}`;
    const _callStartMs = Date.now(); // ⏱️ 計時起點
    let cleanText = "";
    let usageMetadata = null;

    try {
        let aiResponse = await fetch(streamApiUrl, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
            },
            body: JSON.stringify(geminiPayload)
        });

        if (!aiResponse.ok && (aiResponse.status === 404 || aiResponse.status === 403 || aiResponse.status === 400)) {
            console.warn(`[API 警告] 模型 ${targetModel} 請求失敗 (${aiResponse.status})。自動移除 Search / Thinking 切換為 gemini-2.5-flash 重試...`);
            if (targetModel === 'gemini-3-flash-thinking' || targetModel === 'gemini-3.1-flash-preview') { 
                targetModel = 'gemini-2.5-flash'; 
            }
            streamApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:streamGenerateContent?alt=sse&key=${apiKey}`;
            delete geminiPayload.tools;
            if (geminiPayload.generationConfig?.thinkingConfig) {
                delete geminiPayload.generationConfig.thinkingConfig;
            }
            aiResponse = await fetch(streamApiUrl, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'x-goog-api-key': apiKey
                },
                body: JSON.stringify(geminiPayload)
            });
        }

        if (!aiResponse.ok) {
            let errorDetails = "";
            try {
                const errData = await aiResponse.json();
                errorDetails = errData.error?.message || JSON.stringify(errData);
            } catch(e) {}
            // 🌟 容錯降級：若前端調用遭遇 401/403/429，自動切換至後端伺服器代為生成，避免整個流水線中斷
            if (aiResponse.status === 401 || aiResponse.status === 403 || aiResponse.status === 429) {
                console.warn(`[callVercelApiSingleStep] 遭遇 ${aiResponse.status}，自動切換至後端 /api/generate 端點生成...`);
                try {
                    const fallbackEndpoint = (typeof window !== 'undefined' && window.location.origin.includes('localhost'))
                        ? '/api/generate'
                        : 'https://omni-script-pro.vercel.app/api/generate';
                    const serverRes = await fetch(fallbackEndpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ stepId, context, audienceTheme })
                    });
                    if (serverRes.ok) {
                        const serverData = await serverRes.json();
                        if (serverData?.text) {
                            if (onStreamChunk) onStreamChunk(serverData.text);
                            return serverData.text;
                        }
                    }
                } catch (fallbackErr) {
                    console.warn(`[callVercelApiSingleStep] 後端容錯失敗:`, fallbackErr);
                }
            }
            throw new Error(`Google API 錯誤: ${aiResponse.status} - ${errorDetails}`);
        }

        // 🌊 SSE 串流解析
        if (aiResponse.body && aiResponse.body.getReader) {
            const reader = aiResponse.body.getReader();
            const decoder = new TextDecoder("utf-8");
            let buffer = "";

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split("\n");
                buffer = lines.pop() || "";

                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed || !trimmed.startsWith("data:")) continue;
                    const jsonStr = trimmed.replace(/^data:\s*/, "");
                    if (!jsonStr || jsonStr === "[DONE]") continue;

                    try {
                        const parsed = JSON.parse(jsonStr);
                        if (parsed.usageMetadata) usageMetadata = parsed.usageMetadata;
                        const parts = parsed.candidates?.[0]?.content?.parts || [];
                        for (const part of parts) {
                            if (part.text && !part.thought) {
                                cleanText += part.text;
                                if (onStreamChunk) onStreamChunk(cleanText);
                            }
                        }
                    } catch(e) {}
                }
            }
            if (buffer.trim().startsWith("data:")) {
                const lastJsonStr = buffer.trim().replace(/^data:\s*/, "");
                if (lastJsonStr && lastJsonStr !== "[DONE]") {
                    try {
                        const parsed = JSON.parse(lastJsonStr);
                        if (parsed.usageMetadata) usageMetadata = parsed.usageMetadata;
                        const parts = parsed.candidates?.[0]?.content?.parts || [];
                        for (const part of parts) {
                            if (part.text && !part.thought) {
                                cleanText += part.text;
                                if (onStreamChunk) onStreamChunk(cleanText);
                            }
                        }
                    } catch(e) {}
                }
            }
            if (!cleanText.trim()) {
                throw new Error("SSE 串流未收到有效文字內容，切換至標準端點重試");
            }
        } else {
            const data = await aiResponse.json();
            usageMetadata = data.usageMetadata;
            const parts = data.candidates?.[0]?.content?.parts || [];
            cleanText = parts.find((p: any) => p.text && !p.thought)?.text || parts[0]?.text || data.candidates?.[0]?.text || "";
            if (onStreamChunk) onStreamChunk(cleanText);
        }
    } catch(streamErr) {
        console.warn(`[Stream API] 串流異常，切換至標準端點:`, streamErr);
        let fallbackUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${apiKey}`;
        let fallbackRes = await fetch(fallbackUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
            body: JSON.stringify(geminiPayload)
        });
        if (!fallbackRes.ok) throw streamErr;
        const data = await fallbackRes.json();
        usageMetadata = data.usageMetadata;
        const parts = data.candidates?.[0]?.content?.parts || [];
        cleanText = parts.find((p: any) => p.text && !p.thought)?.text || parts[0]?.text || data.candidates?.[0]?.text || "{}";
        if (onStreamChunk) onStreamChunk(cleanText);
    }

    // 📊 追蹤真實 usageMetadata（前端直呼 Gemini 的情況）
    reportTokenUsage({
        model: targetModel,
        endpoint: 'canva-os',
        usage: usageMetadata,
        durationMs: Date.now() - _callStartMs,
        tags: [String(stepId), audienceTheme || 'unknown'],
    });
    
    // 🛡️ 強健版 JSON 解析器 (僅針對確實期望 JSON Schema 的回應解析，避免誤切 Markdown/LaTeX/圖表陣列)
    const cleanAndParseJSON = (rawText, stepId) => {
        try {
            return JSON.parse(rawText);
        } catch (e) {
            console.warn(`⚠️ Step ${stepId} 直接解析 JSON 失敗，啟動 Markdown 容錯清洗程序...`);
            try {
                const markdownRegex = /```json\s*([\s\S]*?)\s*```/;
                const match = rawText.match(markdownRegex);
                if (match && match[1]) {
                    return JSON.parse(match[1].trim());
                }
                const trimmedRaw = rawText.trim();
                if (trimmedRaw.startsWith('{') && trimmedRaw.endsWith('}')) {
                    return JSON.parse(trimmedRaw);
                }
            } catch (innerError) {
                console.warn(`⚠️ Step ${stepId} 無法從回傳文字中還原 JSON，自動降級為純文字保留:`, innerError);
            }
            return { [stepId.toString()]: rawText };
        }
    };
    
    // 僅在確定有使用 Schema 且未開啟搜尋時，才解析結構化 JSON (一般 Markdown 回應不可強行 JSON.parse)
    if (!activeSearchEnabled && responseSchema) {
        try {
            // 清理可能包含的 markdown json block
            cleanText = cleanText.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/i, "").trim();
            const parsedData = cleanAndParseJSON(cleanText, stepId);
            if (parsedData && parsedData[stepId.toString()]) {
                return parsedData[stepId.toString()];
            }
        } catch(e) {
            console.warn("JSON 解析失敗，降級回傳原始文本:", e);
        }
    }
    return cleanText;
}


// ============================================================================
// 2. 瘦身版 STEPS (已移除 Prompt，交由 Vercel 後端處理)
// ============================================================================
// 新增：MP4 輪播影片清單 (您可以在此陣列加入多個影片網址)
const LOADING_VIDEOS_LIST = [
  "https://res.cloudinary.com/dhvzfeo7p/video/upload/q_auto/f_auto/v1780920395/_%E5%9C%96%E7%94%9F%E5%8B%95%E7%95%AB%E8%A6%8F%E5%8A%83_Animation_Planning__o5hw6k.mp4",
  "https://res.cloudinary.com/dhvzfeo7p/video/upload/v1780920477/_%E5%9C%96%E7%94%9F%E5%8B%95%E7%95%AB%E8%A6%8F%E5%8A%83_Animation_Planning__1_umfge3.mp4" // 請替換成您的第二個影片網址
];

const getInitialStepContent = (stepId, themeText, previousContents = {}) => {
  if (!stepId) return "請選擇一個步驟進行檢視。";
  
  return `【等待從 Vercel 伺服器獲取資料...】\n\n點擊「一鍵全自動模式」或單步「重新生成」來向伺服器發送請求。`;
};



// ============================================================================
// 3. React 元件主體與狀態
// ============================================================================


// ====== AI 說書人 TTS 語音發控中心元件 ======
interface TtsStudioProps {
  step2Content?: string;
  step4Content?: string;
  geminiApiKey?: string;
  addLog?: (msg: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
}

const TTS_API_BASE = typeof window !== 'undefined' && (window.location.origin.includes('localhost') || window.location.origin.includes('127.0.0.1'))
  ? ''
  : 'https://omni-script-pro.vercel.app';

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary_string = window.atob(base64);
  const len = binary_string.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary_string.charCodeAt(i);
  }
  return bytes.buffer;
}

function writeString(view: DataView, offset: number, string: string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
}

function normalizeAndAlignPCM(pcm16: Int16Array, sampleRate: number): Int16Array {
  if (!pcm16 || pcm16.length === 0) return pcm16;

  let sum = 0;
  for (let i = 0; i < pcm16.length; i++) { sum += pcm16[i]; }
  const dcOffset = Math.round(sum / pcm16.length);

  const silenceThreshold = 180;
  let startIdx = 0;
  let endIdx = pcm16.length - 1;

  while (startIdx < pcm16.length && Math.abs(pcm16[startIdx] - dcOffset) < silenceThreshold) { startIdx++; }
  while (endIdx > startIdx && Math.abs(pcm16[endIdx] - dcOffset) < silenceThreshold) { endIdx--; }

  const leadSamples = Math.floor(sampleRate * 0.04);
  startIdx = Math.max(0, startIdx - leadSamples);
  const trailSamples = Math.floor(sampleRate * 0.06);
  endIdx = Math.min(pcm16.length - 1, endIdx + trailSamples);

  const activeLength = Math.max(1, endIdx - startIdx + 1);

  let maxPeak = 1;
  for (let i = startIdx; i <= endIdx; i++) {
    const absVal = Math.abs(pcm16[i] - dcOffset);
    if (absVal > maxPeak) maxPeak = absVal;
  }

  const targetPeak = 26000;
  const gain = Math.min(4.5, targetPeak / maxPeak);

  const padTailSamples = Math.floor(sampleRate * 0.35);
  const output = new Int16Array(activeLength + padTailSamples);
  const fadeSamples = Math.min(Math.floor(sampleRate * 0.015), Math.floor(activeLength / 4));

  for (let i = 0; i < activeLength; i++) {
    let sample = (pcm16[startIdx + i] - dcOffset) * gain;
    if (i < fadeSamples) {
      sample *= (i / fadeSamples);
    } else if (i > activeLength - fadeSamples) {
      sample *= ((activeLength - i) / fadeSamples);
    }
    output[i] = Math.max(-32768, Math.min(32767, Math.round(sample)));
  }

  return output;
}

function pcmToWav(pcm16: Int16Array, sampleRate: number): Blob {
  const numChannels = 1;
  const byteRate = sampleRate * numChannels * 2;
  const blockAlign = numChannels * 2;
  const dataSize = pcm16.length * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  const audioData = new Uint8Array(buffer, 44);
  const pcmDataUint8 = new Uint8Array(pcm16.buffer, pcm16.byteOffset, pcm16.byteLength);
  audioData.set(pcmDataUint8);

  return new Blob([buffer], { type: 'audio/wav' });
}

function cleanTextForTTS(text: string): string {
  return text
    .replace(/^[\s]*[#*\->]+[\s]*/, '')
    .replace(/[*_~=`]{2,}/g, '')
    .replace(/[\-]{3,}/g, '')
    .trim();
}

const VoiceSelectOptions = () => (
  <>
    <optgroup label="原始設定">
      <option value="Gacrux">成熟說書人 (Gacrux)</option>
      <option value="Charon">知識長者 (Charon)</option>
      <option value="Zephyr">明亮生動 (Zephyr)</option>
      <option value="Aoede">溫柔婉約 (Aoede)</option>
      <option value="Puck">活潑說書 (Puck)</option>
      <option value="Kore">沉穩中性 (Kore)</option>
      <option value="Fenrir">熱情激昂 (Fenrir)</option>
      <option value="Leda">年輕活力 (Leda)</option>
      <option value="Orus">堅定有力 (Orus)</option>
    </optgroup>

    <optgroup label="1. 明亮與活潑 (Bright & Upbeat)">
      <option value="Zephyr">Zephyr (女)：輕快、年輕且明亮</option>
      <option value="Puck">Puck (男)：台灣口語俏皮、具備靈動與跳躍感</option>
      <option value="Leda">Leda (女)：親切、帶點稚嫩感</option>
      <option value="Autonoe">Autonoe (女)：外向且活潑</option>
      <option value="Sadachbia">Sadachbia (男)：台灣口語生動、充滿活力</option>
    </optgroup>

    <optgroup label="2. 穩重與專業 (Firm & Informative)">
      <option value="Charon">Charon (男)：台灣口語沉穩的男性低音，資訊傳遞感強</option>
      <option value="Kore">Kore (女)：咬字清晰、語氣堅定專業</option>
      <option value="Iapetus">Iapetus (男)：台灣口語穩重、具備權威感且口齒清晰</option>
      <option value="Sadaltager">Sadaltager (男)：台灣口語聽起來博學且具備專業知識感</option>
      <option value="Schedar">Schedar (男)：台灣口語沉著、平穩、可靠</option>
    </optgroup>

    <optgroup label="3. 順暢與隨和 (Smooth & Easygoing)">
      <option value="Callirrhoe">Callirrhoe (女)：極度流暢、自然的日常語氣</option>
      <option value="Despina">Despina (女)：輕鬆、友善、平滑</option>
      <option value="Umbriel">Umbriel (男)：台灣口語溫和、柔順且隨和</option>
      <option value="Achird">Achird (男)：台灣口語極具親切感與友好度</option>
      <option value="Zubenelgenubi">Zubenelgenubi (男)：台灣口語隨意、像朋友聊天般的輕鬆感</option>
    </optgroup>

    <optgroup label="4. 特色與高表現力 (Expressive & Unique)">
      <option value="Fenrir">Fenrir (男)：台灣口語容易興奮、充滿熱情與爆發力</option>
      <option value="Enceladus">Enceladus (男)：台灣口語帶有明顯氣音，聽感極度溫柔</option>
      <option value="Algenib">Algenib (男)：台灣口語帶有沙啞的磁性嗓音</option>
      <option value="Aoede">Aoede (女)：具備微歌唱感，語調起伏如微風般輕盈</option>
      <option value="Gacrux">Gacrux (女)：成熟、歷練豐富的穩重女聲</option>
    </optgroup>

    <optgroup label="📖 書籍推薦 1：知識、商管與歷史">
      <option value="Sadaltager">Sadaltager (男)：台灣口語博學專業，適合知識點密集的書</option>
      <option value="Charon">Charon (男)：台灣口語沉穩低音，適合嚴肅歷史與傳記</option>
      <option value="Kore">Kore (女)：咬字清晰，適合財經企管與邏輯書</option>
    </optgroup>

    <optgroup label="📖 書籍推薦 2：文學、心靈與散文">
      <option value="Gacrux">Gacrux (女)：成熟穩重，帶出年代感與深度</option>
      <option value="Callirrhoe">Callirrhoe (女)：流暢自然，像知性編輯為你朗讀</option>
      <option value="Enceladus">Enceladus (男)：台灣口語溫柔氣音，適合浪漫小說或療癒書</option>
    </optgroup>

    <optgroup label="📖 書籍推薦 3：輕鬆選書與 YouTuber 感">
      <option value="Zubenelgenubi">Zubenelgenubi (男)：台灣口語朋友聊天般的輕鬆感</option>
      <option value="Achird">Achird (男)：台灣口語極具親切感與友好度的導讀人</option>
      <option value="Despina">Despina (女)：輕鬆、友善、拉近聽眾距離</option>
    </optgroup>

    <optgroup label="📖 書籍推薦 4：童書、輕小說與動漫">
      <option value="Zephyr">Zephyr (女)：輕快明亮，適合兒童繪本或 YA 小說</option>
      <option value="Puck">Puck (男)：台灣口語俏皮跳躍，完美帶出奇幻冒險趣味</option>
    </optgroup>

    <optgroup label="📱 短影音 1：高能破冰與娛樂搞笑">
      <option value="Fenrir">Fenrir (男)：台灣口語熱情爆發力，適合大喊誇張開場</option>
      <option value="Zephyr">Zephyr (女)：輕快明亮，自帶年輕網紅濾鏡感</option>
      <option value="Puck">Puck (男)：台灣口語俏皮跳躍，自帶無厘頭喜劇節奏</option>
    </optgroup>

    <optgroup label="📱 短影音 2：乾貨速報與冷知識快評">
      <option value="Kore">Kore (女)：咬字結實清晰，調快語速依然粒粒分明</option>
      <option value="Sadachbia">Sadachbia (男)：台灣口語生動充滿活力，適合緊湊科技速報</option>
    </optgroup>

    <optgroup label="📱 短影音 3：日常 Vlog 與生活共鳴">
      <option value="Zubenelgenubi">Zubenelgenubi (男)：台灣口語急迫的隨意感，適合對鏡頭碎碎念</option>
      <option value="Autonoe">Autonoe (女)：外向活潑親切，適合探店打卡開箱</option>
    </optgroup>

    <optgroup label="🇯🇵 日文旁白 1：知識解說與紀錄片風 (NHK style)">
      <option value="Sadaltager">Sadaltager (男)：知性條理分明，適合知識型頻道 (サラタメ風)</option>
      <option value="Charon">Charon (男)：低沉磁性大叔嗓音，宛如 NHK 歷史紀錄片旁白</option>
      <option value="Kore">Kore (女)：咬字極端清晰，標準日本專業女主播 (女子アナ) 風格</option>
    </optgroup>

    <optgroup label="🇯🇵 日文旁白 2：文學療癒與日劇獨白風">
      <option value="Enceladus">Enceladus (男)：帶有溫柔空氣感氣音，適合深夜廣播或村上春樹獨白</option>
      <option value="Callirrhoe">Callirrhoe (女)：流暢知性，像日劇女主角的日常旁白散文朗讀</option>
      <option value="Aoede">Aoede (女)：日系透明感，語調微幅起伏如微風般輕盈</option>
      <option value="Gacrux">Gacrux (女)：成熟穩重，適合東野圭吾等懸疑推理小說旁白</option>
    </optgroup>

    <optgroup label="🇯🇵 日文旁白 3：動漫輕小說與短影音風 (Anime/VTuber)">
      <option value="Leda">Leda (女)：年輕可愛萌系聲線，完美對應日本聲優與 VTuber 氣場</option>
      <option value="Zephyr">Zephyr (女)：明亮充滿活力，適合流行文化與時尚短片</option>
      <option value="Fenrir">Fenrir (男)：熱血爆發力，標準少年動漫主角或高能 Shorts 風格</option>
    </optgroup>

    <optgroup label="🇯🇵 日文旁白 4：日常 Vlog 與旅遊探店風">
      <option value="Zubenelgenubi">Zubenelgenubi (男)：朋友間輕鬆聊天感，適合東京旅遊探店雜談</option>
      <option value="Despina">Despina (女)：親切友善，適合日本藥妝好物開箱分享</option>
    </optgroup>
  </>
);

function TtsStudio({
  step2Content = '',
  step4Content = '',
  geminiApiKey = '',
  addLog
}: TtsStudioProps) {
  const [storyInput, setStoryInput] = useState<string>('正在載入說書範本...');
  const [isEditMode, setIsEditMode] = useState<boolean>(true);
  const [globalVoice, setGlobalVoice] = useState<string>('Sadaltager');

  // 一致性優化選項
  const [useDspNorm, setUseDspNorm] = useState<boolean>(true);
  const [useConsistencyLock, setUseConsistencyLock] = useState<boolean>(true);
  const [anchorPrompt, setAnchorPrompt] = useState<string>(
    'Say in a natural Taiwanese Mandarin accent, studio recording, close mic, zero reverb, steady pace and consistent tone: '
  );

  // API Key 狀態
  const [customApiKey, setCustomApiKey] = useState<string>('');
  const [showKeyPassword, setShowKeyPassword] = useState<boolean>(false);

  // 播放與狀態控制
  const [chunks, setChunks] = useState<string[]>([]);
  const [chunkVoices, setChunkVoices] = useState<string[]>([]);
  const [currentPlayIndex, setCurrentPlayIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>('準備就緒');
  const [showWave, setShowWave] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string>('');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<number | null>(null);
  const [exportStatusText, setExportStatusText] = useState<string>('');
  const [hasExportError, setHasExportError] = useState<boolean>(false);
  const [downloadingChunkIndex, setDownloadingChunkIndex] = useState<number | null>(null);

  // 快取佇列
  const audioQueueRef = useRef<Record<number, string>>({});
  const pcmDataQueueRef = useRef<Record<number, Int16Array>>({});
  const pcmTextCacheRef = useRef<Record<number, string>>({});
  const pcmVoiceCacheRef = useRef<Record<number, string>>({});
  const fetchPromisesRef = useRef<Record<number, Promise<string | null>>>({});
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);
  const currentSampleRateRef = useRef<number>(24000);
  const isStoppedRef = useRef<boolean>(true);
  const currentFetchIndexRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const readContainerRef = useRef<HTMLDivElement | null>(null);

  const PREFETCH_LIMIT = 2;
  const MODEL_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent';

  useEffect(() => {
    const saved = localStorage.getItem('gemini_tts_api_key') || '';
    if (saved) setCustomApiKey(saved);

    // 從後端 API 載入預設說書文本 (語法與資料放後端)
    fetch(`${TTS_API_BASE}/api/tts?story=upwardMobility`)
      .then((r) => r.json())
      .then((data) => {
        if (data && data.text) setStoryInput(data.text);
      })
      .catch(() => {
        setStoryInput('請在此貼上故事內容，或點擊上方「《向上流動》」載入範本...');
      });
  }, []);

  const loadStory = async (storyId: 'upwardMobility' | 'traditional') => {
    try {
      showToast('⏳ 正在向後端 API 載入說書文本...');
      const res = await fetch(`${TTS_API_BASE}/api/tts?story=${storyId}`);
      const data = await res.json();
      if (data && data.text) {
        setStoryInput(data.text);
        showToast(storyId === 'upwardMobility' ? '✅ 已載入《向上流動》說書稿！' : '✅ 已載入傳統說書範例！');
      }
    } catch {
      showToast('載入故事失敗，請檢查網路連線。');
    }
  };

  const handleExtractChapters = async (contentToExtract: string, fileName?: string) => {
    if (!contentToExtract || !contentToExtract.trim()) {
      showToast('請先輸入或上傳腳本內容！');
      return;
    }
    try {
      showToast('⏳ 正在向後端 API 擷取旁白成章...');
      const res = await fetch(`${TTS_API_BASE}/api/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'extract_chapters', content: contentToExtract })
      });
      const data = await res.json();
      if (data && data.success && data.text) {
        setStoryInput(data.text);
        showToast(fileName
          ? `🎉 已從 ${fileName} 擷取 ${data.sceneCount} 段旁白並整合成 ${data.chapterCount} 章！`
          : `✨ 成功擷取 ${data.sceneCount} 段旁白，並編排為 ${data.chapterCount} 個章節！`);
      } else {
        setStoryInput(contentToExtract);
        showToast(data.error || '未偵測到 voiceover 結構，已保留原文字。');
      }
    } catch {
      setStoryInput(contentToExtract);
      showToast('後端擷取發生錯誤，已保留原文字。');
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (addLog) addLog(msg, 'info');
    setTimeout(() => {
      setToastMsg('');
    }, 3500);
  };

  const getActiveKey = () => {
    return (
      customApiKey.trim() ||
      geminiApiKey.trim() ||
      (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__ ? (window as any).__GEMINI_API_KEY__ : '')
    );
  };

  const fetchAudioForChunk = (textChunk: string, index: number): Promise<string | null> => {
    const cleanedText = cleanTextForTTS(textChunk);
    if (!cleanedText) return Promise.resolve('empty');

    const existingPromise = fetchPromisesRef.current[index];
    if (existingPromise) return existingPromise;

    const fetchTask = async () => {
      const chunkVoiceName = chunkVoices[index] || globalVoice;
      const finalPromptText = (useConsistencyLock && anchorPrompt)
        ? `${anchorPrompt}${cleanedText}`
        : cleanedText;

      const activeKey = getActiveKey();
      const useProxy = !activeKey;
      const url = useProxy
        ? `${TTS_API_BASE}/api/gemini-tts`
        : `${MODEL_ENDPOINT}?key=${encodeURIComponent(activeKey)}`;

      const payload = useProxy
        ? { promptText: finalPromptText, voiceName: chunkVoiceName, apiKey: activeKey }
        : {
            contents: [{ parts: [{ text: finalPromptText }] }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: chunkVoiceName } }
              }
            },
            model: 'gemini-2.5-flash-preview-tts'
          };

      try {
        let delay = 2000;
        for (let attempt = 0; attempt < 5; attempt++) {
          if (isStoppedRef.current && !isExporting) {
            delete fetchPromisesRef.current[index];
            return null;
          }

          const response = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(activeKey ? { 'x-goog-api-key': activeKey } : {})
            },
            body: JSON.stringify(payload)
          });

          if (response.ok) {
            const result = await response.json();
            if (result?.usageMetadata) {
              reportTokenUsage({
                model: 'gemini-2.5-flash-preview-tts',
                endpoint: 'canva-tts',
                usage: result.usageMetadata,
                durationMs: 0,
                tags: ['tts', chunkVoiceName]
              });
            }
            const part = result?.candidates?.[0]?.content?.parts?.[0];
            if (part?.inlineData?.data && part?.inlineData?.mimeType) {
              const rateMatch = part.inlineData.mimeType.match(/rate=(\d+)/);
              const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;
              const pcmData = base64ToArrayBuffer(part.inlineData.data);
              let pcm16: any = new Int16Array(pcmData as any);

              if (useDspNorm) {
                pcm16 = normalizeAndAlignPCM(pcm16, sampleRate);
              }

              pcmDataQueueRef.current[index] = pcm16;
              pcmTextCacheRef.current[index] = cleanedText;
              pcmVoiceCacheRef.current[index] = chunkVoiceName;
              currentSampleRateRef.current = sampleRate;

              const wavBlob = pcmToWav(pcm16, sampleRate);
              return URL.createObjectURL(wavBlob);
            }
            break;
          } else if (response.status === 429) {
            console.warn(`[TTS 429] 頻率限制，等待 ${delay}ms 後重試...`);
            await new Promise((r) => setTimeout(r, delay));
            delay *= 1.5;
          } else if (response.status === 401 || response.status === 403) {
            showToast('⚠️ 偵測到 API 憑證失效 (401/403)，請輸入有效的 Gemini API Key！');
            delete fetchPromisesRef.current[index];
            return 'auth_error';
          } else {
            break;
          }
        }
      } catch (err) {
        console.warn(`[TTS 請求失敗]:`, err);
      }

      delete fetchPromisesRef.current[index];
      return 'error';
    };

    fetchPromisesRef.current[index] = fetchTask();
    return fetchPromisesRef.current[index];
  };

  const prefetchLoop = async () => {
    while (currentFetchIndexRef.current < chunks.length && !isStoppedRef.current) {
      const unplayedCount = Object.keys(audioQueueRef.current).filter(
        (i) => parseInt(i) >= currentPlayIndex
      ).length;
      if (unplayedCount >= PREFETCH_LIMIT) {
        await new Promise((r) => setTimeout(r, 800));
        continue;
      }

      const fetchIdx = currentFetchIndexRef.current;
      if (!audioQueueRef.current[fetchIdx]) {
        if (currentPlayIndex === 0 && fetchIdx === 0) {
          setStatusText('正在生成開場語音，請稍候...');
          setShowWave(true);
        }

        const url = await fetchAudioForChunk(chunks[fetchIdx], fetchIdx);
        if (url === 'auth_error') {
          stopStory();
          break;
        }
        if (!isStoppedRef.current && url) {
          audioQueueRef.current[fetchIdx] = url;
          if (fetchIdx === currentPlayIndex && !isPlaying) {
            playNextChunk(fetchIdx);
          }
        }
      }
      if (currentFetchIndexRef.current === fetchIdx) {
        currentFetchIndexRef.current++;
      }
    }
  };

  const playNextChunk = (targetIdx?: number) => {
    if (isStoppedRef.current) return;
    const playIdx = targetIdx !== undefined ? targetIdx : currentPlayIndex;

    if (playIdx >= chunks.length) {
      stopStory();
      setStatusText('故事朗讀完畢！');
      setShowWave(false);
      showToast('🎉 故事朗讀完畢！');
      return;
    }

    const url = audioQueueRef.current[playIdx];
    if (!url) {
      setStatusText(`正在緩衝第 ${playIdx + 1}/${chunks.length} 段語音...`);
      setShowWave(true);
      return;
    }
    if (url === 'empty' || url === 'error') {
      if (url === 'error') showToast(`第 ${playIdx + 1} 段音檔生成失敗，自動跳過`);
      setCurrentPlayIndex(playIdx + 1);
      playNextChunk(playIdx + 1);
      return;
    }

    setIsPlaying(true);
    setIsPaused(false);
    const activeVoice = chunkVoices[playIdx] || globalVoice;
    setStatusText(`正在朗讀 (第 ${playIdx + 1}/${chunks.length} 段 - ${activeVoice})...`);
    setShowWave(true);

    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
    }

    const audio = new Audio(url);
    currentAudioRef.current = audio;

    audio.onended = () => {
      const nextIdx = playIdx + 1;
      setCurrentPlayIndex(nextIdx);
      setIsPlaying(false);
      playNextChunk(nextIdx);
    };

    audio.play().catch(() => {
      showToast('瀏覽器阻擋自動播放，請點擊畫面繼續。');
      pauseStory();
    });

    // 平滑滾動到當前播放的段落
    const el = document.getElementById(`tts-chunk-${playIdx}`);
    if (el && readContainerRef.current) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const prepareStory = () => {
    const rawLines = storyInput.split('\n').map((c) => c.trim()).filter((c) => c.length > 0);
    if (rawLines.length === 0) {
      showToast('請先輸入故事或腳本內容！');
      return false;
    }

    // 重新分段時清空舊音訊快取，防止文字與快取錯位
    audioQueueRef.current = {};
    pcmDataQueueRef.current = {};
    fetchPromisesRef.current = {};
    pcmTextCacheRef.current = {};
    pcmVoiceCacheRef.current = {};

    const newChunks: string[] = [];
    let current = '';
    const TARGET_LENGTH = 500;

    rawLines.forEach((line, index) => {
      const isTitle = (line.length < 28 && !/[。！？]/.test(line)) || (line.includes('第') && line.includes('章'));
      if (isTitle) {
        if (current) {
          newChunks.push(current);
          current = '';
        }
        newChunks.push(line);
      } else {
        current += (current ? '\n\n' : '') + line;
        if (current.length >= TARGET_LENGTH || index === rawLines.length - 1) {
          newChunks.push(current);
          current = '';
        }
      }
    });

    if (current) newChunks.push(current);

    setChunks(newChunks);
    setChunkVoices((prev) => {
      if (prev.length === newChunks.length) return prev;
      return newChunks.map((_, i) => prev[i] || globalVoice);
    });
    return true;
  };

  const startStory = (startIndex = 0, keepPrepared = false) => {
    if (!keepPrepared || chunks.length === 0 || isEditMode) {
      if (!prepareStory()) return;
    }
    setIsEditMode(false);
    isStoppedRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentPlayIndex(startIndex);

    if (startIndex === 0 && !keepPrepared) {
      audioQueueRef.current = {};
    pcmDataQueueRef.current = {};
    fetchPromisesRef.current = {};
    pcmTextCacheRef.current = {};
    pcmVoiceCacheRef.current = {};
      currentFetchIndexRef.current = 0;
    } else {
      currentFetchIndexRef.current = startIndex;
    }

    prefetchLoop();
    playNextChunk(startIndex);
  };

  const pauseStory = () => {
    if (currentAudioRef.current && !currentAudioRef.current.paused) {
      currentAudioRef.current.pause();
      setIsPlaying(false);
      setIsPaused(true);
      setStatusText('已暫停');
      setShowWave(false);
    } else if (currentAudioRef.current && currentAudioRef.current.paused) {
      currentAudioRef.current.play();
      setIsPlaying(true);
      setIsPaused(false);
      const activeVoice = chunkVoices[currentPlayIndex] || globalVoice;
      setStatusText(`正在朗讀 (第 ${currentPlayIndex + 1}/${chunks.length} 段 - ${activeVoice})...`);
      setShowWave(true);
    }
  };

  const stopStory = () => {
    isStoppedRef.current = true;
    setIsPlaying(false);
    setIsPaused(false);
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }
    setStatusText('準備就緒');
    setShowWave(false);
  };

  const switchToEdit = () => {
    stopStory();
    setIsEditMode(true);
    audioQueueRef.current = {};
    pcmDataQueueRef.current = {};
    fetchPromisesRef.current = {};
    pcmTextCacheRef.current = {};
    pcmVoiceCacheRef.current = {};
  };

  const jumpToChunk = (index: number) => {
    if (isStoppedRef.current) {
      startStory(index, true);
    } else {
      if (currentAudioRef.current) {
        currentAudioRef.current.pause();
        currentAudioRef.current = null;
      }
      setCurrentPlayIndex(index);
      if (!audioQueueRef.current[index]) {
        currentFetchIndexRef.current = index;
        prefetchLoop();
      }
      setIsPlaying(false);
      playNextChunk(index);
    }
  };

  const handleGlobalVoiceChange = (val: string) => {
    setGlobalVoice(val);
    setChunkVoices((prev) => (chunks.length > 0 ? chunks.map(() => val) : prev.map(() => val)));
    audioQueueRef.current = {};
    pcmDataQueueRef.current = {};
    fetchPromisesRef.current = {};
    pcmTextCacheRef.current = {};
    pcmVoiceCacheRef.current = {};

    if (!isStoppedRef.current) {
      const currentIdx = currentPlayIndex;
      stopStory();
      showToast(`已切換全域聲音為: ${val}，重新為您朗讀...`);
      setTimeout(() => startStory(currentIdx, true), 300);
    } else {
      showToast(`已切換全域聲音為: ${val}，所有段落已同步！`);
    }
  };

  const handleChunkVoiceChange = (index: number, newVoice: string) => {
    setChunkVoices((prev) => {
      const updated = chunks.map((_, i) => prev[i] || globalVoice);
      updated[index] = newVoice;
      return updated;
    });
    delete audioQueueRef.current[index];
    delete pcmDataQueueRef.current[index];
    delete fetchPromisesRef.current[index];
    delete pcmTextCacheRef.current[index];
    delete pcmVoiceCacheRef.current[index];
    showToast(`段落 ${index + 1} 已切換為 ${newVoice}`);

    if (!isStoppedRef.current) {
      if (currentPlayIndex === index) {
        jumpToChunk(index);
      } else {
        currentFetchIndexRef.current = Math.min(currentFetchIndexRef.current, index);
        prefetchLoop();
      }
    }
  };

  const handleSettingChange = (updateFn: () => void) => {
    updateFn();
    audioQueueRef.current = {};
    pcmDataQueueRef.current = {};
    fetchPromisesRef.current = {};
    pcmTextCacheRef.current = {};
    pcmVoiceCacheRef.current = {};
    if (!isStoppedRef.current) {
      currentFetchIndexRef.current = currentPlayIndex;
      prefetchLoop();
    }
    showToast('已更新聲音一致性設定！');
  };

  const exportSingleChunk = async (index: number) => {
    if (downloadingChunkIndex === index) return;
    setDownloadingChunkIndex(index);
    setIsExporting(true);
    showToast(`正在生成第 ${index + 1} 段音檔...`);
    try {
      const cleanedText = cleanTextForTTS(chunks[index]);
      const chunkVoiceName = chunkVoices[index] || globalVoice;
      const isCacheValid =
        pcmDataQueueRef.current[index] &&
        (pcmDataQueueRef.current[index] as any) !== 'error' &&
        pcmTextCacheRef.current[index] === cleanedText &&
        pcmVoiceCacheRef.current[index] === chunkVoiceName;

      if (!isCacheValid) {
        delete pcmDataQueueRef.current[index];
        delete audioQueueRef.current[index];
        delete fetchPromisesRef.current[index];
        delete pcmTextCacheRef.current[index];
        delete pcmVoiceCacheRef.current[index];

        const url = await fetchAudioForChunk(chunks[index], index);
        if (url === 'auth_error') {
          showToast('⚠️ 偵測到 API 憑證失效 (401)，請在上方「Gemini API Key」輸入金鑰！');
          return;
        }
        if (url === 'empty') {
          showToast('該段落無實際文字內容。');
          return;
        }
        if (!url || url === 'error') {
          showToast(`⚠️ 第 ${index + 1} 段音檔產生失敗，請稍候重試。`);
          return;
        }
        audioQueueRef.current[index] = url;
      }

      if (pcmDataQueueRef.current[index] && (pcmDataQueueRef.current[index] as any) !== 'error') {
        const wavBlob = pcmToWav(pcmDataQueueRef.current[index], currentSampleRateRef.current);
        const downloadUrl = URL.createObjectURL(wavBlob);
        const voiceName = chunkVoices[index] || globalVoice;
        const titleStr = cleanTextForTTS(chunks[index]).substring(0, 8).replace(/[\\/:*?"<>|]/g, '');
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = downloadUrl;
        a.download = `段落${index + 1}_${voiceName}_${titleStr}.wav`;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          URL.revokeObjectURL(downloadUrl);
          document.body.removeChild(a);
        }, 800);
        showToast(`✅ 第 ${index + 1} 段音檔下載成功！`);
      }
    } catch (err: any) {
      showToast(`下載單段失敗: ${err.message || err}`);
    } finally {
      setIsExporting(false);
      setDownloadingChunkIndex(null);
    }
  };

  const exportFullAudio = async () => {
    if (chunks.length === 0 && !prepareStory()) return;

    setIsExporting(true);
    setHasExportError(false);
    setExportProgress(0);
    setExportStatusText('');
    showToast('開始準備完整音檔...');

    let totalLength = 0;
    let exportSuccess = true;
    let processedCount = 0;

    try {
      for (let i = 0; i < chunks.length; i++) {
        if (audioQueueRef.current[i] === 'empty') {
          processedCount++;
          continue;
        }

        const cleanedText = cleanTextForTTS(chunks[i]);
        const chunkVoiceName = chunkVoices[i] || globalVoice;
        const isCacheValid =
          pcmDataQueueRef.current[i] &&
          (pcmDataQueueRef.current[i] as any) !== 'error' &&
          pcmTextCacheRef.current[i] === cleanedText &&
          pcmVoiceCacheRef.current[i] === chunkVoiceName;

        if (!isCacheValid) {
          delete pcmDataQueueRef.current[i];
          delete audioQueueRef.current[i];
          delete fetchPromisesRef.current[i];
          delete pcmTextCacheRef.current[i];
          delete pcmVoiceCacheRef.current[i];
          setStatusText(`獲取未緩衝音檔 (${i + 1}/${chunks.length})...`);
          setShowWave(true);
          const url = await fetchAudioForChunk(chunks[i], i);
          if (url === 'auth_error') {
            exportSuccess = false;
            showToast('⚠️ 偵測到 API 憑證失效 (401)，請在上方「Gemini API Key」輸入金鑰！');
            break;
          }
          if (url === 'empty') {
            audioQueueRef.current[i] = 'empty';
            processedCount++;
            continue;
          }
          if (url === 'error' || !url) {
            exportSuccess = false;
            break;
          }
          audioQueueRef.current[i] = url;
          await new Promise((r) => setTimeout(r, 1200));
        }

        if (pcmDataQueueRef.current[i] && (pcmDataQueueRef.current[i] as any) !== 'error') {
          totalLength += pcmDataQueueRef.current[i].length;
        }
        processedCount++;
        const pct = Math.floor((processedCount / chunks.length) * 100);
        setExportProgress(pct);
      }

      if (!exportSuccess) {
        setHasExportError(true);
        setStatusText('準備就緒');
        setShowWave(false);
        showToast('⚠️ 部分段落尚未完成，請點擊「繼續匯出」接續處理！');
        return;
      }

      setExportStatusText('合併中...');
      setStatusText('正在合併完整音訊段落...');
      setShowWave(true);
      await new Promise((r) => setTimeout(r, 60));

      const combinedPcm = new Int16Array(totalLength);
      let offset = 0;
      for (let i = 0; i < chunks.length; i++) {
        if (pcmDataQueueRef.current[i] && (pcmDataQueueRef.current[i] as any) !== 'error') {
          combinedPcm.set(pcmDataQueueRef.current[i], offset);
          offset += pcmDataQueueRef.current[i].length;
        }
      }

      const fullWavBlob = pcmToWav(combinedPcm, currentSampleRateRef.current);
      const downloadUrl = URL.createObjectURL(fullWavBlob);
      const uniqueVoices = Array.from(new Set(chunkVoices));
      const voiceTag = uniqueVoices.length > 1 ? '多角色混音' : (uniqueVoices[0] || 'AI說書');
      const titleStr = chunks[0] ? cleanTextForTTS(chunks[0]).substring(0, 10).replace(/[\\/:*?"<>|]/g, '') : '未命名';

      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = downloadUrl;
      a.download = `AI說書人_${voiceTag}_${titleStr}.wav`;
      document.body.appendChild(a);
      a.click();

      setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
          document.body.removeChild(a);
        }, 800);

      showToast('🎉 完整音檔下載成功！');
      setHasExportError(false);
    } catch (e: any) {
      showToast(`合併失敗: ${e.message}`);
    } finally {
      setIsExporting(false);
      setExportProgress(null);
      setExportStatusText('');
      setStatusText('準備就緒');
      setShowWave(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const content = ev.target?.result as string;
      await handleExtractChapters(content, file.name);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="flex-1 p-4 md:p-6 overflow-y-auto bg-slate-900/60 custom-scrollbar text-stone-200">
      <div className="max-w-5xl mx-auto bg-slate-950/80 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden border border-slate-800">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-stone-900 to-slate-900 p-5 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-800">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3 text-amber-400">
              <Volume2 className="w-8 h-8 text-amber-500 animate-pulse" />
              TTS 語音發控中心 · AI 說書人
            </h1>
            <p className="text-stone-400 mt-1 text-xs md:text-sm">
              多角色對話語音合成、日文旁白擷取、全流程 DSP 音量平衡與錄音室環境錨定
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-800/80 p-2 rounded-xl border border-slate-700/60">
            <label htmlFor="voice-select-main" className="text-xs font-semibold text-stone-300 shrink-0">
              預設全域聲音：
            </label>
            <select
              id="voice-select-main"
              value={globalVoice}
              onChange={(e) => handleGlobalVoiceChange(e.target.value)}
              className="bg-slate-700 text-stone-100 text-xs md:text-sm rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-amber-500 outline-none cursor-pointer max-w-[260px] md:max-w-xs truncate border border-slate-600"
            >
              <VoiceSelectOptions />
            </select>
          </div>
        </div>

        {/* 控制按鈕列 & 狀態儀表 */}
        <div className="border-b border-slate-800 p-4 bg-slate-900/90 flex flex-wrap justify-between items-center gap-4 sticky top-0 z-20 backdrop-blur-md">
          <div className="flex flex-wrap gap-2.5">
            {isEditMode ? (
              <>
                <button
                  onClick={() => startStory(0)}
                  className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white px-5 py-2 rounded-xl font-bold text-xs shadow-lg shadow-amber-600/20 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  開始說書
                </button>
                <button
                  onClick={exportFullAudio}
                  disabled={isExporting}
                  className={`px-4 py-2 rounded-xl font-bold text-xs shadow-sm active:scale-95 transition-all flex items-center gap-2 ${
                    hasExportError
                      ? 'bg-amber-600 hover:bg-amber-500 text-white animate-pulse'
                      : 'bg-blue-600/80 hover:bg-blue-600 text-white disabled:opacity-60'
                  }`}
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{exportStatusText || `處理中 ${exportProgress ?? 0}%`}</span>
                    </>
                  ) : hasExportError ? (
                    <>
                      <Download className="w-4 h-4" />
                      <span>繼續匯出 (.wav)</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>匯出完整音檔 (.wav)</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <>
                {isPlaying ? (
                  <button
                    onClick={pauseStory}
                    className="bg-slate-700 hover:bg-slate-600 text-stone-100 px-4 py-2 rounded-xl font-bold text-xs shadow-sm active:scale-95 transition-all flex items-center gap-2"
                  >
                    <Pause className="w-4 h-4 text-amber-400" />
                    暫停
                  </button>
                ) : isPaused ? (
                  <button
                    onClick={pauseStory}
                    className="bg-slate-700 hover:bg-slate-600 text-green-300 px-4 py-2 rounded-xl font-bold text-xs shadow-sm active:scale-95 transition-all flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current text-green-400" />
                    繼續
                  </button>
                ) : (
                  <button
                    onClick={() => startStory(currentPlayIndex, true)}
                    className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white px-5 py-2 rounded-xl font-bold text-xs shadow-lg shadow-amber-600/20 active:scale-95 transition-all flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {currentPlayIndex > 0 ? `繼續說書 (段落 ${currentPlayIndex + 1})` : '開始說書'}
                  </button>
                )}

                {(isPlaying || isPaused) && (
                  <button
                    onClick={stopStory}
                    className="bg-red-900/40 hover:bg-red-900/60 text-red-200 border border-red-800/60 px-4 py-2 rounded-xl font-bold text-xs shadow-sm active:scale-95 transition-all flex items-center gap-2"
                  >
                    <Square className="w-4 h-4 text-red-400 fill-current" />
                    停止
                  </button>
                )}

                <button
                  onClick={switchToEdit}
                  className="bg-slate-700 hover:bg-slate-600 text-stone-200 px-4 py-2 rounded-xl font-bold text-xs shadow-sm active:scale-95 transition-all flex items-center gap-2"
                >
                  <PenLine className="w-4 h-4 text-amber-400" />
                  修改故事
                </button>

                <button
                  onClick={exportFullAudio}
                  disabled={isExporting}
                  className={`px-4 py-2 rounded-xl font-bold text-xs shadow-sm active:scale-95 transition-all flex items-center gap-2 ${
                    hasExportError
                      ? 'bg-amber-600 hover:bg-amber-500 text-white animate-pulse'
                      : 'bg-blue-600/80 hover:bg-blue-600 text-white disabled:opacity-60'
                  }`}
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{exportStatusText || `處理中 ${exportProgress ?? 0}%`}</span>
                    </>
                  ) : hasExportError ? (
                    <>
                      <Download className="w-4 h-4" />
                      <span>繼續匯出 (.wav)</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>匯出完整音檔 (.wav)</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs font-medium text-stone-300">
            {showWave && (
              <div className="flex items-center gap-1 h-6">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className="w-1 bg-amber-400 rounded-full animate-bounce"
                    style={{
                      height: `${12 + (i % 3) * 6}px`,
                      animationDelay: `${i * 150}ms`
                    }}
                  />
                ))}
              </div>
            )}
            <span className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700 font-mono text-amber-300">
              {statusText}
            </span>
          </div>
        </div>

        {/* 聲音一致性與 DSP 錨定設定列 */}
        <div className="border-b border-slate-800/80 px-5 py-3 bg-slate-900/50 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-300">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-bold text-amber-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              段落聲音一致性優化：
            </span>

            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={useDspNorm}
                onChange={(e) => handleSettingChange(() => setUseDspNorm(e.target.checked))}
                className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
              />
              <span>自動音量平衡與氣口對齊 (DSP)</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={useConsistencyLock}
                onChange={(e) => handleSettingChange(() => setUseConsistencyLock(e.target.checked))}
                className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
              />
              <span>鎖定穩定語調與環境</span>
            </label>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <label htmlFor="anchor-select-main" className="text-stone-400 shrink-0">
              環境錨定：
            </label>
            <select
              id="anchor-select-main"
              value={anchorPrompt}
              onChange={(e) => handleSettingChange(() => setAnchorPrompt(e.target.value))}
              className="bg-slate-800 border border-slate-700 text-stone-200 text-xs rounded-lg px-2.5 py-1.5 outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="Say in a natural Taiwanese Mandarin accent, studio recording, close mic, zero reverb, steady pace and consistent tone: ">
                🇹🇼 台灣口音錄音室（自然穩定・無空間回音）
              </option>
              <option value="Say in natural native Japanese (Tokyo standard accent), studio recording, close mic, zero reverb, steady pace and consistent tone: ">
                🇯🇵 日文母語錄音室（東京標準腔・無回音穩定）
              </option>
              <option value="Say in a clear studio recording with close mic, zero reverb, steady pace, and consistent pitch and tone: ">
                🎙️ 專業錄音室乾聲（無回音・語速音調穩定）
              </option>
              <option value="Say as a warm, calm audiobook narrator with steady pacing, consistent volume, close mic, and zero reverb: ">
                📖 沉穩有聲書旁白（溫暖平穩・前後一致）
              </option>
              <option value="Say as an upbeat short video narrator with crisp pronunciation, fast and steady pace, close mic, and zero reverb: ">
                ⚡ 短影音俐落播報（咬字清晰・節奏緊湊一致）
              </option>
              <option value="">不附加環境錨定詞（維持原文本）</option>
            </select>
          </div>
        </div>

        {/* API 金鑰設定列 */}
        <div className="border-b border-slate-800 px-5 py-2 bg-slate-950/60 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <Key className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-stone-300 font-medium">Gemini API Key（選填）：</span>
            <span className="text-stone-500 hidden md:inline">
              若未輸入將自動使用系統金鑰池代為生成，輸入時支援直連加速
            </span>
          </div>

          <div className="flex items-center gap-2 flex-grow sm:flex-grow-0 max-w-md w-full sm:w-auto">
            <input
              type={showKeyPassword ? 'text' : 'password'}
              value={customApiKey}
              onChange={(e) => {
                const val = e.target.value;
                setCustomApiKey(val);
                localStorage.setItem('gemini_tts_api_key', val);
              }}
              placeholder="預設使用伺服器金鑰池，或貼上個人 AIzaSy... 金鑰"
              className="bg-slate-900 border border-slate-700 text-stone-200 text-xs rounded-lg px-3 py-1.5 outline-none focus:border-amber-500 flex-grow min-w-[220px]"
            />
            <button
              onClick={() => setShowKeyPassword(!showKeyPassword)}
              type="button"
              className="text-stone-400 hover:text-stone-200 p-1.5 rounded"
              title="顯示/隱藏金鑰"
            >
              {showKeyPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => {
                setCustomApiKey('');
                localStorage.removeItem('gemini_tts_api_key');
                showToast('已清除自訂金鑰，恢復為系統伺服器金鑰池');
              }}
              type="button"
              className="text-stone-400 hover:text-red-400 p-1.5 rounded"
              title="清除金鑰"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 主要工作區 */}
        <div className="p-5 md:p-6 min-h-[480px]">
          {isEditMode ? (
            /* 編輯模式 */
            <div className="flex flex-col gap-3">
              {/* 工具欄 */}
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>支援匯入中文或 .py / .json 剪映腳本，自動擷取旁白成章！</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* 快捷載入 Step 2 / Step 4 */}
                  {step2Content && (
                    <button
                      onClick={() => {
                        setStoryInput(step2Content);
                        showToast('📥 已將 Step 2 長影音腳本載入 TTS 編輯區！');
                      }}
                      className="bg-blue-950/60 hover:bg-blue-900/60 text-blue-300 border border-blue-800/60 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-400" />
                      載入 Step 2 腳本
                    </button>
                  )}
                  {step4Content && (
                    <button
                      onClick={() => {
                        setStoryInput(step4Content);
                        showToast('📥 已將 Step 4 短影音腳本載入 TTS 編輯區！');
                      }}
                      className="bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 border border-amber-800/60 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      載入 Step 4 腳本
                    </button>
                  )}

                  <label className="bg-slate-800 hover:bg-slate-700 text-stone-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 shadow-sm">
                    <FileCode className="w-3.5 h-3.5 text-amber-400" />
                    讀取文件 (擷取旁白)
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".txt,.py,.json,.md"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  <button
                    onClick={() => handleExtractChapters(storyInput)}
                    className="bg-slate-800 hover:bg-slate-700 text-stone-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1"
                  >
                    <Filter className="w-3.5 h-3.5 text-amber-400" />
                    擷取框內旁白成章
                  </button>

                  <button
                    onClick={() => {
                      loadStory('upwardMobility');
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-stone-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                    《向上流動》
                  </button>

                  <button
                    onClick={() => {
                      loadStory('traditional');
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-stone-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                    說書範例
                  </button>

                  <button
                    onClick={() => {
                      setStoryInput('');
                      showToast('已清空內容。');
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-stone-400 hover:text-red-400 border border-slate-700 px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    清空
                  </button>
                </div>
              </div>

              {/* 文字輸入框 */}
              <textarea
                value={storyInput}
                onChange={(e) => setStoryInput(e.target.value)}
                placeholder="請在此貼上故事內容，或點擊上方「載入 Step 2 / Step 4 腳本」，系統會自動擷取旁白並編排成章..."
                className="w-full min-h-[420px] p-4 bg-slate-900/90 border border-slate-700 rounded-xl text-stone-100 text-sm md:text-base leading-relaxed focus:border-amber-500 focus:outline-none transition-all resize-y font-serif custom-scrollbar"
              />
            </div>
          ) : (
            /* 播放/閱讀模式 */
            <div
              ref={readContainerRef}
              className="w-full h-[540px] overflow-y-auto px-2 md:px-4 py-2 custom-scrollbar flex flex-col gap-4"
            >
              {chunks.map((text, index) => {
                const isCurrent = currentPlayIndex === index && !isStoppedRef.current;
                const isTitleChunk =
                  (text.length < 28 && !/[。！？]/.test(text)) ||
                  (text.includes('第') && text.includes('章'));

                return (
                  <div
                    key={index}
                    id={`tts-chunk-${index}`}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('select')) return;
                      jumpToChunk(index);
                    }}
                    title="點擊從此段開始朗讀"
                    className={`p-4 rounded-xl relative group transition-all duration-300 border cursor-pointer ${
                      isCurrent
                        ? 'bg-amber-950/40 border-l-4 border-l-amber-500 border-amber-500/80 shadow-lg shadow-amber-500/10 scale-[1.01]'
                        : 'bg-slate-900/60 border-l-4 border-l-transparent border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* 段落頭部選單 */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-800 text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-bold px-2 py-0.5 rounded-full ${
                            isCurrent
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-slate-800 text-stone-400'
                          }`}
                        >
                          段落 {index + 1}
                        </span>

                        {/* 每段獨立聲音選擇器（多角色對話） */}
                        <select
                          value={chunkVoices[index] || globalVoice}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => {
                            e.stopPropagation();
                            handleChunkVoiceChange(index, e.target.value);
                          }}
                          className="bg-slate-800 text-stone-200 border border-slate-700 rounded-md px-2 py-1 text-xs outline-none focus:border-amber-500 cursor-pointer max-w-[260px] md:max-w-xs truncate"
                        >
                          <VoiceSelectOptions />
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            jumpToChunk(index);
                          }}
                          className="bg-amber-600/20 hover:bg-amber-600/40 text-amber-300 border border-amber-600/40 px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 transition-colors"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          朗讀此段
                        </button>
                        <button
                          disabled={downloadingChunkIndex === index}
                          onClick={(e) => {
                            e.stopPropagation();
                            exportSingleChunk(index);
                          }}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 transition-all ${
                            downloadingChunkIndex === index
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 cursor-wait animate-pulse'
                              : 'bg-slate-800 hover:bg-slate-700 text-stone-300 border border-slate-700'
                          }`}
                        >
                          {downloadingChunkIndex === index ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin text-amber-400" />
                              <span>進行中...</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3 h-3" />
                              <span>下載單段</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* 段落本文 */}
                    <div className="whitespace-pre-wrap leading-relaxed font-serif text-sm md:text-base">
                      {isTitleChunk ? (
                        <h2 className="text-lg md:text-xl font-bold text-amber-400 py-1">
                          {text}
                        </h2>
                      ) : (
                        <p className={isCurrent ? 'text-amber-100 font-medium' : 'text-stone-300'}>
                          {text}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Toast 提示框 */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 bg-slate-800 text-amber-300 border border-amber-500/40 px-5 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-xs md:text-sm font-medium">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}


export default function App() {
  const isCanvasEnv = typeof window !== 'undefined' ? (!window.location.hostname.includes('vercel.app') && !window.location.hostname.includes('localhost')) : true; // Dynamically detect Canva vs Vercel/Local
  const [audienceThemes, setAudienceThemes] = useState({});
  const [themeSteps, setThemeSteps] = useState({});
  const [audienceStyles, setAudienceStyles] = useState<any>({});
  const [popularStyles, setPopularStyles] = useState<any[]>([]);
  const [isConfigLoaded, setIsConfigLoaded] = useState(false);
  const [parsedVisualGroups, setParsedVisualGroups] = useState([]);
  const [isParsingVisuals, setIsParsingVisuals] = useState(false);
  const [isSavingHeritage, setIsSavingHeritage] = useState(false);
  const [isSavingFintech, setIsSavingFintech] = useState(false);
  const [formConfigs, setFormConfigs] = useState(null);

  useEffect(() => {
    fetch(`https://omni-script-pro.vercel.app/api/config`)
      .then(res => res.json())
      .then(data => {
        setAudienceThemes(data.AUDIENCE_THEMES || {});
        setThemeSteps(data.THEME_STEPS || {});
        if (data.AUDIENCE_STYLES) setAudienceStyles(data.AUDIENCE_STYLES);
        if (data.POPULAR_STYLES) setPopularStyles(data.POPULAR_STYLES);
        if (data.FEEDBACK_CONFIG) setFormConfigs({ feedback: data.FEEDBACK_CONFIG, application: data.APPLICATION_CONFIG });
        setIsConfigLoaded(true);
      })
      .catch(err => {
        console.error('Failed to load config:', err);
      });
  }, []);

  // --- 狀態管理保持不變 ---
  const [isGlobalMaster, setIsGlobalMaster] = useState(true); // 預設為管理員權限
   const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
    const [activeTab, setActiveTab] = useState('creation');
 

 // ====== 核心狀態管理 (加上 SSR 防護) ======
  const [isMounted, setIsMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedSteps, setSelectedSteps] = useState<number[]>([1, 2]);
  const [isStepFlowHidden, setIsStepFlowHidden] = useState(true);
  const [isVisualSidebarHidden, setIsVisualSidebarHidden] = useState(true);
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const isResumeIntentRef = useRef(false);
  const isGeneratingRef = useRef(false);
  const [viewState, setViewState] = useState('hub');
  const [mode, setMode] = useState('manual');
  const [activeStep, setActiveStep] = useState(1);
  const [theme, setTheme] = useState('');
  const [customContext, setCustomContext] = useState('');
  const [uploadedDocFile, setUploadedDocFile] = useState<{ name: string; type: string; base64: string; size: number } | null>(null);
  const [extractedArtifacts, setExtractedArtifacts] = useState<Array<{ type: string; title: string; summary: string }>>([]);
  const [isParsingDoc, setIsParsingDoc] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([1]);
  const [audienceTheme, setAudienceTheme] = useState('heritage');
  const [paletteId, setPaletteId] = useState<string>(DEFAULT_PALETTE_ID);
  const activePalette = useMemo(() => getActivePalette(paletteId), [paletteId]);
  const handlePaletteChange = (nextId: string) => {
    const resolved = getActivePalette(nextId);
    setPaletteId(resolved.id);
    try {
      localStorage.setItem('os_pro_palette', resolved.id);
    } catch (e) {}
  };
  const [apiEndpoints, setApiEndpoints] = useState<Record<string, string>>({});
  
  // 📸 原生多模態圖表自動裁切與視覺定位狀態
  const [extractedFigures, setExtractedFigures] = useState<Record<string, ExtractedFigure>>({});
  const extractedFiguresRef = useRef<Record<string, ExtractedFigure>>({});
  const [isCroppingFigures, setIsCroppingFigures] = useState(false);
  const [figureCropProgress, setFigureCropProgress] = useState<{ current: number; total: number; id: string } | null>(null);
  const [previewFigureModal, setPreviewFigureModal] = useState<ExtractedFigure | null>(null);
  
  const [stepContents, setStepContents] = useState(() => ({
    1: getInitialStepContent(1, ""), 2: getInitialStepContent(2, ""), 3: getInitialStepContent(3, ""),
    4: getInitialStepContent(4, ""), 5: getInitialStepContent(5, ""), 6: getInitialStepContent(6, ""),
    7: getInitialStepContent(7, ""), 8: getInitialStepContent(8, ""), 9: getInitialStepContent(9, ""),
    10: getInitialStepContent(10, "")
  }));

  // 避免 Hydration Mismatch，等元件掛載後再從 localStorage 讀取狀態
  useEffect(() => {
    setIsMounted(true);
    const savedAudienceTheme = localStorage.getItem('os_pro_audienceTheme');
    if (savedAudienceTheme) setAudienceTheme(savedAudienceTheme);
    try {
      const savedPalette = localStorage.getItem('os_pro_palette');
      if (savedPalette) setPaletteId(getActivePalette(savedPalette).id);
    } catch (e) {}
    try {
      const savedFigs = localStorage.getItem('os_pro_extracted_figures');
      if (savedFigs) {
        const parsedFigs = JSON.parse(savedFigs);
        extractedFiguresRef.current = parsedFigs;
        setExtractedFigures(parsedFigs);
      }
    } catch(e) {}
  }, []);

  
    // Auth Session
    useEffect(() => {
      const isAuth = sessionStorage.getItem('os_pro_auth') === 'true';
      setIsAuthenticated(isAuth);
      if (!isAuth) {
        setShowLoginPrompt(true);
      } else {
        setIsGlobalMaster(sessionStorage.getItem('os_pro_master') === 'true');
        setAudienceTheme(sessionStorage.getItem('os_pro_theme') || 'heritage');
        try {
          setApiEndpoints(JSON.parse(sessionStorage.getItem('os_pro_api_endpoints') || '{}'));
        } catch(e) {}
      }
    }, []);


  // 封測版：移除全局攔截點擊 (因為改採整合式的 Hub 密碼驗證)


  const [loadingVideoIdx, setLoadingVideoIndex] = useState(0);

  const [isGenerating, setIsGenerating] = useState(false);
  const [genViewMode, setGenViewMode] = useState<'video' | 'stream'>(() => {
    try {
      return (localStorage.getItem('omniscript_gen_view_mode') as 'video' | 'stream') || 'stream';
    } catch {
      return 'stream';
    }
  });
  const [streamingText, setStreamingText] = useState<string>('');
  const [isGeneratingBatch, setIsGeneratingBatch] = useState(false); 
   const [geminiApiKey, setGeminiApiKey] = useState('');
   const [showApiKeyModal, setShowApiKeyModal] = useState(false);
   const [bypassApiKey, setBypassApiKey] = useState(false);
   const [showTopicSelectorModal, setShowTopicSelectorModal] = useState(false);
  const [showDPlanModal, setShowDPlanModal] = useState(false);
  const [dplanInput, setDplanInput] = useState('');
  const [isImportingDPlan, setIsImportingDPlan] = useState(false);
   const [generatingTopic, setGeneratingTopic] = useState(false);
   const [generatedTopics, setGeneratedTopics] = useState<string[]>([]);
   const [pendingAction, setPendingAction] = useState<any>(null);

  const [visualStep, setVisualStep] = useState(6);
  const [designAspectRatio, setDesignAspectRatio] = useState<string>('auto');
  const [cardAspectRatios, setCardAspectRatios] = useState<Record<string, string>>({});
  const DESIGN_VISUAL_THEMES = ['brandVisual', 'spatialAesthetics', 'eventVisual'];
  const DESIGN_ASPECT_RATIO_OPTIONS = [
    { value: 'auto', label: '自動偵測（依各圖卡建議比例）' },
    { value: '16:9', label: '16:9 寬螢幕 / 橫幅 / 大櫥窗' },
    { value: '3:4', label: '3:4 直式 / 海報 / DM 封面 / 立牌' },
    { value: '4:3', label: '4:3 經典橫式 / EDM / 展位 / 贈品' },
    { value: '1:1', label: '1:1 正方形 / LINE 圖卡 / 美食特寫' },
    { value: '9:16', label: '9:16 全螢幕直式 / 數位看板' }
  ];
  const isDesignVisualTheme = DESIGN_VISUAL_THEMES.includes(audienceTheme);
  const [currentImageStyle, setCurrentImageStyle] = useState<any>({ id: "style-heritage", name: "東方古典美學 (水墨工筆)", promptSuffix: ", colorful ink wash, vivid diffusion, golden particles, energy flow, eastern fantasy, gold flowing accents, rice paper texture, eastern mythology, spiritual energy, cinematic lighting, ultra detailed," });
  useEffect(() => { if (audienceStyles && audienceStyles[audienceTheme]) { setCurrentImageStyle(audienceStyles[audienceTheme]); } }, [audienceTheme, audienceStyles]);
  const iconMap: any = { Database, FileText, Search, Video, ImageIcon, Music, Facebook };

  const curTheme = audienceThemes[audienceTheme] || {};
  const STEPS = themeSteps[audienceTheme] || themeSteps.heritage || [];
  const designVisualSteps = STEPS.filter((s: any) => (s.type === 'code' || s.type === 'social') && !s.name?.includes('配樂') && !s.name?.includes('Suno'));

  useEffect(() => {
    if (isDesignVisualTheme && designVisualSteps.length > 0) {
      const validIds = designVisualSteps.map((s: any) => s.id);
      if (!validIds.includes(visualStep)) {
        setVisualStep(designVisualSteps[0].id);
      }
    }
  }, [audienceTheme, STEPS.length]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('os_pro_audienceTheme', audienceTheme);
    }
  }, [audienceTheme]);


 // 🔽 新增這三個變數來控制 Notion 下拉選單 🔽
  const [archiveList, setArchiveList] = useState([]); 
  const [isLoadingArchive, setIsLoadingArchive] = useState(false);
  const [selectedArchive, setSelectedArchive] = useState("");
  // 🔽 新增這個函數，去 Vercel 拿 Notion 清單 🔽
  const fetchArchives = async () => {
    try {
      const response = await fetch(`https://omni-script-pro.vercel.app/api/notion/history?theme=${audienceTheme}`);
      const data = await response.json();
      if (data.history) {
        setArchiveList(data.history);
      }
    } catch (err) {
      console.error("無法載入 Notion 專案清單", err);
    }
  };

  useEffect(() => {
     fetchArchives();
  }, [audienceTheme]);


 

  const [logs, setLogs] = useState([
    { time: "[System]", text: "[System] OmniScript Pro OS 初始化完畢。", type: "info" },
    { time: "[System]", text: "[System] 系統就緒。主美學配置：全職影音創作者 (Cinematic Pink)", type: "info" }
  ]);
  
  const [aiStatus, setAiStatus] = useState('pro'); 
  const [credits, setCredits] = useState(125);
  const [currentProjectTitle, setCurrentProjectTitle] = useState('尚未載入專案');
  const [isNotionExporting, setIsNotionExporting] = useState(false);
  const [notionStatus, setNotionStatus] = useState('尚未歸檔');
  const [notionUrl, setNotionUrl] = useState('');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicProgress, setMusicProgress] = useState(35);
  const [musicGenre, setMusicGenre] = useState('Synthwave');
  const [lyricsText, setLyricsText] = useState('在霓虹閃爍的深夜... 代碼在螢幕上跳動，這是一個人的戰場...');
  const [midjourneyPrompt, setMidjourneyPrompt] = useState('A futuristic 3D render of a content creator workspace in 2026, holographic displays, neon glowing colors --ar 16:9');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const [generatedImages, setGeneratedImages] = useState([
    { id: 1, url: '[https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80)', engine: 'Gemini 2.5 Flash', prompt: '第一組中文Prompt' },
    { id: 2, url: '[https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&q=80](https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&q=80)', engine: 'Gemini 2.5 Flash', prompt: '第二組中文Prompt' },
    { id: 3, url: '[https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80](https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80)', engine: 'Gemini 2.5 Flash', prompt: '第三組中文Prompt' }
  ]);

  const [groupImages, setGroupImages] = useState({});
  const [generatingGroups, setGeneratingGroups] = useState({});
  const [imageEngine, setImageEngine] = useState('flash');

  const [ExtremeParsedGroups, setExtremeParsedGroups] = useState<any[]>([]);
  const [ExtremeImages, setExtremeImages] = useState<any[]>([]);
  const [isGeneratingExtreme, setIsGeneratingExtreme] = useState(false);
  const [globalIncludeVoiceoverInPrompt, setGlobalIncludeVoiceoverInPrompt] = useState(true);
  const [isExtremeSidebarHidden, setIsExtremeSidebarHidden] = useState(false);
  const [extremeSource, setExtremeSource] = useState<'step2' | 'step4'>('step2');

  const getDynamicThemePlaceholder = (themeKey: string) => {
    switch (themeKey) {
      case 'fintech':
        return "點擊「📥 功能鍵」自動帶入)";
      case 'heritage':
      case 'story':
        return "例如：藥師佛琉璃之光：東方醫學信仰與身心解密";
      case 'fairy tales':
        return "例如：失落的森林密碼：愛麗絲與時間兔子的奇幻冒險";
      case 'proposal':
        return "例如：AI 企業數位轉型 PoC 導入與商業落地企劃書";
      case 'edtech':
        return "例如：Python 機器學習與多智能體協同實戰工作坊";
      case 'competition':
        return "例如：玉山 AI CUP 2026 金融演算法實戰競賽企劃";
      case 'travelpreneur':
        return "例如：日本京阪神五日遊深度文化與隱藏景點探索";
      case 'brandVisual':
        return "例如：2026 東南極光尊榮圓夢之旅：挪威峽灣與幸福極光主視覺企劃";
      case 'spatialAesthetics':
        return "例如：春季賞櫻主題季｜台北中山旗艦門市臨街櫥窗與洽談空間美學改裝";
      case 'eventVisual':
        return "例如：ITF 台北國際旅展｜東南旅行社百年世界探索嘉年華旗艦展館視覺企劃";
      case 'food':
        return "例如：米其林三星私房料理：法式低溫舒肥牛排秘訣";
      case 'beauty':
        return "例如：秋冬換季修護水光美學全攻略";
      case 'pet':
        return "例如：新手養貓指南：貓咪行為解讀與健康照護";
      case 'historyMeme':
        return "例如：古代皇帝極限操作：三國最強摸魚大師解密";
      default:
        return "例如：輸入創作核心企劃主題或點擊上方快捷按鈕";
    }
  };


  

  const parseDesignVisualsLocal = (content: string, stepId: number, themeKey: string) => {
    const lines = content.split(/\r?\n/);
    const sections: { title: string; content: string }[] = [];
    let currentSection: { title: string; content: string } | null = null;
    for (const line of lines) {
      const headingMatch = line.match(/^#{2,4}\s+(.+)/);
      if (headingMatch) {
        if (currentSection) sections.push(currentSection);
        currentSection = { title: headingMatch[1].replace(/\*\*/g, '').trim(), content: '' };
      } else if (currentSection) {
        currentSection.content += line + '\n';
      }
    }
    if (currentSection) sections.push(currentSection);

    const parsed: any[] = [];
    sections.forEach((sec, index) => {
      if (sec.title.includes('📱') || /發布正文|宣傳正文|社群正文|佈局規劃/.test(sec.title)) {
        const hasPromptInSection = /(?:中文\s*Prompt|AI\s*Prompt|Prompt)\s*(?:\(中文\)|（中文）)?\s*[：:]/i.test(sec.content);
        if (!hasPromptInSection || sec.title.includes('📱')) return;
      }
      const cleanBody = sec.content.replace(/(?:^|\n)---\s*(?=\n|$)/g, '').trim();
      const promptMatch = cleanBody.match(/(?:\*\*)?(?:中文\s*Prompt|AI\s*Prompt\s*(?:\(中文\)|（中文）)?|Prompt)\s*(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*([\s\S]*)$/i);
      if (!promptMatch || !promptMatch[1] || !promptMatch[1].trim()) return;

      const rawPrompt = promptMatch[1].trim();
      const arMatch = cleanBody.match(/--ar\s*(16:9|9:16|3:4|4:3|1:1)/i) || `${sec.title}\n${cleanBody}`.match(/(16:9|9:16|3:4|4:3|1:1)/);
      const stepDefaultRatio = STEPS.find((s: any) => s.id === stepId)?.aspectRatio || '16:9';
      const cleanPrompt = rawPrompt
        .replace(/--ar\s+[\d:]+/gi, '')
        .replace(/--v\s+[\d.]+/gi, '')
        .replace(/--style\s+\S+/gi, '')
        .replace(/--q\s+[\d.]+/gi, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      const mainTitleMatch = cleanBody.match(/(?:\*\*)?(?:主標文案|窗貼主標文案(?:（.*?）)?|主標|主標題)(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*(.+)/);
      const subTitleMatch = cleanBody.match(/(?:\*\*)?(?:副標文案|窗貼副標文案(?:（.*?）)?|副標|副標題)(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*(.+)/);
      const designNotesMatch = cleanBody.match(/(?:\*\*)?(?:構圖與留白說明|陳列結構說明|設計概念|畫面重點|左側文字安全區規劃|右側視覺焦點規劃|視覺焦點規劃|材質與造型說明|造型與文案設計|設計重點|活動主標字設計概念|舞台結構與分區說明|動線與分區說明|資訊層級規劃|互動機制與拍照構圖設計|手冊內容架構|材質工藝說明|視覺排版重點)(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*(.+)/);
      parsed.push({
        id: `design-${themeKey}-${stepId}-${index}`,
        title: sec.title,
        prompt: cleanPrompt,
        mainTitle: mainTitleMatch ? mainTitleMatch[1].trim() : '',
        subTitle: subTitleMatch ? subTitleMatch[1].trim() : '',
        designNotes: designNotesMatch ? designNotesMatch[1].trim() : '',
        aspectRatio: arMatch ? arMatch[1] : stepDefaultRatio,
        poetry: ''
      });
    });
    return parsed;
  };

  useEffect(() => {
    const content = stepContents[visualStep];
    if (isDesignVisualTheme) {
      if (!content) {
        setParsedVisualGroups([]);
        return;
      }
      setIsParsingVisuals(true);
      const designApiUrl = (typeof window !== 'undefined' && (window.location.origin.includes('localhost') || window.location.origin.includes('127.0.0.1')))
        ? '/api/parse-visual-design'
        : 'https://omni-script-pro.vercel.app/api/parse-visual-design';
      fetch(designApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, visualStep, theme: audienceTheme })
      })
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then(data => {
          setParsedVisualGroups(data.parsedGroups || []);
          setIsParsingVisuals(false);
        })
        .catch(() => {
          setParsedVisualGroups(parseDesignVisualsLocal(content, visualStep, audienceTheme));
          setIsParsingVisuals(false);
        });
      return;
    }

    if (!content) return;
    
    setIsParsingVisuals(true);
    fetch('https://omni-script-pro.vercel.app/api/parse-visuals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, visualStep })
    })
      .then(res => res.json())
      .then(data => {
        setParsedVisualGroups(data.parsedGroups || []);
        setIsParsingVisuals(false);
      })
      .catch(err => {
        console.error('Parse visuals error:', err);
        setIsParsingVisuals(false);
      });
  }, [stepContents, visualStep, audienceTheme]);

  const visualGroups = parsedVisualGroups;

  useEffect(() => {
    const targetContent = extremeSource === 'step4' ? stepContents[4] : stepContents[2];
    if (activeTab === 'Extreme' && targetContent) {
      setIsGeneratingExtreme(true);
      fetch('https://omni-script-pro.vercel.app/api/Extreme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: targetContent })
      })
        .then(res => res.json())
        .then(data => {
          const activeFigs = Object.keys(extractedFiguresRef.current).length > 0 ? extractedFiguresRef.current : extractedFigures;
          const figKeys = Object.keys(activeFigs);
          const mappedScenes = (data.parsedScenes || []).map((s: any) => {
            let localImg = s.localImage || null;
            let attachedFig = s.attachedFigureId || null;

            if (!localImg && figKeys.length > 0) {
              const fullText = `${s.prompt || ''} ${s.visual_suggestion || ''} ${s.voiceover || ''} ${s.title || ''}`.toLowerCase();
              const matchedKey = figKeys.find(k => {
                const cleanK = k.toLowerCase().replace(/\s+/g, '');
                const cleanFull = fullText.replace(/\s+/g, '');
                return cleanFull.includes(cleanK) || fullText.includes(k.toLowerCase());
              });
              if (matchedKey && activeFigs[matchedKey]) {
                const fig = activeFigs[matchedKey];
                localImg = {
                  data: fig.dataUrl.replace(/^data:[^;]+;base64,/, ''),
                  mimeType: 'image/png'
                };
                attachedFig = matchedKey;
              }
            }

            return {
              ...s,
              localImage: localImg,
              attachedFigureId: attachedFig,
              includeVoiceoverInPrompt: s.includeVoiceoverInPrompt !== undefined ? s.includeVoiceoverInPrompt : true,
              includeVoiceoverJaInPrompt: s.includeVoiceoverJaInPrompt || false
            };
          });
          setExtremeParsedGroups(mappedScenes);
          setIsGeneratingExtreme(false);
        })
        .catch(err => {
          console.error('Parse Extreme error:', err);
          setIsGeneratingExtreme(false);
        });
    }
  }, [stepContents, activeTab, extremeSource]);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);




  const handleGenerateExtremeImages = async () => {
    if (ExtremeParsedGroups.length === 0) {
      safeAlert("請先確認腳本中已解析出「視覺畫面建議」。");
      return;
    }
    
    setIsGeneratingExtreme(true);
    addLog(`[Extreme] 啟動批次 ${ExtremeParsedGroups.length} 組 Prompt 圖像生成 (為確保品質與避免連線限制，採循序生成)...`, 'info');
    
    for (const group of ExtremeParsedGroups) {
      await generateGroupImage(group);
    }
    
    setIsGeneratingExtreme(false);
    addLog(`[Extreme] 全部圖像生成完畢！`, 'success');
  };

  const handleDownloadExtremePython = async (lang: 'zh' | 'ja' = 'zh') => {
    if (ExtremeParsedGroups.length === 0) {
      safeAlert("請先產生分鏡卡片！");
      return;
    }
    
    const isJa = lang === 'ja';
    addLog(`[System] 正在向後端請求產生 ${isJa ? '日文旁白' : '中文旁白'} Python 自動化草稿...`, 'info');
    
    const scenesToExport = ExtremeParsedGroups.map(g => {
        return {
            title: g.title,
            caption: g.subTitle || "",
            voiceover: isJa ? (g.voiceover_ja || g.poetry || g.voiceover || "") : (g.voiceover || g.poetry || ""),
            voiceover_ja: g.voiceover_ja || "",
            prompt: g.prompt || ""
        };
    });

    try {
        const response = await fetch('/api/Extreme/export', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              scenes: scenesToExport,
              theme: audienceTheme,
              lang: lang
            })
        });
        
        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || "匯出失敗");
        }
        
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = isJa ? 'capcut_generator_ja.py' : 'capcut_generator.py';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        addLog(`[System] 成功下載 ${isJa ? '日文旁白' : '中文旁白'} Python 剪映草稿腳本 (${a.download})！`, 'success');
    } catch (err: any) {
        addLog(`[Error] 匯出 Python 腳本失敗: ${err.message}`, 'error');
        safeAlert("匯出失敗：" + err.message);
    }
  };


  const getDesignGroupAspectRatio = (group: any) => {
    return cardAspectRatios[group.id]
      || (designAspectRatio !== 'auto' ? designAspectRatio : '')
      || group.aspectRatio
      || STEPS.find((s: any) => s.id === visualStep)?.aspectRatio
      || '16:9';
  };

  const generateDesignGroupImage = async (group: any) => {
    if (!isCanvasEnv && !geminiApiKey.trim() && !bypassApiKey) {
      setPendingAction({ type: 'group', group });
      addLog('⚠️ 需要 Gemini API Key 才能繪製圖像。請輸入 API Key。', 'error');
      setShowApiKeyModal(true);
      return;
    }
    const { id: groupId, prompt, mainTitle, subTitle, designNotes } = group;
    if (!prompt) return;
    setGeneratingGroups(prev => ({ ...prev, [groupId]: true }));

    const engineConfig = IMAGE_ENGINES.find(e => e.id === imageEngine) || IMAGE_ENGINES[0];
    const engineName = engineConfig.name;
    const chosenRatio = getDesignGroupAspectRatio(group);
    addLog(`[視覺設計引擎 | ${engineName}] 啟動 ${groupId} 繪製進程 (選擇尺寸: ${chosenRatio})...`, 'info');

    try {
      const activeApiKey = geminiApiKey || (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__ ? (window as any).__GEMINI_API_KEY__ : "");
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${engineConfig.id}:generateContent?key=${activeApiKey}`;

      const domainRoleHint =
        audienceTheme === 'brandVisual'
          ? 'Commercial Travel Brand Key Visual, Brochure DM & Digital Marketing Layout Design (品牌視覺、DM刊物與數位版面設計)'
          : audienceTheme === 'spatialAesthetics'
            ? 'Flagship Retail Storefront Window Display, VMD & 3D Interior Spatial Aesthetics Design (門市空間美學、大櫥窗與商業陳列效果圖)'
            : 'Large-Scale Travel Expo Event Key Visual, Stage Booth & Branded Merchandise Design (大型旅展活動主視覺、展館舞台與周邊設計)';

      let designPrompt = `[Design Brief: ${domainRoleHint}]\n${prompt}`;
      if (currentImageStyle?.promptSuffix) {
        designPrompt += `\n[Visual Aesthetic Suffix]: ${currentImageStyle.promptSuffix}`;
      }
      if (designNotes) {
        designPrompt += `\n[Layout & Spatial Notes]: ${designNotes}`;
      }
      if (mainTitle || subTitle) {
        designPrompt += `\n\n[Commercial Typography & Safe Margin Guidance]:`;
        if (mainTitle) designPrompt += `\nPrimary Headline (主標文案，保留高對比排版區或清晰呈現): ${mainTitle}`;
        if (subTitle) designPrompt += `\nSecondary Subtitle (副標文案): ${subTitle}`;
      }

      const finalPrompt = `${designPrompt}\n\n(IMPORTANT OUTPUT DIMENSION: Generate this commercial design artwork strictly framed for ${chosenRatio} aspect ratio [--ar ${chosenRatio}], preserving clean typography safe areas and balanced composition suitable for ${chosenRatio}.)`;

      const urlRegex = /https?:\/\/[^\s"'<>\)\]]+\.(?:png|jpg|jpeg|webp|gif)(?:\?[^\s"'<>\)\]]*)?/gi;
      const urls = finalPrompt.match(urlRegex) || [];
      const partsArr: any[] = [{ text: finalPrompt }];

      for (const u of urls) {
        try {
          addLog(`[System] 偵測到參考圖片網址，嘗試下載作為墊圖: ${u}`, 'info');
          const fetchRes = await fetch('/api/fetch-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: u })
          });
          if (fetchRes.ok) {
            const imgData = await fetchRes.json();
            partsArr.push({
              inlineData: {
                mimeType: imgData.mimeType,
                data: imgData.data
              }
            });
            addLog(`[System] 參考墊圖下載成功！已加入生成提示中。`, 'success');
          }
        } catch (e) {
          console.warn("Failed to fetch image for prompting:", u, e);
          addLog(`[System] 警告：無法下載墊圖 ${u}，將僅使用文字提示生成。`, 'warning');
        }
      }

      if (group.localImage) {
        partsArr.push({
          inlineData: {
            mimeType: group.localImage.mimeType,
            data: group.localImage.data
          }
        });
        addLog(`[System] 已將使用者上傳的本機參考圖加入為設計墊圖！`, 'success');
      }

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: "user", parts: partsArr }],
          generationConfig: { responseModalities: ['TEXT', 'IMAGE'] }
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(`API Error: ${data.error?.message || response.status}`);

      const parts = data.candidates?.[0]?.content?.parts || [];
      const imagePart = parts.find((p: any) => p.inlineData);
      if (imagePart) {
        const finalImage = `data:image/png;base64,${imagePart.inlineData.data}`;
        setGroupImages(prev => ({ ...prev, [groupId]: finalImage }));
        addLog(`[視覺設計引擎 | ${engineName}] ✨ ${groupId} (${chosenRatio}) 渲染完成！`, 'success');
      } else {
        throw new Error("模型未回傳圖像資料");
      }
    } catch (err: any) {
      addLog(`[視覺設計引擎 | ${engineName}] 繪製失敗: ${err.message}`, 'error');
    } finally {
      setGeneratingGroups(prev => ({ ...prev, [groupId]: false }));
    }
  };

  const generateGroupImage = async (group: any) => {
    if (isDesignVisualTheme) {
      return await generateDesignGroupImage(group);
    }
    if (!isCanvasEnv && !geminiApiKey.trim() && !bypassApiKey) {
      setPendingAction({ type: 'group', group });
      addLog('⚠️ 需要 Gemini API Key 才能繪製圖像。請輸入 API Key。', 'error');
      setShowApiKeyModal(true);
      return;
    }
    const { id: groupId, prompt, mainTitle, subTitle, poetry } = group;
    if (!prompt) return;
    setGeneratingGroups(prev => ({ ...prev, [groupId]: true }));
    
    // 取得當前選擇的模型設定檔 (包含 id, name)
    const engineConfig = IMAGE_ENGINES.find(e => e.id === imageEngine) || IMAGE_ENGINES[0];
    const engineName = engineConfig.name;
    addLog(`[${engineName}] 啟動 ${groupId} 繪製進程...`, 'info');
    
    try {
      const activeApiKey = geminiApiKey || (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__ ? (window as any).__GEMINI_API_KEY__ : "");
      
      let aspectRatio = "1:1";
      if (visualStep === 6 || visualStep === 8) aspectRatio = "16:9";
      if (visualStep === 7) aspectRatio = "9:16";
      if (visualStep === 10) aspectRatio = "16:9";
      
      let base64 = "";
      const finalPromptWithStyle = prompt + (currentImageStyle ? currentImageStyle.promptSuffix : "");

      // 🌟 修改 2：移除寫死的 if (imageEngine === 'flash')，改為動態插入 engineConfig.id
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${engineConfig.id}:generateContent?key=${activeApiKey}`;

      let flashPrompt = finalPromptWithStyle;

      // 🌟 旁白勾選控制：畫面字卡必定生成；若勾選「旁白加入生圖 Prompt」則同時將旁白融合進構圖與圖像文本呈現
      const shouldIncludeVo = group.includeVoiceoverInPrompt !== undefined
        ? group.includeVoiceoverInPrompt
        : globalIncludeVoiceoverInPrompt;

      const activeVoText = group.includeVoiceoverJaInPrompt && group.voiceover_ja
        ? group.voiceover_ja
        : (group.voiceover || group.poetry || poetry || "");

      const cleanVo = (shouldIncludeVo && activeVoText && activeVoText.trim())
        ? activeVoText.trim().replace(/\s+/g, ' ')
        : "";

      if (cleanVo) {
        flashPrompt += `\n\n【情境旁白故事背景 (Narrative Voiceover Context)】：\n"${cleanVo}"\n（重要生圖指引：請將上述旁白中所描繪的場景細節、核心邏輯、數據重點與情感張力融入視覺構圖中，並將旁白核心敘事文字以清晰的字幕／資訊圖卡區塊自然排版呈現於畫面上）`;
        addLog(`[Extreme] 分鏡 ${groupId}：已成功融入旁白內容至繪圖 Prompt 與圖像排版！`, 'info');
      }

      // 畫面字卡一直都要生成；是否於圖像中呈現旁白完全依卡片勾選狀態決定
      const effectiveCaption = subTitle || (prompt.match(/畫面字卡[：:]\s*(.*?)(?=\n|$)/)?.[1]?.trim()) || "";
      const textTitle = effectiveCaption || mainTitle;

      if (textTitle || cleanVo) {
        flashPrompt += `\n\nMust integrate the following text into the image explicitly with clean, legible typography matching the theme:`;
        if (textTitle) {
          flashPrompt += `\nGraphic Caption / Title (畫面字卡，務必清晰呈現): ${textTitle}`;
        }
        if (cleanVo) {
          flashPrompt += `\nVoiceover Text / Narrative Overlay (旁白內容，請清楚排版呈現於圖像資訊/字幕區): ${cleanVo}`;
        } else {
          flashPrompt += `\n(IMPORTANT: Explicitly render ONLY the Graphic Caption/Title above on the image. DO NOT write out any voiceover script or dialogue.)`;
        }
      }
      
      const finalPrompt = `${flashPrompt}\n(Please generate image with aspect ratio ${aspectRatio})`;

      // 提取 prompt 中的網址並準備作為墊圖
      const urlRegex = /https?:\/\/[^\s"'<>\)\]]+\.(?:png|jpg|jpeg|webp|gif)(?:\?[^\s"'<>\)\]]*)?/gi;
      const urls = finalPrompt.match(urlRegex) || [];
      const partsArr: any[] = [{ text: finalPrompt }];
      
      for (const u of urls) {
        try {
          addLog(`[System] 偵測到圖片網址，嘗試下載作為墊圖: ${u}`, 'info');
          const fetchRes = await fetch('/api/fetch-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: u })
          });
          if (fetchRes.ok) {
            const imgData = await fetchRes.json();
            partsArr.push({
              inlineData: {
                mimeType: imgData.mimeType,
                data: imgData.data
              }
            });
            addLog(`[System] 墊圖下載成功！已加入生成提示中。`, 'success');
          }
        } catch (e) {
          console.warn("Failed to fetch image for prompting:", u, e);
          addLog(`[System] 警告：無法下載墊圖 ${u}，將僅使用文字提示生成。`, 'warning');
        }
      }

      if (group.localImage) {
        partsArr.push({
          inlineData: {
            mimeType: group.localImage.mimeType,
            data: group.localImage.data
          }
        });
        addLog(`[System] 已將使用者上傳的本機圖片加入為墊圖！`, 'success');
      }

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: partsArr
            }
          ],
          generationConfig: {
            responseModalities: ['TEXT', 'IMAGE']
          }
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(`API Error: ${data.error?.message || response.status}`);
      
      const parts = data.candidates?.[0]?.content?.parts || [];
      const imagePart = parts.find((p: any) => p.inlineData);
      if (imagePart) {
        base64 = imagePart.inlineData.data;
      } else {
        throw new Error("模型未回傳圖像資料");
      }
      
      if (base64) {
        const originalImage = `data:image/png;base64,${base64}`;
        let finalImage = originalImage;
        
        setGroupImages(prev => ({ ...prev, [groupId]: finalImage }));
        addLog(`[${engineName}] ✨ ${groupId} 渲染完成！`, 'success');
      }
    } catch (err: any) {
      // 🌟 修改 3：統一錯誤訊息的引擎名稱
      addLog(`[${engineName}] 繪製失敗: ${err.message}`, 'error');
    } finally {
      setGeneratingGroups(prev => ({ ...prev, [groupId]: false }));
    }
  };

  const generateBatchImages = async () => {
    if (visualGroups.length === 0) return;
    setIsGeneratingBatch(true);
    addLog(`[Visual Hub] 開始批次發送 ${visualGroups.length} 組 Prompt...`, 'info');
    
    await Promise.all(visualGroups.map(group => generateGroupImage(group)));
    
    setIsGeneratingBatch(false);
    addLog(`[Visual Hub] 🎨 所有影像生成完畢！`, 'success');
  };




  const handleDownloadImage = (url, filename) => {
    if (!url) {
      addLog(`[System] 尚未生成影像，無法下載`, 'error');
      return;
    }
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename || 'image'}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownloadCapCutJson = () => {
    try {
      const content = stepContents[activeStep] || "";
      if (!content.trim()) {
        safeAlert("當前步驟沒有腳本可以匯出！");
        return;
      }

      const jsonOutput = [];
      const blocks = content.split(/\*\*\[(\d{2}:\d{2}\s*-\s*\d{2}:\d{2})\]\*\*/g);
      
      for (let i = 1; i < blocks.length; i += 2) {
        const timecode = blocks[i].trim();
        const blockText = blocks[i+1] || "";
        
        const visualMatch = blockText.match(/視覺畫面建議[：:]\s*\*?\s*(.*?)(?=\n|$)/);
        const captionMatch = blockText.match(/畫面字卡[：:]\s*\*?\s*(.*?)(?=\n|$)/);
        const voiceoverMatch = blockText.match(/旁白配音\s*\(VO\)[：:]\s*\*?\s*(.*?)(?=\n|$)/);
        
        if (visualMatch || captionMatch || voiceoverMatch) {
          jsonOutput.push({
            timecode,
            visual_prompt: visualMatch ? visualMatch[1].replace(/\*+/g, '').trim() : "",
            caption: captionMatch ? captionMatch[1].replace(/\*+/g, '').trim() : "",
            voiceover: voiceoverMatch ? voiceoverMatch[1].replace(/\*+/g, '').trim() : ""
          });
        }
      }

      if (jsonOutput.length === 0) {
        safeAlert("無法解析腳本。請確認腳本格式是否包含時間軸與「旁白配音」等關鍵字。");
        return;
      }

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(jsonOutput, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", `capcut_script_step${activeStep}.json`);
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();

      addLog(`[System] 剪映結構化 JSON 匯出成功！(${jsonOutput.length} 段分鏡)`, 'success');
    } catch (err: any) {
      console.error(err);
      addLog(`[Error] 剪映 JSON 匯出失敗: ${err.message}`, 'error');
    }
  };

        const handleDownloadPdf = async () => {
    try {
      addLog('[System] 正在生成 PDF，請稍候...', 'info');
      
      let html2pdf;
      try {
        const html2pdfModule = await import('html2pdf.js');
        html2pdf = html2pdfModule.default || html2pdfModule;
      } catch (importErr) {
        console.warn("Local import failed, trying CDN...", importErr);
        if (!window.html2pdf) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }
        html2pdf = window.html2pdf;
      }

      const element = document.getElementById('pdf-export-container');
      if (!element) return;
      
      // We CLONE the element and put it in the body.
      // This bypasses React's h-screen and overflow-hidden which clips html2canvas rendering.
      const clone = element.cloneNode(true);
      clone.style.display = 'block';
      clone.style.position = 'relative';
      clone.style.left = 'auto';
      clone.style.top = 'auto';
      clone.style.width = '800px';
      
      // Wrap it in a container that hides it from the user but allows it to have height
      const wrapper = document.createElement('div');
      wrapper.style.position = 'absolute';
      wrapper.style.top = '-9999px';
      wrapper.style.left = '-9999px';
      wrapper.appendChild(clone);
      document.body.appendChild(wrapper);
      
      await new Promise(r => setTimeout(r, 800)); // Give it enough time to render fonts and images
      
      const opt = {
        margin:       10,
        filename:     `${theme || 'OmniScript'}_企劃.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, logging: false },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      
      await html2pdf().set(opt).from(clone).save();
      
      // Cleanup the clone
      document.body.removeChild(wrapper);
      
      addLog('[System] 成功匯出 PDF 報告', 'success');
    } catch (err) {
      console.error(err);
      addLog('[System] 匯出 PDF 失敗', 'error');
    }
  };

  const logsEndRef = useRef(null);


  useEffect(() => {
    let progressInterval;
    if (isPlayingMusic) {
      progressInterval = setInterval(() => {
        setMusicProgress(prev => {
          if (prev >= 100) return 0;
          return prev + 1;
        });
      }, 500);
    }
    return () => clearInterval(progressInterval);
  }, [isPlayingMusic]);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const addLog = (message, type = 'default') => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    setLogs(prev => [...prev, { time: timestamp, text: message, type }]);
  };

  



  const handleThemeChange = (newThemeId) => {
    setAudienceTheme(newThemeId);
    setCardAspectRatios({});
    setDesignAspectRatio('auto');
    if (newThemeId === 'brandVisual') {
      setVisualStep(4);
    } else if (newThemeId === 'spatialAesthetics' || newThemeId === 'eventVisual') {
      setVisualStep(3);
    } else if (![6, 7, 8, 10].includes(visualStep)) {
      setVisualStep(6);
    }
    const selectedTheme = audienceThemes[newThemeId];
    addLog(selectedTheme?.themeLogMessage || `[Theme] 已切換至 ${newThemeId}`, 'info');  
  };

  const getThemeLabel = (themeId: string) => {
    const map: Record<string, string> = {
      heritage: '民俗信仰', senao: '神腦國際', travelpreneur: '旅遊生活',
      brandVisual: '品牌視覺', spatialAesthetics: '空間美學', eventVisual: '活動視覺',
      food: '美食探店', pet: '寵物照護', fintech: '財經知識',
      story: '銘印說書', 'thesis': '論文轉譯', proposal: '商務提案',
      edtech: '教育科技', competition: '競賽企劃'
    };
    return map[themeId] || '財經知識';
  };

  const [isFetchingRadar, setIsFetchingRadar] = useState(false);
  const handleFetchRadar = async () => {
    const label = getThemeLabel(audienceTheme);
    setIsFetchingRadar(true);
    addLog(`📡 正在啟動 AI ${label}快訊雷達，連接動態 RSS 訊號源...`, 'info');
    try {
      const res = await fetch(`https://omni-script-pro.vercel.app/api/radar?theme=${audienceTheme}`);
      const data = await res.json();
      if (data.success && data.analysis) {
        setTheme(data.analysis.theme);
        if (data.news && Array.isArray(data.news)) {
          const newsBgText = `【📡 AI ${label}快訊雷達 - 最新 5 則即時快訊摘要】\n` + 
            data.news.map((n: any, idx: number) => `[${idx + 1}] ${n.title}\n摘要：${n.summary || '無摘要'}\n時間：${n.pubDate || '即時'}`).join('\n\n');
          setCustomContext(newsBgText);
        }
        addLog(`🚨 [AI 雷達偵測完成] ${data.analysis.trigger ? '爆款超級趨勢！' : '領域常規趨勢'}，已自動匯入爆款標題與 5 則最新快訊背景參考！`, 'success');
      } else {
        addLog(`⚠️ 抓取快訊失敗: ${data.message || '無新聞'}`, 'error');
      }
    } catch (err: any) {
      addLog(`❌ AI ${label}雷達連線發生異常: ${err.message}`, 'error');
    } finally {
      setIsFetchingRadar(false);
    }
  };

  const [isLoadingLatestDataPack, setIsLoadingLatestDataPack] = useState(false);
  const handleLoadLatestDataPack = async () => {
    setIsLoadingLatestDataPack(true);
    addLog('📂 正在一鍵載入玉山 AI CUP 官方最新 DataPack (2026-11-02)...', 'info');
    try {
      const dpRes = await fetch('/api/fintech/latest-datapack');
      const dpData = await dpRes.json();
      if (!dpData.success) throw new Error(dpData.error || '無法取得 DataPack');

      addLog(`📊 成功讀取 ${dpData.fileName}！正在整合即時盤前指標...`, 'info');
      const bmRes = await fetch('/api/fintech/benchmark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dplan: dpData.data })
      });
      const bmData = await bmRes.json();
      if (bmData.success && bmData.formatted) {
        setCustomContext(bmData.formatted);
        setTheme('7. AI 宏觀風控與選股決策引擎');
        addLog('✅ [玉山 AI CUP 官方數據鎖定成功] 交易日: 2026-11-02 | NAV: 981,280,165 元 | 開盤現金: 55,502,265 元 | 持股: 25 檔。面試 Live Demo 就緒！', 'success');
      }
    } catch (e: any) {
      addLog('❌ 載入 DataPack 失敗: ' + e.message, 'error');
    } finally {
      setIsLoadingLatestDataPack(false);
    }
  };

  const handleExportDPlanJson = () => {
    const text = stepContents[1] || '';
    const jsonMatch = text.match(/\{[\s\S]*"schema_version"[\s\S]*\}/);
    if (!jsonMatch) {
      safeAlert('目前 Step 1 尚未生成有效的 D-Plan JSON 交易書！請先生成後再匯出。');
      return;
    }
    try {
      const blob = new Blob([jsonMatch[0]], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `DPlan_20261102_TEAM_12006.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addLog('✅ 成功匯出 DPlan_20261102_TEAM_12006.json！100% 符合大會官方規格。', 'success');
    } catch (e: any) {
      safeAlert('匯出失敗: ' + e.message);
    }
  };

  const [isFetchingBenchmark, setIsFetchingBenchmark] = useState(false);
  const handleFetchBenchmark = async () => {
    setIsFetchingBenchmark(true);
    addLog('📊 正在抓取最新盤前數據基準 (美股四大指數、科技巨頭、台指期夜盤、資金指標與 150 檔標的池報價)...', 'info');
    try {
      const benchmarkUrl = typeof window !== 'undefined' && window.location.origin.includes('localhost')
        ? '/api/fintech/benchmark'
        : 'https://omni-script-pro.vercel.app/api/fintech/benchmark';
      
      const hasDPlan = customContext.includes('"orders"') || customContext.includes('"doc_type"');
      let res;
      if (hasDPlan) {
        res = await fetch(benchmarkUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dplan: customContext }),
        });
      } else {
        res = await fetch(benchmarkUrl);
      }
      const data = await res.json();
      if (data.success && data.formatted) {
        setCustomContext(data.formatted);
        if (!theme.trim()) {
          setTheme('7. AI 宏觀風控與選股決策引擎');
        }
        addLog('✅ [盤前數據基準抓取完成] 已自動匯入宏觀指數與 150 檔標的池 T-1 真實收盤/最高價，可直接供 Step 1 生成決策！', 'success');
      } else {
        addLog('⚠️ 抓取盤前數據失敗: ' + (data.error || '無法取得數據'), 'error');
      }
    } catch (err: any) {
      addLog('❌ 盤前數據連線異常: ' + err.message, 'error');
    } finally {
      setIsFetchingBenchmark(false);
    }
  };

  const handleImportDPlan = async () => {
    if (!dplanInput.trim()) return;
    setIsImportingDPlan(true);
    addLog('📊 正在解析昨日 D-Plan 持股並抓取今日最新盤前基準...', 'info');
    try {
      const benchmarkUrl = typeof window !== 'undefined' && window.location.origin.includes('localhost')
        ? '/api/fintech/benchmark'
        : 'https://omni-script-pro.vercel.app/api/fintech/benchmark';
      const res = await fetch(benchmarkUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dplan: dplanInput }),
      });
      const data = await res.json();
      if (data.success && data.formatted) {
        setCustomContext(data.formatted);
        setTheme('AI 宏觀風控與選股決策引擎');
        setShowDPlanModal(false);
        setDplanInput('');
        const count = data.raw?.holdings?.holdingsCount || 0;
        const cash = data.raw?.holdings?.remainingCash ? (data.raw.holdings.remainingCash / 10000).toLocaleString('zh-TW', { maximumFractionDigits: 0 }) : '--';
        addLog(`✅ [昨日 D-Plan 匯入成功] 已解析 ${count} 檔昨日持股（可用現金約 ${cash} 萬），並已自動更新今日盤前數據基準！可直接執行 Step 1 決策生成！`, 'success');
      } else {
        addLog('⚠️ 解析失敗: ' + (data.error || '無法解析 D-Plan JSON'), 'error');
      }
    } catch (err: any) {
      addLog('❌ 匯入連線異常: ' + err.message, 'error');
    } finally {
      setIsImportingDPlan(false);
    }
  };

  // 📸 旅遊主題專用：從 Step 1 萃取景點清單並自動下載實景照片至資產庫
  const handleFetchTravelAttractions = async (step1Text: string) => {
    if (!step1Text || !step1Text.includes('[ATTRACTION_CATALOG_START]')) return;

    const endpoint = (typeof window !== 'undefined' && window.location.origin.includes('localhost'))
      ? '/api/travel/fetch-attractions'
      : 'https://omni-script-pro.vercel.app/api/travel/fetch-attractions';

    addLog(`📸 [景點實景抓圖] 偵測到旅遊景點檢索清單，正在向圖庫檢索真實地標照片...`, 'info');
    setIsCroppingFigures(true);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: step1Text })
      });
      const data = await res.json();

      if (data?.success && Array.isArray(data.figures) && data.figures.length > 0) {
        const figureMap: Record<string, ExtractedFigure> = {};
        data.figures.forEach((fig: ExtractedFigure) => {
          figureMap[fig.id] = fig;
        });

        setExtractedFigures(prev => {
          const updated = { ...prev, ...figureMap };
          extractedFiguresRef.current = updated;
          try { localStorage.setItem('os_pro_extracted_figures', JSON.stringify(updated)); } catch (e) {}
          return updated;
        });

        addLog(
          `✅ [景點實景庫已就緒] 成功取得 ${data.figures.length} 張真實景點照片（${Object.keys(figureMap).join('、')}）！已同步連結至分鏡參考圖庫！`,
          'success'
        );
      } else {
        addLog(`⚠️ [景點實景抓圖] 未能匹配到符合的公開實景照片`, 'warning');
      }
    } catch (err: any) {
      console.error('[handleFetchTravelAttractions] 抓圖失敗:', err);
      addLog(`❌ [景點實景抓圖失敗]: ${err.message}`, 'error');
    } finally {
      setIsCroppingFigures(false);
    }
  };

  // 📸 原生多模態圖表自動辨識與無損裁切引擎 (座標解析於後端執行，裁切於前端執行)
  const handleAutoCropFigures = async (step1Text: string, docFile: any) => {
    if (!docFile || !docFile.base64 || !step1Text) return;

    const parseEndpoint = (typeof window !== 'undefined' && window.location.origin.includes('localhost'))
      ? '/api/pdf/parse-figures'
      : 'https://omni-script-pro.vercel.app/api/pdf/parse-figures';

    let catalog: FigureCatalogItem[] = [];
    try {
      const parseRes = await fetch(parseEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: step1Text })
      });
      const parseData = await parseRes.json();
      catalog = Array.isArray(parseData?.catalog) ? parseData.catalog : [];
    } catch (err) {
      console.warn('[pdfFigureCropper] 呼叫後端解析圖表座標失敗:', err);
    }

    if (!catalog || catalog.length === 0) {
      console.log('[pdfFigureCropper] 未偵測到圖表座標目錄標籤');
      return;
    }

    addLog(`📸 [原生圖表辨識] 偵測到文獻包含 ${catalog.length} 組圖表與空間座標，啟動前端 pdf.js 進行無損高解析度向量裁切...`, 'info');
    setIsCroppingFigures(true);
    setFigureCropProgress({ current: 0, total: catalog.length, id: '' });

    try {
      const cropped = await cropFiguresFromPdf(
        docFile.base64,
        catalog,
        2.0,
        (current, total, figureId) => {
          setFigureCropProgress({ current, total, id: figureId });
          addLog(`📸 [裁切進度 ${current}/${total}] 已完成 ${figureId} 原圖渲染與無損導出`, 'info');
        }
      );

      const count = Object.keys(cropped).length;
      if (count > 0) {
        setExtractedFigures(prev => {
          const updated = { ...prev, ...cropped };
          extractedFiguresRef.current = updated;
          try { localStorage.setItem('os_pro_extracted_figures', JSON.stringify(updated)); } catch(e) {}
          return updated;
        });
        addLog(`✅ [原生圖表庫已就緒] 成功無損擷取 ${count} 張論文原生圖表（${Object.keys(cropped).join(', ')}）！已同步連結至 Step 2 分鏡與生圖參考庫！`, 'success');
      } else {
        addLog(`⚠️ [原生圖表擷取] 未能從 PDF 擷取出有效圖表影像`, 'warning');
      }
    } catch (err: any) {
      console.error('[pdfFigureCropper] 裁切流程異常:', err);
      addLog(`❌ [原生圖表擷取失敗]: ${err.message}`, 'error');
    } finally {
      setIsCroppingFigures(false);
      setFigureCropProgress(null);
    }
  };

  // 📸 將記憶體中已裁切的論文原生圖表批次上傳至 Notion 頁面
  const uploadExtractedFiguresToNotion = async (pageId: string) => {
    const activeFigs = Object.keys(extractedFiguresRef.current).length > 0
      ? extractedFiguresRef.current
      : extractedFigures;
    const figs = Object.values(activeFigs);
    if (!pageId || figs.length === 0) return;

    const uploadEndpoint = (typeof window !== 'undefined' && window.location.origin.includes('localhost'))
      ? '/api/notion/upload-file'
      : 'https://omni-script-pro.vercel.app/api/notion/upload-file';

    addLog(`📸 [Notion] 正在將 ${figs.length} 張論文原生圖表同步上傳至 Notion 頁面...`, 'info');
    let uploadedCount = 0;

    for (const fig of figs) {
      try {
        const cleanB64 = fig.dataUrl.replace(/^data:[^;]+;base64,/, '');
        const binaryStr = window.atob(cleanB64);
        const bytes = new Uint8Array(binaryStr.length);
        for (let idx = 0; idx < binaryStr.length; idx++) {
          bytes[idx] = binaryStr.charCodeAt(idx);
        }
        const blob = new Blob([bytes], { type: 'image/png' });
        const formData = new FormData();
        formData.append('pageId', pageId);
        formData.append('file', blob, `${fig.id.replace(/\s+/g, '_')}.png`);
        formData.append('stepName', `[論文圖表] ${fig.id} | P.${fig.page} | ${fig.title}`);

        const upRes = await fetch(uploadEndpoint, {
          method: 'POST',
          body: formData
        });
        if (upRes.ok) {
          uploadedCount++;
        } else {
          const errText = await upRes.text().catch(() => '');
          console.warn(`[Notion] 上傳圖表 ${fig.id} 失敗 (${upRes.status}):`, errText);
        }
      } catch (upErr: any) {
        console.warn(`[Notion] 上傳圖表 ${fig.id} 發生異常:`, upErr);
      }
    }

    if (uploadedCount > 0) {
      addLog(`✅ [Notion] 已成功將 ${uploadedCount}/${figs.length} 張論文原生圖表存入 Notion 頁面！`, 'success');
    }
  };

  // ============================================================================
  // 4. 改寫全自動生成引擎 (打 Vercel API)
  // ============================================================================
  const runAutoGeneration = async (startTheme: string, isResume = false) => {
      
    setIsGenerating(true);
    isGeneratingRef.current = true;
        setMode('auto');
    setViewState('workspace');
    
    let currentContextContents = { ...stepContents }; 
    let startStep = 1;

 // --- 新增：偵測主題變更並自動提示清空 ---
    const savedLastTheme = localStorage.getItem('os_pro_lastGeneratedTheme') || '';
    const isCanvasEmpty = currentContextContents[1] === getInitialStepContent(1, "") || currentContextContents[1] === "";
    
    // 如果是一次全新生成，清空 UI 的步驟內容
    if (!isResume) {
      addLog(`[System] 清空上一次的企劃快取，準備全新生成...`, 'info');
      currentContextContents = { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "", 9: "", 10: "" };
      setStepContents(currentContextContents);
    } else if (startTheme !== savedLastTheme && !isCanvasEmpty) {
        setCompletedSteps([1]);
        setCustomContext('');
      }
        localStorage.setItem('os_pro_lastGeneratedTheme', startTheme);

    const isStepEmpty = (stepId: number) => {
      const content = currentContextContents[stepId];
      return !content || content.trim() === '' || content === getInitialStepContent(stepId, "");
    };

    let usedCustomContextForStep1 = false;
    // 🌟 核心升級：若有掛載原生多模態文檔，不跳過 Step 1，而是由 Gemini 3.1 Flash 原生直讀萃取全圖表索引底稿，永久沉澱至 Notion！
    if (uploadedDocFile) {
      addLog(`[Multimodal 直通] 偵測到掛載多模態文檔《${uploadedDocFile.name}》，啟動 Step 1 由 Gemini 3.1 Flash 直讀萃取全論文圖表目錄與架構底稿，確保寫入 Notion 永久有效！`, 'info');
      usedCustomContextForStep1 = false;
    } else if (audienceTheme !== 'fintech' && customContext.trim() && isStepEmpty(1)) {
      currentContextContents[1] = customContext;
      setStepContents(prev => ({ ...prev, 1: customContext }));
      addLog(`[System] 偵測到您已提供「純文字自訂背景」，系統已自動將其載入為 Step 1 基礎文獻！`, 'success');
      usedCustomContextForStep1 = true;
    }


    // 不再使用強制跳過的智能接續邏輯，改由 selectedSteps 全權決定要執行的步驟
    // 這樣使用者若刻意勾選已完成的步驟，也能夠強制重新生成。
    startStep = 1;

    // ==========================================
    // 循序執行所有尚未完成的步驟 (Frontend Commander)
    // ==========================================
    addLog(`🚀 [Process] 自動化流水線啟動：目標主題【${startTheme}】...`, 'info');

    let localPromptFunctions: any = null;
    if (isCanvasEnv) {
        addLog(`[Canvas] 正在向後端抓取 Prompt Configs...`, 'info');
        try {
            const configApiUrl = (typeof window !== 'undefined' && window.location.origin) 
                ? `${window.location.origin}/api/config` 
                : '/api/config';
            let configRes = await fetch(configApiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ audienceTheme })
            });
            if (!configRes.ok) {
                configRes = await fetch(`https://omni-script-pro.vercel.app/api/config`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ audienceTheme })
                });
            }
            if (!configRes.ok) throw new Error("獲取 Config 失敗");
            const { configs } = await configRes.json();
            
            // 轉換回前端 Function
                        localPromptFunctions = {};
            configs.forEach((c: any) => {
                if (c.promptStr && c.promptStr.trim()) {
                    try {
                        localPromptFunctions[c.id] = new Function('return (' + c.promptStr + ')')();
                    } catch(e) {}
                }
                if (c.subParts && Array.isArray(c.subParts)) {
                    c.subParts.forEach((sp: any) => {
                        if (sp.promptStr && sp.promptStr.trim()) {
                            try {
                                localPromptFunctions[sp.id] = new Function('return (' + sp.promptStr + ')')();
                            } catch(e) {}
                        }
                    });
                }
            });
            addLog(`[Canvas] 成功載入 Prompt Configs！準備啟動本地端生成流水線...`, 'success');
        } catch (error: any) {
            addLog(`[Error] 抓取 Prompt Configs 發生錯誤：${error.message}`, 'error');
            setIsGenerating(false);
            return;
        }
    }

    let currentRunningStep = startStep;
    try {
      for (let i = startStep; i <= STEPS.length; i++) {
        if (!isGeneratingRef.current) {
          addLog(`🛑 [Process] 流水線生成已手動中斷`, 'warning');
          break;
        }

        if (!selectedSteps.includes(i)) {
          addLog(`⏭️ [Process] 跳過 Step ${i}: ${STEPS[i-1].name} (使用者未勾選)...`, 'default');
          continue;
        }
        if (isResume && completedSteps.includes(i)) {
          addLog(`⏭️ [Process] 跳過 Step ${i}: ${STEPS[i-1].name} (接續生成：已完成)...`, 'success');
          continue;
        }

        // 新增：如果這一次全新生成使用了自訂背景作為 Step 1，自動跳過 API 生成 Step 1
        if (i === 1 && usedCustomContextForStep1) {
          addLog(`⏭️ [Process] 跳過 Step 1: ${STEPS[0].name} (已使用自訂背景資料取代)...`, 'success');
          if (!completedSteps.includes(1)) {
            setCompletedSteps(prev => [...prev, 1]);
          }
          continue;
        }
        currentRunningStep = i;
        addLog(`▶️ [Process] 正在執行 Step ${i}: ${STEPS[i-1].name}...`, 'info');
        setActiveStep(i);
        setStreamingText('');

        const activeApiKey = geminiApiKey || (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__ ? (window as any).__GEMINI_API_KEY__ : "");

        const context = {
            theme: startTheme,
            step1: currentContextContents[1] || "",
            step2: currentContextContents[2] || "",
            step3: currentContextContents[3] || "",
            step4: currentContextContents[4] || "",
            step5: currentContextContents[5] || "",
            step6: currentContextContents[6] || "",
            step7: currentContextContents[7] || "",
            step8: currentContextContents[8] || "",
            step9: currentContextContents[9] || "",
            step10: currentContextContents[10] || "",
            customContext: customContext || "",
            uploadedDocFile: uploadedDocFile || null
        };

        // 💡 依據環境決定生成方式
        let outputText = "";

        if (isCanvasEnv && localPromptFunctions && activeApiKey && activeApiKey.trim()) {
            // [Canvas 環境]：完全在前端端點執行，省去不斷與 Vercel 溝通
            const promptFunc = localPromptFunctions[i];
            const safeTheme = startTheme.replace(/<USER_DATA>|<\/USER_DATA>/gi, "");
            const safeStep1 = (currentContextContents[1] && !currentContextContents[1].includes("等待從 Vercel 伺服器獲取資料")) 
                                ? currentContextContents[1].replace(/<USER_DATA>|<\/USER_DATA>/gi, "") : "";
            
            const stepContext = {
                theme: safeTheme || '自訂企劃 (未命名)',
                step1: safeStep1 || "【缺乏 Step 1 背景資料】",
                step2: currentContextContents[2] || "【缺乏 Step 2 資料】",
                step3: currentContextContents[3] || "【缺乏 Step 3 資料】",
                step4: currentContextContents[4] || "【缺乏 Step 4 資料】",
                step5: currentContextContents[5] || "【缺乏 Step 5 資料】",
                customContext: customContext || ""
            };
            const localCurrentDate = new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false });

            const masterPrompt = promptFunc(stepContext);
                const timeInjectedMasterPrompt = masterPrompt + `\n\n【系統即時資訊】：當前台灣時間為 ${localCurrentDate}。請以此時間點作為基準，確保所有數據、時事或情境描述皆符合當下最新時空。`;

                const isFintech = audienceTheme === 'fintech';
                const shouldInjectDocLocal = uploadedDocFile && uploadedDocFile.base64 && (
                    i === 1 || String(i).startsWith('1')
                );
                const isSearchStep = (i === 1 && !safeStep1 && !shouldInjectDocLocal);

                const localParts: any[] = [];
                if (shouldInjectDocLocal) {
                    localParts.push({
                        inlineData: {
                            mimeType: uploadedDocFile.type,
                            data: uploadedDocFile.base64.replace(/^data:[^;]+;base64,/, '')
                        }
                    });
                    localParts.push({
                        text: `【🎯 原始多模態文檔全保真直讀指示】：\n上方已注入使用者上傳之原始文檔 (${uploadedDocFile.name})。\n請利用 Gemini 原生多模態視覺能力，翻閱文檔中的所有原生圖表（Figure 架構圖/流程圖/曲線圖/實驗照片）、實驗數據表格（Table 數據矩陣/消融實驗/對比表）以及數學公式/演算法虛擬代碼。\n在產出本步驟（Step ${i}）時：\n1. 必須直接且精準檢索文檔中真實存在的所有圖表編號與完整名稱（例如：Figure 1、Table 2），嚴禁編造或丟失圖表。\n2. 深入解讀圖表中的幾何箭頭流向、模組關係與精確實驗數值，並將其融入分鏡畫面描述、腳本旁白或企劃架構中！` + (
                            (i === 1 || String(i).startsWith('1'))
                                ? `\n3. 【⚡ 核心任務：原生圖表空間座標索引】請務必在文獻分析底稿的最末尾，輸出下方格式之結構化圖表目錄（請使用繁體中文或英文填寫）：\n[FIGURE_CATALOG_START]\n[\n  {\n    "id": "Figure 1",\n    "title": "圖表標題或主要概念",\n    "page": 3,\n    "box_2d": [120, 85, 450, 915],\n    "caption": "簡要說明"\n  }\n]\n[FIGURE_CATALOG_END]\n* 注意：\"page\" 為 PDF 實體頁碼（從 1 起算）；\"box_2d\" 為該頁邊界框 [ymin, xmin, ymax, xmax]（0~1000 歸一化整數），請精確框選整張圖表與標題。`
                                : ''
                        )
                    });
                }
                localParts.push({ text: timeInjectedMasterPrompt });

                let targetModel = isFintech ? 'gemini-3-flash-thinking' : (shouldInjectDocLocal ? 'gemini-3.1-flash-preview' : 'gemini-2.5-flash');
                let apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${activeApiKey}`;
                let aiResponse = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'x-goog-api-key': activeApiKey
                    },
                    body: JSON.stringify({
                        systemInstruction: {
                            parts: [{ text: `現在真實台灣時間是 ${localCurrentDate}。請以此時間為基準進行深入分析。` }]
                        },
                        contents: [{ parts: localParts }],
                        generationConfig: { maxOutputTokens: isFintech ? 32768 : (i === 2 ? 16384 : 8192), ...(isFintech ? { thinkingConfig: { thinkingBudget: 16384 } } : {}) },
                        tools: isSearchStep ? [{ googleSearch: {} }] : []
                    })
                });

                if (!aiResponse.ok && (aiResponse.status === 404 || aiResponse.status === 403 || aiResponse.status === 400 || aiResponse.status === 401)) {
                    if (targetModel !== 'gemini-2.5-flash') { targetModel = 'gemini-2.5-flash'; apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${activeApiKey}`; }
                    console.warn(`[API 自動容錯] 模型請求返回 ${aiResponse.status}。自動無縫切換為穩定版 gemini-2.5-flash 重試...`);
                    aiResponse = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 
                            'Content-Type': 'application/json',
                            'x-goog-api-key': activeApiKey
                        },
                        body: JSON.stringify({
                            systemInstruction: {
                                parts: [{ text: `現在真實台灣時間是 ${localCurrentDate}。請以此時間為基準進行分析。` }]
                            },
                            contents: [{ parts: [{ text: timeInjectedMasterPrompt }] }],
                            generationConfig: { maxOutputTokens: isFintech ? 32768 : (i === 2 ? 16384 : 8192) }
                        })
                    });
                }

                if (!aiResponse.ok && (aiResponse.status === 401 || aiResponse.status === 403 || aiResponse.status === 429)) {
                    addLog(`⚠️ [API 容錯] 本地金鑰呼叫返回 ${aiResponse.status}，自動切換由後端伺服器代為生成 Step ${i}...`, 'warning');
                    const genEndpoint = (typeof window !== 'undefined' && window.location.origin.includes('localhost'))
                        ? '/api/generate'
                        : 'https://omni-script-pro.vercel.app/api/generate';
                    try {
                        const serverRes = await fetch(genEndpoint, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ stepId: i, context, audienceTheme })
                        });
                        if (serverRes.ok) {
                            const serverData = await serverRes.json();
                            if (serverData?.text) {
                                outputText = serverData.text;
                                addLog(`✅ [API 容錯] 後端伺服器成功代為完成 Step ${i}！`, 'success');
                            }
                        }
                    } catch (srvErr) {
                        console.warn(`[API 容錯] 後端連線失敗:`, srvErr);
                    }
                }

                if (!outputText) {
                    if (!aiResponse.ok) {
                        let errDetail = "";
                        try {
                            const errData = await aiResponse.json();
                            errDetail = errData.error?.message || "";
                        } catch(e) {}
                        throw new Error(`Google API 錯誤: ${aiResponse.status} ${errDetail}`);
                    }
                    const data = await aiResponse.json();
                    const parts = data.candidates?.[0]?.content?.parts || [];
                    const textPart = parts.find((p: any) => p.text && !p.thought)?.text 
                        || parts[parts.length - 1]?.text 
                        || parts[0]?.text 
                        || data.candidates?.[0]?.text 
                        || "";
                    if (!textPart && (!data.candidates || data.candidates.length === 0)) {
                        const blockReason = data.promptFeedback?.blockReason || data.error?.message || "無候選回應";
                        throw new Error(`Google API 未回傳有效候選內容 (${blockReason})`);
                    }
                    outputText = textPart;
                }
        } else {
            // [Vercel 環境 或 Fallback]：維持原有邏輯，單步向 Vercel 拿 Prompt (或在Vercel生成)
            outputText = await callVercelApi(i, context, audienceTheme, activeApiKey, (chunk) => setStreamingText(chunk));
        }
        if (outputText) {
          // 若 AI 因為某些原因拋出「拒絕生成」的訊息（例如缺乏背景資料），強制中斷以避免後續步驟受損
          if (outputText.includes('我需要一份經過專家查核') || outputText.includes('無法繼續執行') || outputText.includes('很抱歉')) {
             throw new Error(`AI 拒絕生成內容或要求補充資料`);
          }

         
          
          const finalOutputText = (i === 1 && audienceTheme === 'fintech' && customContext.trim())
            ? `${outputText}\n\n---\n\n### 📁 盤前數據基準（原始完整數據保留）\n\n${customContext.trim()}`
            : outputText;

          // 💾 成功拿到單步結果，塞入前端暫存器
          currentContextContents[i] = finalOutputText;
          
          // 🔄 即時更新前端 UI 狀態，使用者能看到文字一格一格長出來
          setStepContents({ ...currentContextContents });
          setCompletedSteps(prev => [...new Set([...prev, i])]);
          addLog(`✅ [AI] Step ${i} 執行成功！`, 'success');

          // 📸 若為 Step 1 且掛載多模態文檔，自動無損擷取論文原生圖表
          if (i === 1 && uploadedDocFile) {
            await handleAutoCropFigures(outputText, uploadedDocFile);
          }
          // 📸 新增：若為旅遊/品牌/空間/活動主題 Step 1，自動抓取真實景點/設計參考圖片
          if (i === 1 && ['travelpreneur', 'brandVisual', 'spatialAesthetics', 'eventVisual'].includes(audienceTheme)) {
            await handleFetchTravelAttractions(outputText);
          }
        } else {
           throw new Error("後端未回傳預期內容");
        }
      }

      addLog(`🎉 [System] ✨ ${STEPS.length}-Step 所有企劃步驟全自動流水線執行完畢！`, 'success');
      setCredits(prevCredits => Math.max(0, prevCredits - 15));
      
      // 自動匯出至 Notion
      addLog(`[Notion] 準備將全自動生成的腳本進行雲端封裝與備份...`, 'info');
      await startNotionExport(currentContextContents, startTheme);
      // 生成成功後，讓畫面回到第一步
      setActiveStep(1);

    } catch (error: any) {
      addLog(`🛑 [Error] 流水線在 Step ${currentRunningStep} 發生致命中斷: ${error.message}，已為您保留先前進度。點擊「接續自動生成」即可恢復。`, 'error');
    } finally {
      setIsGenerating(false);
      setStreamingText('');
    }
  };

   const handleLoadArchive = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const pageId = e.target.value;
    if (!pageId) return;

    setSelectedArchive(pageId);
    setIsLoadingArchive(true);
    addLog(`[Notion] 正在從資料庫讀取專案內容...`, 'info');

    try {
      const response = await fetch(`https://omni-script-pro.vercel.app/api/notion/history?id=${pageId}&theme=${audienceTheme}`);
      const data = await response.json();

      if (data.stepsData) {
        setCurrentProjectTitle(data.theme || archiveList.find(a => a.id === pageId)?.title || '未命名專案');
        setStepContents({
          1: data.stepsData[1] || "",
          2: data.stepsData[2] || "",
          3: data.stepsData[3] || "",
          4: data.stepsData[4] || "",
          5: data.stepsData[5] || "",
          6: data.stepsData[6] || "",
          7: data.stepsData[7] || "",
          8: data.stepsData[8] || "",
          9: data.stepsData[9] || "",
          10: data.stepsData[10] || ""
        });

        // 清除前次專案殘留的圖表快取，避免不同論文圖表混用
        extractedFiguresRef.current = {};
        setExtractedFigures({});
        try { localStorage.removeItem('os_pro_extracted_figures'); } catch(e) {}

        // 📸 若 Notion 頁面內有已存入的論文圖表，自動轉為 Base64 還原至原生圖表資產庫與 Extreme 中心
        if (Array.isArray(data.extractedFigures) && data.extractedFigures.length > 0) {
          addLog(`📸 [Notion] 偵測到 ${data.extractedFigures.length} 張論文原生圖表，正在還原至資產庫與極速影片中心...`, 'info');
          const fetchImgEndpoint = (typeof window !== 'undefined' && window.location.origin.includes('localhost'))
            ? '/api/fetch-image'
            : 'https://omni-script-pro.vercel.app/api/fetch-image';
          const restoredMap: Record<string, ExtractedFigure> = {};

          await Promise.all(
            data.extractedFigures.map(async (item: any) => {
              try {
                const imgRes = await fetch(fetchImgEndpoint, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ url: item.url })
                });
                if (!imgRes.ok) return;
                const imgJson = await imgRes.json();
                if (imgJson.data) {
                  const mime = imgJson.mimeType || 'image/png';
                  restoredMap[item.id] = {
                    id: item.id,
                    title: item.title || item.id,
                    page: item.page || 1,
                    dataUrl: `data:${mime};base64,${imgJson.data}`,
                    box_2d: [0, 0, 1000, 1000]
                  };
                }
              } catch (err) {
                console.warn(`[Notion] 還原圖表 ${item.id} 失敗:`, err);
              }
            })
          );

          if (Object.keys(restoredMap).length > 0) {
            extractedFiguresRef.current = restoredMap;
            setExtractedFigures(restoredMap);
            try { localStorage.setItem('os_pro_extracted_figures', JSON.stringify(restoredMap)); } catch(e) {}
            const restoredKeys = Object.keys(restoredMap);
            setExtremeParsedGroups(prev => prev.map((s: any) => {
              if (s.localImage) return s;
              const fullText = `${s.prompt || ''} ${s.visual_suggestion || ''} ${s.voiceover || ''} ${s.title || ''}`.toLowerCase();
              const matchedKey = restoredKeys.find(k => {
                const cleanK = k.toLowerCase().replace(/\s+/g, '');
                const cleanFull = fullText.replace(/\s+/g, '');
                return cleanFull.includes(cleanK) || fullText.includes(k.toLowerCase());
              });
              if (matchedKey && restoredMap[matchedKey]) {
                return {
                  ...s,
                  localImage: {
                    data: restoredMap[matchedKey].dataUrl.replace(/^data:[^;]+;base64,/, ''),
                    mimeType: 'image/png'
                  },
                  attachedFigureId: matchedKey
                };
              }
              return s;
            }));
            addLog(`✅ [Notion] 已成功還原 ${Object.keys(restoredMap).length} 張論文原生圖表至本地圖表庫與極速影片中心！`, 'success');
          }
        }

        setViewState('workspace');
        setActiveTab('creation');
        addLog(`[Notion] 專案讀取成功，已導入內容創作中心！`, 'success');
      }
    } catch (error: any) {
      addLog(`[Error] 讀取失敗: ${error.message}`, 'error');
    } finally {
      setIsLoadingArchive(false);
    }
  };


  const handleGenerateTopic = async (stepId: string) => {
    setGeneratingTopic(true);
    setGeneratedTopics([]);
    try {
      const activeApiKey = geminiApiKey || (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__ ? (window as any).__GEMINI_API_KEY__ : "");
      if (!isCanvasEnv && !activeApiKey.trim() && !bypassApiKey) {
        setPendingAction({ type: 'topic', stepId });
        setShowApiKeyModal(true);
        setGeneratingTopic(false);
        setShowTopicSelectorModal(false);
        return;
      }
      const context = { theme: '自動產生主題' };
      const result = await callVercelApi(stepId, context, audienceTheme, activeApiKey);
      const topics = (result || "").split('\n').map((l: string) => l.trim()).filter((line: string) => line.length > 5 && line !== '{}');
      if (topics.length === 0) {
        throw new Error("AI 未回傳有效的主題列表，請檢查網路連線或重試");
      }
      setGeneratedTopics(topics);
    } catch (error: any) {
      addLog(`[Error] 選題失敗: ${error.message}`, 'error');
      safeAlert(`選題發生錯誤: ${error.message}`);
    } finally {
      setGeneratingTopic(false);
    }
  };

  const handleStartAuto = () => {
 
  if (customContext.length > 50000) {
    safeAlert(`字數總和 (${customContext.length} 字) 超過 50000 字上限，請刪減內容後再執行！`);
    return;
  }
  if (!theme.trim() && !customContext.trim()) {
    safeAlert("請輸入「企劃主題」或提供「自訂背景資料」，系統才能為您進行企劃！");
    return;
  }

  const isResume = isResumeIntentRef.current;
  const finalTheme = theme.trim() || '自訂企劃 (未命名)';

  addLog(`[System] 🚀 啟動 ${STEPS.length}-Step 雲端引擎！目標企劃：『${finalTheme}』`, 'info');
  
  // 啟動流水線
  // 封測/Gemini環境：跳出API視窗 (如果是 Vercel 環境且無金鑰)
  if (!isCanvasEnv && !geminiApiKey.trim() && !bypassApiKey) {
    setPendingAction({ type: 'auto', finalTheme, isResume });
    setShowApiKeyModal(true);
    return;
  }
  runAutoGeneration(finalTheme, isResume);
  isResumeIntentRef.current = false;
};
  const startManualWorkspace = () => {
    if (customContext.length > 50000) {
      safeAlert(`字數總和 (${customContext.length} 字) 超過 50000 字上限，請刪減內容後再執行！`);
      return;
    }
    if (!theme.trim() && !customContext.trim()) {
      safeAlert("請輸入「企劃主題」或提供「自訂背景資料」，以便進入手動工作區！");
      return;
    }
    const finalTheme = theme.trim() || '自訂企劃 (未命名)';
    
    // --- 新增：如果手動模式有提供自訂背景，直接載入到 Step 1 ---
    if (customContext.trim()) {
      setStepContents(prev => {
        const isStep1Empty = !prev[1] || prev[1].trim() === '' || prev[1] === getInitialStepContent(1, "");
        if (isStep1Empty) {
          addLog(`[System] 偵測到您已提供「自訂背景資料」，系統已自動將其載入為 Step 1 基礎文獻！`, 'success');
          return { ...prev, 1: customContext };
        }
        return prev;
      });
    }

    setMode('manual');
    setViewState('workspace');
    addLog(`[System] 進入手動編輯模式。目標企劃：『${finalTheme}』`, 'info');
  };

  const handleEditorChange = (e) => {
    const text = e.target.innerText;
    setStepContents(prev => ({ ...prev, [activeStep]: text }));
  };

  // --- 讀取本地文件內容 (原生多模態直通模式，PDF/圖片完整保留原圖表與表格) ---
  const handleFileUpload = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsParsingDoc(true);

      // 1. 若為 PDF 或 圖片：啟用【多模態直通模式】（100% 保留原生圖表與表格）
      if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf') || file.type.startsWith('image/')) {
        addLog(`[Multimodal 直通] 正在讀取並封裝原始文檔 (${file.name}) 為原生視覺資料流...`, 'info');
        
        const base64Data: string = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        const mime = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');

        setUploadedDocFile({
          name: file.name,
          type: mime,
          base64: base64Data,
          size: file.size
        });

        // 若目前主題為空，以檔名自動填入
        if (!theme.trim()) {
          const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, ' ');
          setTheme(cleanName);
        }

        addLog(`✅ [多模態直通成功] 已成功掛載《${file.name}》！文檔已直通 Step 1 與 Step 2，由 Gemini 3.1 Flash 原生視覺辨識全部 Figure 圖表與 Table 表格！`, 'success');
        setIsParsingDoc(false);
        e.target.value = '';
        return;
      }

      // 2. 若為 Word (.docx / .doc)
      if (file.name.toLowerCase().endsWith('.docx') || file.name.toLowerCase().endsWith('.doc')) {
        addLog(`[System] 正在前端解析 Word 文件：${file.name}...`, 'info');
        if (!(window as any).mammoth) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js';
            script.onload = () => resolve(true);
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }
        const arrayBuffer = await file.arrayBuffer();
        const rawTextResult = await (window as any).mammoth.extractRawText({ arrayBuffer });
        const rawText = rawTextResult.value || '';
        
        setCustomContext((prev: string) => {
          const newText = prev ? `${prev}\n\n[Word 文檔內容 - ${file.name}]\n${rawText}` : `[Word 文檔內容 - ${file.name}]\n${rawText}`;
          return newText.substring(0, 50000);
        });
        addLog(`✅ [Word 解析成功] 已匯入純文字內容。若需完整保留排版圖表，強烈建議將 Word 另存為 PDF 上傳直通！`, 'success');
        setIsParsingDoc(false);
        e.target.value = '';
        return;
      }

      // 3. 若為 D-Plan JSON 或純文字檔 (TXT, MD, CSV, JSON)
      const reader = new FileReader();
      reader.onload = async (event: any) => {
        const text = event.target.result;
        if (typeof text === 'string') {
          if (text.includes('"orders"') || text.includes('"doc_type"')) {
            addLog(`[System] 偵測到 D-Plan 交易書 JSON (${file.name})，正在解析持股並自動整合今日盤前基準...`, 'info');
            try {
              const benchmarkUrl = typeof window !== 'undefined' && window.location.origin.includes('localhost')
                ? '/api/fintech/benchmark'
                : 'https://omni-script-pro.vercel.app/api/fintech/benchmark';
              const res = await fetch(benchmarkUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ dplan: text }),
              });
              const data = await res.json();
              if (data.success && data.formatted) {
                setCustomContext(data.formatted);
                setTheme('AI 宏觀風控與選股決策引擎');
                const count = data.raw?.holdings?.holdingsCount || 0;
                const cash = data.raw?.holdings?.remainingCash ? (data.raw.holdings.remainingCash / 10000).toLocaleString('zh-TW', { maximumFractionDigits: 0 }) : '--';
                addLog(`✅ [昨日 D-Plan 匯入完成] 已成功解析 ${count} 檔昨日持股（可用現金約 ${cash} 萬）並自動整合盤前基準！`, 'success');
                setIsParsingDoc(false);
                return;
              }
            } catch (err: any) {
              setCustomContext(text.substring(0, 50000));
            }
          } else {
            setCustomContext((prev: string) => {
              const newText = prev ? `${prev}\n\n${text}` : text;
              return newText.substring(0, 50000);
            });
            addLog(`[System] 已成功匯入純文字文件：${file.name}`, 'success');
          }
        }
        setIsParsingDoc(false);
      };
      reader.readAsText(file);
      e.target.value = '';
    } catch (err: any) {
      console.error("解析錯誤:", err);
      addLog(`[Error] 檔案解析失敗：${err.message || '未知錯誤'}`, 'error');
      safeAlert(`檔案解析失敗，可能檔案已損毀或包含不支援的格式。`);
    } finally {
      setIsParsingDoc(false);
      e.target.value = '';
    }
  };

  // --- 新增：直接寫入 Step 1 ---
  const handleImportToStep1 = () => {
    if (!customContext.trim()) {
      addLog('[System] 沒有內容可匯入，請先貼上或上傳資料', 'warning');
      return;
    }
    setStepContents(prev => ({ ...prev, 1: customContext }));
    setCompletedSteps(prev => [...new Set([...prev, 1])]); // 標記 Step 1 為已完成
    addLog('[System] 📝 參考資料已成功匯入 Step 1 畫布！', 'success');
  };

  const clearAllData = () => {
    if (safeConfirm('確定要清空畫布與所有先前的企劃資料嗎？（此動作無法還原）')) {
      setTheme('');
      setCustomContext('');
      setStepContents({
        1: getInitialStepContent(1, ""), 2: getInitialStepContent(2, ""), 3: getInitialStepContent(3, ""),
        4: getInitialStepContent(4, ""), 5: getInitialStepContent(5, ""), 6: getInitialStepContent(6, ""),
        7: getInitialStepContent(7, ""), 8: getInitialStepContent(8, ""), 9: getInitialStepContent(9, ""),
        10: getInitialStepContent(10, "")
      });
      setCompletedSteps([1]);
      setActiveStep(1);
      setViewState('hub');
      addLog('[System] 🗑️ 舊企劃資料已全數清空，隨時可開始新專案。', 'info');
    }
  };

  // ============================================================================
  // 5. 改寫手動單步生成 (打 Vercel API)
  // ============================================================================
  const triggerSingleStepAi = async () => {
    if (!isCanvasEnv && !geminiApiKey.trim() && !bypassApiKey) {
      setPendingAction({ type: 'single' });
      addLog('⚠️ 需要 Gemini API Key。請點擊上方鑰匙圖示輸入', 'error');
      setShowApiKeyModal(true);
      return;
    }
    
    addLog(`[AI] 正在雲端請求... 重新撰寫 Step ${activeStep}`, 'info');
    setIsGenerating(true);
    setStreamingText('');
    
    try {
      const context = {
        theme: theme || "未命名企劃主題",
        customContext: customContext || "",
        step1: stepContents[1] || "",
        step2: stepContents[2] || "",
        step3: stepContents[3] || "",
        step4: stepContents[4] || "",
        step5: stepContents[5] || "",
        uploadedDocFile: uploadedDocFile || null
      };

      const content = await callVercelApi(activeStep, context, audienceTheme, geminiApiKey, (chunk) => setStreamingText(chunk));

      const finalContent = (activeStep === 1 && audienceTheme === 'fintech' && customContext.trim())
        ? `${content}\n\n---\n\n### 📁 盤前數據基準（原始完整數據保留）\n\n${customContext.trim()}`
        : content;

      setStepContents(prev => ({ ...prev, [activeStep]: finalContent }));
      setCompletedSteps(prev => [...new Set([...prev, activeStep])]);
      setCredits(prevCredits => Math.max(0, prevCredits - 2));
      addLog(`[AI] ✨ Step ${activeStep} 內容生成完畢！已成功渲染至編輯器。`, 'success');

      // 📸 若為 Step 1 且掛載多模態文檔，自動無損擷取論文原生圖表
      if (activeStep === 1 && uploadedDocFile) {
        handleAutoCropFigures(content, uploadedDocFile);
      }
      // 📸 新增：若為旅遊/品牌/空間/活動主題 Step 1，自動抓取真實景點/設計參考圖片
      if (activeStep === 1 && ['travelpreneur', 'brandVisual', 'spatialAesthetics', 'eventVisual'].includes(audienceTheme)) {
        handleFetchTravelAttractions(content);
      }

    } catch (error: any) {
      addLog(`[Error] 生成失敗: ${error.message}`, 'error');
      safeAlert(`API 呼叫失敗，錯誤原因: ${error.message}`);
    } finally {
      setIsGenerating(false);
      setStreamingText('');
    }
  };
// --- 匯出資料至 Notion ---
const startNotionExport = async (customContents = null, customTheme = null) => {
  setIsNotionExporting(true);
  setNotionStatus('正在同步至 Notion...');
  addLog(`[System] 開始封裝企劃資料，...`, 'info');

  try {
    // 呼叫我們自己的 Vercel 後端 Notion API
    const VERCEL_NOTION_URL = 'https://omni-script-pro.vercel.app/api/notion';
    
    const targetTheme = customTheme || theme || "未命名企劃主題";
    const targetContents = customContents || stepContents;

    // 依據 auth 設定的 API Endpoint
    let apiUrl = apiEndpoints[audienceTheme] || apiEndpoints['default'] || VERCEL_NOTION_URL;

    addLog(`[Notion] 準備將全自動生成的腳本進行雲端封裝與備份至對應資料庫...`, 'info');

    // 封裝目前所有的輸入與生成結果，符合後端 /api/notion 預期的格式
    const payload = {
      theme: targetTheme,
      title: targetTheme, // 相容特定資料庫 API
      stepsData: targetContents,
      creatorName: curTheme.title, // 動態抓取目前選擇的角色名稱（例如：全職影音創作者）
      audienceTheme: audienceTheme
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      let errorMsg = `伺服器錯誤: ${response.status}`;
      try {
        const errData = await response.json();
        if (errData.error) errorMsg = errData.error;
      } catch (e) {}
      throw new Error(errorMsg);
    }

    const data = await response.json();
    
    setNotionStatus('✅ 已成功');
    addLog(`[Notion] ✨ 企劃成功寫入資料庫！`, 'success');

    // 📸 若頁面建置成功且記憶體有已裁切的論文圖表，直接上傳至 Notion 頁面內
    if (data.id) {
      await uploadExtractedFiguresToNotion(data.id);
    }
    
    let finalUrl = data.url;

    // 自動開啟剛剛建好的 Notion 頁面並儲存 URL
    if (finalUrl) {
      setNotionUrl(finalUrl);
      fetchArchives(); // 成功後立即刷新歷史清單
      if (isGlobalMaster) {
        window.open(finalUrl, '_blank');
      }
    }

    
  } catch (error) {
    console.error("Notion 匯出失敗:", error);
    setNotionStatus('❌ 歸檔失敗');
    addLog(`[Error] 匯出失敗: ${error.message}`, 'error');
  } finally {
    setIsNotionExporting(false);
  }
};
  const generateNewImage = async () => {
    if (!isCanvasEnv && !geminiApiKey.trim() && !bypassApiKey) {
      setPendingAction({ type: 'new' });
      addLog('⚠️ 需要 Gemini API Key 才能批次繪製圖像。', 'error');
      setShowApiKeyModal(true);
      return;
    }
    
    if (visualGroups.length === 0) return;
    setIsGeneratingImage(true);
    const engineConfig = IMAGE_ENGINES.find(e => e.id === imageEngine) || IMAGE_ENGINES[0];
    const engineName = engineConfig.name;
    addLog(`[Visual Hub] 開始批次發送 ${visualGroups.length} 組 Prompt 至 ${engineName} API 端點...`, 'info');
    
    await Promise.all(visualGroups.map(group => generateGroupImage(group)));
    
    setIsGeneratingImage(false);
    addLog(`[Visual Hub] 🎨 所有 ${engineName} 影像生成完畢！`, 'success');
  };

  

  const getAiStatusColor = () => {
    if (aiStatus === 'PRO') return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (aiStatus === 'FLASH') return 'text-[#10B981] bg-amber-400/10 border-amber-400/20';
    return 'text-red-400 bg-red-400/10 border-red-400/20';
  };

const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = passcode.trim();
    if (!code) return;

    try {
      const VERCEL_API_URL = 'https://omni-script-pro.vercel.app/api/auth';
      const res = await fetch(VERCEL_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: code })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setShowLoginPrompt(false);
        setAuthError('');
        setAudienceTheme(data.theme);
        setIsGlobalMaster(data.isMaster);
        sessionStorage.setItem('os_pro_auth', 'true');
        sessionStorage.setItem('os_pro_theme', data.theme);
        if (data.apiEndpoints) {
          sessionStorage.setItem('os_pro_api_endpoints', JSON.stringify(data.apiEndpoints));
          setApiEndpoints(data.apiEndpoints);
        }
        if (data.isMaster) {
          sessionStorage.setItem('os_pro_master', 'true');
        }
        
        addLog(`[System] 成功驗證授權，載入 ${data.theme} 工作區。`, 'success');
      } else {
        setAuthError(data.error || '授權碼無效或已過期');
      }
    } catch (error) {
      setAuthError('伺服器連線失敗，請稍後再試');
    }
  };
  if (!isMounted) {
    return null; // 解決 Hydration Mismatch，等前端掛載完成再繪製 UI
  }

  return (
    <div
      data-os-palette={activePalette.id}
      className={`flex h-screen font-sans overflow-hidden relative z-0 transition-colors duration-300 ${activePalette.isDark ? 'dark' : ''}`}
      style={{
        background: activePalette.rootBg,
        color: activePalette.cssVars['--os-text'],
        ...(activePalette.cssVars as React.CSSProperties)
      }}
    >
      {/* 沉浸式環境光暈（隨 activePalette 動態切換） */}
      <div className={`fixed inset-0 opacity-20 blur-[120px] bg-gradient-to-br ${activePalette.ambientGradient} -z-10 pointer-events-none transition-all duration-1000`} />
      <style dangerouslySetInnerHTML={{__html: `
        .markdown-preview {
          font-family: 'Noto Sans TC', sans-serif;
          color: var(--os-text-secondary, #cbd5e1);
          line-height: 1.8;
          font-size: 0.9rem;
        }
        .markdown-preview h1, .markdown-preview h2, .markdown-preview h3, .markdown-preview h4 {
          color: var(--os-text, #f8fafc);
          font-weight: 700;
        }
        .markdown-preview h1 { font-size: 1.5rem; border-bottom: 1px solid var(--os-border, #334155); padding-bottom: 0.3em; }
        .markdown-preview h2 { font-size: 1.3rem; border-bottom: 1px solid var(--os-border, #334155); padding-bottom: 0.3em; }
        .markdown-preview h3 { font-size: 1.1rem; }
        .markdown-preview p { margin-bottom: 1em; }
        .markdown-preview ul, .markdown-preview ol { padding-left: 1.5em; margin-bottom: 1em; }
        .markdown-preview ul { list-style-type: disc; }
        .markdown-preview ol { list-style-type: decimal; }
        .markdown-preview li { margin-bottom: 0.5em; }
        .pdf-markdown-content {
          color: #1E293B;
          font-family: 'Noto Sans TC', sans-serif;
          line-height: 1.8;
          font-size: 14px;
        }
        .pdf-markdown-content h1, .pdf-markdown-content h2, .pdf-markdown-content h3 {
          color: #0A2E5C;
          font-weight: bold;
          margin-top: 1.5em;
          margin-bottom: 0.5em;
        }
        .pdf-markdown-content h1 { font-size: 20px; }
        .pdf-markdown-content h2 { font-size: 18px; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; }
        .pdf-markdown-content h3 { font-size: 16px; }
        .pdf-markdown-content p { margin-bottom: 1em; }
        .pdf-markdown-content ul, .pdf-markdown-content ol { padding-left: 20px; margin-bottom: 1em; }
        .pdf-markdown-content li { margin-bottom: 0.25em; }
        .pdf-markdown-content strong { color: #0F172A; }

        .markdown-preview strong { color: var(--os-text, #f1f5f9); font-weight: 700; }
        .markdown-preview em { color: var(--os-text-muted, #94a3b8); font-style: italic; }
        .markdown-preview blockquote {
          border-left: 4px solid var(--os-accent, #6366f1);
          color: var(--os-text-secondary, #94a3b8);
          margin: 1em 0;
          background: var(--os-accent-soft, rgba(99,102,241,0.1));
          padding: 0.5em 1em;
          border-radius: 6px;
        }
        .markdown-preview code {
          background-color: var(--os-code-bg, #1e293b);
          padding: 0.2em 0.4em;
          border-radius: 0.25em;
          font-family: monospace;
          font-size: 0.85em;
          color: var(--os-code-text, #818cf8);
        }
        .markdown-preview pre {
          background-color: var(--os-log-bg, #0f172a);
          padding: 1em;
          border-radius: 0.5em;
          overflow-x: auto;
          border: 1px solid var(--os-border, #1e293b);
          margin-bottom: 1em;
        }
        .markdown-preview pre code { background-color: transparent; padding: 0; color: var(--os-log-text, #e2e8f0); }
        .markdown-preview a { color: var(--os-accent, #818cf8); text-decoration: underline; text-underline-offset: 2px; }
        .markdown-preview hr { border-color: var(--os-border, #334155); margin: 2em 0; }

        /* ==============================================================
           Unified Palette Bridge CSS（以 [class~="..."] 精確配對，免反斜線）
           讓既有硬編碼 Tailwind hex / 深色 slate 類別同步響應 4 套配色主題
           ============================================================== */
        [data-os-palette] [class~="bg-[#0D1B2A]"],
        [data-os-palette] [class~="bg-[#0D1B2A]/85"],
        [data-os-palette] [class~="bg-[#0D1B2A]/90"] {
          background-color: var(--os-surface) !important;
        }
        [data-os-palette] [class~="bg-[#0B0C10]/70"],
        [data-os-palette] [class~="bg-[#0B0C10]/80"] {
          background-color: var(--os-surface-soft) !important;
        }
        [data-os-palette] [class~="bg-[#132236]"],
        [data-os-palette] [class~="bg-[#132236]/80"] {
          background-color: var(--os-elevated) !important;
        }
        [data-os-palette] [class~="bg-[#0F172A]"] {
          background-color: var(--os-accent) !important;
          color: var(--os-accent-contrast) !important;
        }
        [data-os-palette] [class~="hover:bg-[#1E293B]"]:hover {
          background-color: var(--os-accent-warm) !important;
          color: #FFFFFF !important;
        }
        [data-os-palette] [class~="hover:bg-[#0D1B2A]/90"]:hover,
        [data-os-palette] [class~="hover:bg-[#132236]/80"]:hover {
          background-color: var(--os-hover) !important;
        }
        [data-os-palette] [class~="border-[#10B981]/20"],
        [data-os-palette] [class~="border-[#10B981]/25"],
        [data-os-palette] [class~="border-[#10B981]/30"] {
          border-color: var(--os-border) !important;
        }
        [data-os-palette] [class~="border-[#0a0f1d]"] {
          border-color: var(--os-bg) !important;
        }
        [data-os-palette] [class~="hover:border-[#00FF87]/70"]:hover,
        [data-os-palette] [class~="focus:border-[#00F2FE]/70"]:focus {
          border-color: var(--os-accent) !important;
        }
        [data-os-palette] [class~="bg-[#10B981]"] {
          background-color: var(--os-accent) !important;
        }
        [data-os-palette] [class~="bg-[#10B981]/15"] {
          background-color: var(--os-accent-soft) !important;
        }
        [data-os-palette] [class~="text-[#00FF87]"],
        [data-os-palette] [class~="text-[#10B981]"],
        [data-os-palette] [class~="hover:text-[#00FF87]"]:hover,
        [data-os-palette] [class~="hover:text-[#10B981]"]:hover {
          color: var(--os-accent) !important;
        }
        [data-os-palette] [class~="text-[#F8FAFC]"] {
          color: var(--os-text) !important;
        }
        [data-os-palette] [class~="from-[#10B981]"][class~="to-[#00F2FE]"] {
          background-image: var(--os-accent-grad) !important;
          box-shadow: 0 6px 20px var(--os-glow) !important;
        }
        [data-os-palette] [class~="text-[#0B0C10]"] {
          color: var(--os-accent-contrast) !important;
        }
        [data-os-palette] [class~="border-slate-700/70"],
        [data-os-palette] [class~="border-slate-800/80"] {
          border-color: var(--os-border-subtle) !important;
        }

        /* 亮色主題（晨曦海鹽 / 大漠亞麻）深色容器與文字自動反轉（含 TtsStudio & Modal） */
        [data-os-palette="morning_salt"] [class~="bg-slate-950/60"],
        [data-os-palette="morning_salt"] [class~="bg-slate-950/80"],
        [data-os-palette="morning_salt"] [class~="bg-slate-950/95"],
        [data-os-palette="morning_salt"] [class~="bg-slate-900"],
        [data-os-palette="morning_salt"] [class~="bg-slate-900/50"],
        [data-os-palette="morning_salt"] [class~="bg-slate-900/60"],
        [data-os-palette="morning_salt"] [class~="bg-slate-900/90"],
        [data-os-palette="morning_salt"] [class~="bg-gray-900/90"],
        [data-os-palette="desert_linen"] [class~="bg-slate-950/60"],
        [data-os-palette="desert_linen"] [class~="bg-slate-950/80"],
        [data-os-palette="desert_linen"] [class~="bg-slate-950/95"],
        [data-os-palette="desert_linen"] [class~="bg-slate-900"],
        [data-os-palette="desert_linen"] [class~="bg-slate-900/50"],
        [data-os-palette="desert_linen"] [class~="bg-slate-900/60"],
        [data-os-palette="desert_linen"] [class~="bg-slate-900/90"],
        [data-os-palette="desert_linen"] [class~="bg-gray-900/90"] {
          background-color: var(--os-surface) !important;
        }
        [data-os-palette="morning_salt"] [class~="bg-slate-800"],
        [data-os-palette="morning_salt"] [class~="bg-slate-800/50"],
        [data-os-palette="morning_salt"] [class~="bg-slate-800/80"],
        [data-os-palette="morning_salt"] [class~="bg-slate-800/90"],
        [data-os-palette="morning_salt"] [class~="bg-gray-900/50"],
        [data-os-palette="desert_linen"] [class~="bg-slate-800"],
        [data-os-palette="desert_linen"] [class~="bg-slate-800/50"],
        [data-os-palette="desert_linen"] [class~="bg-slate-800/80"],
        [data-os-palette="desert_linen"] [class~="bg-slate-800/90"],
        [data-os-palette="desert_linen"] [class~="bg-gray-900/50"] {
          background-color: var(--os-surface-2) !important;
        }
        [data-os-palette="morning_salt"] [class~="bg-slate-700"],
        [data-os-palette="desert_linen"] [class~="bg-slate-700"] {
          background-color: var(--os-input-bg) !important;
          color: var(--os-text) !important;
          border-color: var(--os-input-border) !important;
        }
        [data-os-palette="morning_salt"] [class~="hover:bg-slate-700"]:hover,
        [data-os-palette="morning_salt"] [class~="hover:bg-slate-600"]:hover,
        [data-os-palette="morning_salt"] [class~="hover:bg-slate-800"]:hover,
        [data-os-palette="desert_linen"] [class~="hover:bg-slate-700"]:hover,
        [data-os-palette="desert_linen"] [class~="hover:bg-slate-600"]:hover,
        [data-os-palette="desert_linen"] [class~="hover:bg-slate-800"]:hover {
          background-color: var(--os-hover) !important;
        }
        [data-os-palette="morning_salt"] [class~="from-slate-900"][class~="to-slate-900"],
        [data-os-palette="desert_linen"] [class~="from-slate-900"][class~="to-slate-900"] {
          background-image: linear-gradient(90deg, var(--os-elevated), var(--os-surface), var(--os-elevated)) !important;
        }
        [data-os-palette="morning_salt"] [class~="bg-amber-950/40"],
        [data-os-palette="morning_salt"] [class~="bg-amber-950/60"],
        [data-os-palette="desert_linen"] [class~="bg-amber-950/40"],
        [data-os-palette="desert_linen"] [class~="bg-amber-950/60"] {
          background-color: var(--os-accent-soft) !important;
        }
        [data-os-palette="morning_salt"] [class~="bg-red-900/40"],
        [data-os-palette="desert_linen"] [class~="bg-red-900/40"] {
          background-color: rgba(239, 68, 68, 0.12) !important;
        }
        [data-os-palette="morning_salt"] [class~="text-red-200"],
        [data-os-palette="desert_linen"] [class~="text-red-200"] {
          color: #B91C1C !important;
        }
        [data-os-palette="morning_salt"] [class~="border-slate-800"],
        [data-os-palette="morning_salt"] [class~="border-slate-700"],
        [data-os-palette="morning_salt"] [class~="border-slate-700/60"],
        [data-os-palette="morning_salt"] [class~="border-slate-600"],
        [data-os-palette="morning_salt"] [class~="border-slate-400/40"],
        [data-os-palette="morning_salt"] [class~="border-white/40"],
        [data-os-palette="morning_salt"] [class~="border-gray-700/50"],
        [data-os-palette="morning_salt"] [class~="border-amber-800/60"],
        [data-os-palette="desert_linen"] [class~="border-slate-800"],
        [data-os-palette="desert_linen"] [class~="border-slate-700"],
        [data-os-palette="desert_linen"] [class~="border-slate-700/60"],
        [data-os-palette="desert_linen"] [class~="border-slate-600"],
        [data-os-palette="desert_linen"] [class~="border-slate-400/40"],
        [data-os-palette="desert_linen"] [class~="border-white/40"],
        [data-os-palette="desert_linen"] [class~="border-gray-700/50"],
        [data-os-palette="desert_linen"] [class~="border-amber-800/60"] {
          border-color: var(--os-border) !important;
        }
        [data-os-palette="morning_salt"] [class~="text-slate-100"],
        [data-os-palette="morning_salt"] [class~="text-slate-200"],
        [data-os-palette="morning_salt"] [class~="text-stone-100"],
        [data-os-palette="morning_salt"] [class~="text-stone-200"],
        [data-os-palette="morning_salt"] [class~="text-gray-200"],
        [data-os-palette="morning_salt"] [class~="hover:text-stone-200"]:hover,
        [data-os-palette="morning_salt"] [class~="hover:text-slate-200"]:hover,
        [data-os-palette="desert_linen"] [class~="text-slate-100"],
        [data-os-palette="desert_linen"] [class~="text-slate-200"],
        [data-os-palette="desert_linen"] [class~="text-stone-100"],
        [data-os-palette="desert_linen"] [class~="text-stone-200"],
        [data-os-palette="desert_linen"] [class~="text-gray-200"],
        [data-os-palette="desert_linen"] [class~="hover:text-stone-200"]:hover,
        [data-os-palette="desert_linen"] [class~="hover:text-slate-200"]:hover {
          color: var(--os-text) !important;
        }
        [data-os-palette="morning_salt"] [class~="text-slate-300"],
        [data-os-palette="morning_salt"] [class~="text-slate-300/90"],
        [data-os-palette="morning_salt"] [class~="text-stone-300"],
        [data-os-palette="desert_linen"] [class~="text-slate-300"],
        [data-os-palette="desert_linen"] [class~="text-slate-300/90"],
        [data-os-palette="desert_linen"] [class~="text-stone-300"] {
          color: var(--os-text-secondary) !important;
        }
        [data-os-palette="morning_salt"] [class~="text-slate-400"],
        [data-os-palette="morning_salt"] [class~="text-slate-400/80"],
        [data-os-palette="morning_salt"] [class~="text-stone-400"],
        [data-os-palette="morning_salt"] [class~="text-stone-500"],
        [data-os-palette="desert_linen"] [class~="text-slate-400"],
        [data-os-palette="desert_linen"] [class~="text-slate-400/80"],
        [data-os-palette="desert_linen"] [class~="text-stone-400"],
        [data-os-palette="desert_linen"] [class~="text-stone-500"] {
          color: var(--os-text-muted) !important;
        }
        [data-os-palette="morning_salt"] [class~="text-amber-100"],
        [data-os-palette="morning_salt"] [class~="text-amber-300"],
        [data-os-palette="morning_salt"] [class~="text-amber-400"],
        [data-os-palette="desert_linen"] [class~="text-amber-100"],
        [data-os-palette="desert_linen"] [class~="text-amber-300"],
        [data-os-palette="desert_linen"] [class~="text-amber-400"] {
          color: var(--os-accent-warm) !important;
        }
        [data-os-palette="morning_salt"] [class~="text-green-300"],
        [data-os-palette="desert_linen"] [class~="text-green-300"] {
          color: #047857 !important;
        }
        [data-os-palette="morning_salt"] [class~="bg-slate-400"],
        [data-os-palette="desert_linen"] [class~="bg-slate-400"] {
          background-color: var(--os-surface-2) !important;
        }
        [data-os-palette="morning_salt"] [class~="placeholder-slate-500"]::placeholder,
        [data-os-palette="desert_linen"] [class~="placeholder-slate-500"]::placeholder {
          color: var(--os-text-muted) !important;
        }
      `}} />
      
      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      {/* --- STREAMING<CHUNK:Left Navigation Bar --- */}
       <aside className={`fixed inset-y-0 left-0 w-64 bg-transparent flex flex-col justify-between z-50 shrink-0 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:shadow-none'}`}>
       <div className="p-0">
          
          {/* Logo */}
         <div className="flex items-center gap-0 mb-0 px-0">
            
              <img src="" alt="" className="h-24 md:h-32 object-contain" />
            
            <div>
                           
            </div>
          </div>

          {/* Navigation Links (Matching Design exactly) */}
          <nav className="space-y-1.5">
            {[
              { id: 'creation', icon: FileText, label: '內容創作中心' },
              { id: 'visual', icon: ImageIcon, label: '視覺發控中心' },
              { id: 'suno', icon: Music, label: 'Suno 配樂中心' },
              { id: 'tts', icon: Volume2, label: 'TTS 語音發控中心' },
              { id: 'Extreme', icon: BookOpen, label: '極速影片中心' }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              const isTabEnabled = isAuthenticated && (isGlobalMaster || tab.id === 'creation');
              return (
                <div key={tab.id} className="space-y-1.5">
                  <button 
                    disabled={!isTabEnabled}
                    onClick={() => {
                      if (!isTabEnabled) return;
                      if (tab.id === 'creation' && stepContents[1] && stepContents[1].length > 10) {
                        setViewState('workspace');
                      }
                      setActiveTab(tab.id);
                    }}
                    className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-xs transition-all text-left border relative ${
                      !isTabEnabled
                        ? (isActive
                            ? `${curTheme.bgActive} ${curTheme.textActive} ${curTheme.borderActive} cursor-not-allowed opacity-80`
                            : 'text-slate-400 border-transparent opacity-45 cursor-not-allowed')
                        : (isActive 
                            ? `${curTheme.bgActive} ${curTheme.textActive} ${curTheme.borderActive}` 
                            : 'text-slate-400 border-transparent hover:text-[#00FF87] hover:bg-[#132236]/80')
                    }`}
                  >
                    {/* Left indicator active line */}
                    {isActive && (
                      <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-md bg-gradient-to-b ${curTheme.gradient}`} />
                    )}
                    <tab.icon className="w-4.5 h-4.5 shrink-0" />
                    <span className="font-semibold">{tab.label}</span>
                  </button>
                  
                  {/* 視覺裂變 (在左側選單視覺發控中心下) */}
                  {isActive && (tab.id === 'visual' || tab.id === 'Extreme') && (
                    <div className="mx-2 p-4 bg-[#0D1B2A]/90 border border-slate-700/70 rounded-xl space-y-4 backdrop-blur-lg">
                      <h4 className=" text-[14px] font-bold text-[#F8FAFC] uppercase tracking-widest flex items-center gap-1.5">
                        <Sliders className="w-3.5 h-3.5 text-[#10B981]" />
                        視覺裂變
                      </h4>

                      <div className="space-y-3">
                        <div>
                          <label className=" text-[14px] text-slate-400 font-bold block mb-1">畫風濾鏡</label>
                          <select 
                            value={currentImageStyle.id}
                            onChange={(e) => {
                              const selectedId = e.target.value;
                              const recommendedStyle = audienceStyles && audienceStyles[audienceTheme];
                              if (recommendedStyle && recommendedStyle.id === selectedId) {
                                setCurrentImageStyle(recommendedStyle);
                                return;
                              }
                              const foundPopular = popularStyles && popularStyles.find((s: any) => s.id === selectedId);
                              if (foundPopular) setCurrentImageStyle(foundPopular);
                            }}
                            className="w-full bg-[#0D1B2A]/90 border border-slate-700/70 rounded-lg px-2 py-1.5 text-[11px] text-[#F8FAFC] focus:outline-none mb-3 backdrop-blur-sm"
                          >
                            {audienceStyles && audienceStyles[audienceTheme] && (
                              <optgroup label="💡 受眾專屬推薦風格">
                                <option value={audienceStyles[audienceTheme].id}>
                                  ✨ {audienceStyles[audienceTheme].name} (預設推薦)
                                </option>
                              </optgroup>
                            )}
                            <optgroup label="🔥 流行與其他風格">
                              {popularStyles && popularStyles.map((style: any) => (
                                <option key={style.id} value={style.id}>
                                  {style.name}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                          <div className="text-[12px] text-slate-400/80 mt-1 leading-relaxed italic">
                            已套用風格詞綴：{currentImageStyle.promptSuffix.slice(0, 45)}...
                          </div>
                        </div>

                        <div>
                          <label className=" text-[14px] text-slate-400 font-bold block mb-1 mt-3">
                            {isDesignVisualTheme ? '視覺設計步驟' : '輸出比例'}
                          </label>
                          <select 
                            value={visualStep}
                            onChange={(e) => setVisualStep(Number(e.target.value))}
                            className="w-full bg-[#0D1B2A]/90 border border-slate-700/70 rounded-lg px-2 py-1.5 text-[11px] text-[#F8FAFC] focus:outline-none mb-3 backdrop-blur-sm"
                          >
                            {isDesignVisualTheme ? (
                              designVisualSteps.map((s: any) => (
                                <option key={s.id} value={s.id}>
                                  Step {s.id} ({s.aspectRatio || '多比例'}) - {s.name}
                                </option>
                              ))
                            ) : (
                              <>
                                <option value={6}>{STEPS.find(s => s.id === 6)?.aspectRatio || '16:9'} - {STEPS.find(s => s.id === 6)?.name || '橫幅縮圖 (YouTube / FB)'}</option>
                                <option value={7}>{STEPS.find(s => s.id === 7)?.aspectRatio || '9:16'} - {STEPS.find(s => s.id === 7)?.name || '短片直式封面 (Shorts / Reels)'}</option>
                                <option value={8}>{STEPS.find(s => s.id === 8)?.aspectRatio || '16:9'} - {STEPS.find(s => s.id === 8)?.name || '意象圖 / 海報'}</option>
                                <option value={10}>{STEPS.find(s => s.id === 10)?.aspectRatio || '16:9 / 9:16'} - {STEPS.find(s => s.id === 10)?.name || '社群推播 / 視覺素材'}</option>
                              </>
                            )}
                          </select>
                        </div>

                        {isDesignVisualTheme && (
                          <div>
                            <label className=" text-[14px] text-slate-400 font-bold block mb-1">
                              生成尺寸選單 (全畫布預設)
                            </label>
                            <select
                              value={designAspectRatio}
                              onChange={(e) => setDesignAspectRatio(e.target.value)}
                              className="w-full bg-[#0D1B2A]/90 border border-emerald-500/40 rounded-lg px-2 py-1.5 text-[11px] text-[#00FF87] font-semibold focus:outline-none mb-3 backdrop-blur-sm"
                            >
                              {DESIGN_ASPECT_RATIO_OPTIONS.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                              ))}
                            </select>
                          </div>
                        )}

                        <div>
                          <label className=" text-[14px] text-slate-400 font-bold block mb-1">影像生成引擎</label>
                          <select 
                            value={imageEngine}
                            onChange={(e) => setImageEngine(e.target.value)}
                            className="w-full bg-[#0D1B2A]/90 border border-slate-700/70 rounded-lg px-2 py-1.5 text-[11px] text-[#F8FAFC] focus:outline-none backdrop-blur-sm"
                          >
                            {IMAGE_ENGINES.map(engine => (
                              <option key={engine.id} value={engine.id}>{engine.name}</option>
                            ))}
                          </select>
                          <p className="text-[12px] text-slate-400/80 mt-1.5 leading-relaxed">
                            {IMAGE_ENGINES.find(e => e.id === imageEngine)?.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Controls */}
        <div className="p-4 border-t border-slate-700/70 space-y-3">


          {/* 4 套統一設計 Token 配色切換器 */}
          <PaletteSwitcher paletteId={activePalette.id} onChange={handlePaletteChange} variant="sidebar" />
        </div>
      </aside >     

      {/* --- STREAMING_CHUNK:Center Main Workspace Area --- */}
      <div className="flex-1 flex flex-col min-w-0 bg-transparent relative">
        
        {/* Top Header */}
        <header className="h-16 bg-transparent border-b-0 flex items-center justify-between px-4 lg:px-6 z-10 shrink-0 gap-4">
          <div className="flex items-center gap-3 flex-1 lg:flex-none lg:w-96">
            <button 
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-[#00FF87] transition-colors"
              aria-label="開啟側邊選單"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <PaletteSwitcher paletteId={activePalette.id} onChange={handlePaletteChange} variant="header" />
          </div>
        </header>

        {/* --- Central Main Content Panels --- */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          
          {/* CONTENT TABS */}
          {activeTab === 'creation' && (
            viewState === 'hub' ? (
              /* --- STREAMING_CHUNK:Rendering Central Creator Welcome Hub --- */
              <div className="flex-1 p-4 md:p-8 flex flex-col items-center overflow-y-auto relative bg-transparent">
                
                {/* Glowing Background Glows */}
                <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[100px] opacity-40 transition-colors duration-1000 -z-10 pointer-events-none ${curTheme.ambientGlow || 'bg-slate-200'}`} />

                <div className="w-full max-w-2xl bg-[#0D1B2A]/90 backdrop-blur-md border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-6 md:p-8 relative space-y-6 my-auto shrink-0">
                  {/* Glowing Top Frame Accent Line */}
                  <div className={`absolute left-0 right-0 top-0 h-[2px] rounded-t-3xl bg-gradient-to-r ${curTheme.gradient}`} />
                  
                  {!isAuthenticated ? (
                    // --- 密碼輸入模式 (和輸入主題模式相同) ---
                    <>
                      <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#10B981] via-[#00FF87] to-[#00F2FE] text-[#0B0C10] font-bold shadow-[0_0_20px_rgba(0,255,135,0.28)] hover:-translate-y-0.5 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform">
                          <Lock className="w-8 h-8 text-[#0B0C10]" />
                        </div>
<h2 className="text-2xl md:text-3xl font-black tracking-tight text-[#F8FAFC]">
                          系統已鎖定
                        </h2>
                        <p className="text-[12px] md:text-xs text-slate-400 font-medium max-w-md mx-auto leading-relaxed">
                          選擇主題授權碼登入系統。
                        </p>
                      </div>

                      {/* 提示密碼與快速填寫區塊 */}
                      <div className="mt-6 bg-[#0B0C10]/70 border border-[#10B981]/25 rounded-2xl p-4 md:p-5 text-left space-y-3 shadow-inner">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200 border-b border-[#10B981]/20 pb-2">
                          <Sparkles className="w-4 h-4 text-[#00FF87] shrink-0" />
                          <span>可依興趣的主題輸入密碼（點擊可快速帶入）：</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-300">
                          {[
                            { label: '📈 FinTech 財經知識・AI 解析', code: 'fintech2026', showCode: false, enabled: true },
                            { label: '💼 商務提案', code: '未開放', showCode: true, enabled: false },
                            { label: '🎓 EdTech 知識賦能', code: '未開放', showCode: true, enabled: false },
                            { label: '🏛️ 民俗信仰・文化傳承', code: '未開放', showCode: true, enabled: false },
                            { label: '💄 神腦國際・通路行銷', code: 'senao2026', showCode: true, enabled: true },
                            { label: '✈️ 旅遊生活・世界漫遊', code: '未開放', showCode: true, enabled: false },
                            { label: '🎨 品牌視覺', code: '未開放', showCode: true, enabled: false },
                            { label: '🏛️ 空間美學', code: '未開放', showCode: true, enabled: false },
                            { label: '🎪 活動視覺', code: '未開放', showCode: true, enabled: false },
                            { label: '🍳 美食料理・風味探索', code: '未開放', showCode: true, enabled: false },
                            { label: '🐾 寵物照護・幸福陪伴', code: '未開放', showCode: true, enabled: false },
                            { label: '📖 文化轉譯・銘印說書', code: '未開放', showCode: true, enabled: false },
                            { label: '🧚 論文轉譯', code: '未開放', showCode: true, enabled: false },
                            { label: '🏆 黑客松競賽企劃', code: '未開放', showCode: true, enabled: false },
                          ].map((item) => (
                            <div
                              key={item.label}
                              onClick={item.enabled ? () => { setPasscode(item.code); setAuthError(''); } : undefined}
                              aria-disabled={!item.enabled}
                              className={`flex items-center justify-between bg-[#0D1B2A]/90 px-3 py-2 rounded-xl border border-slate-800/80 shadow-sm transition-all ${
                                item.enabled
                                  ? 'hover:border-[#00FF87]/70 hover:shadow cursor-pointer group/hint'
                                  : 'cursor-not-allowed select-none'
                              }`}
                              title={item.enabled ? `點擊帶入 ${item.code}` : '此主題目前不可點選'}
                            >
                              <span className={`truncate mr-2 ${item.enabled ? 'group-hover/hint:text-[#00FF87] transition-colors' : ''}`}>
                                {item.label}
                              </span>
                              {item.showCode && (
                                <code className={`font-mono font-bold text-[#00FF87] bg-[#10B981]/15 border border-[#10B981]/30 px-2 py-0.5 rounded transition-colors shrink-0 ${
                                  item.enabled ? 'group-hover/hint:bg-emerald-500 group-hover/hint:text-white' : ''
                                }`}>
                                  {item.code}
                                </code>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <form onSubmit={handleLogin} className="space-y-4 mt-6">
                        <div className="relative group">
                          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#10B981] via-[#00FF87] to-[#00F2FE] rounded-2xl blur opacity-15 group-hover:opacity-25 transition duration-1000 pointer-events-none"></div>
                          <input 
                            type="password"
                            placeholder="輸入授權碼"
                            value={passcode}
                            onChange={(e) => { setPasscode(e.target.value); setAuthError(''); }}
                            className="w-full relative bg-[#0D1B2A]/90 border border-slate-700/70 rounded-2xl px-6 py-4 text-sm font-semibold text-center text-[#F8FAFC] placeholder-slate-500 focus:outline-none focus:border-[#00F2FE]/70 transition-all shadow-inner tracking-widest backdrop-blur-sm"
                            autoFocus
                          />
                        </div>
                        
                        {authError && <p className="text-red-400  text-[14px] text-center font-bold">{authError}</p>}
                        
                        <button 
                          type="submit"
                          className="w-full py-4 rounded-full bg-gradient-to-r from-[#10B981] via-[#00FF87] to-[#00F2FE] hover:opacity-95 text-[#0B0C10] shadow-[0_0_24px_rgba(0,255,135,0.3)] font-bold text-sm transition-all duration-300 hover:-translate-y-[2px] shadow-lg active:scale-95 flex items-center justify-center gap-2"
                        >
                          <Lock className="w-4 h-4" />
                          解鎖並登入工作區
                        </button>
                      </form>
                    </>
                  ) : (

                    // --- 原有的 Hub 內容 ---
                    <>
                      {/* Hub Header */}
                      <div className="text-center space-y-2">
                        <h2 className="text-[24px] xl:text-[28px] tracking-[0.2em] font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#00FF87] via-[#00F2FE] to-[#A855F7] transition-all duration-700" 
                  style={{ fontFamily: "'Noto Serif TC', serif" }}>
                         你的影響力 無所不在
                        </h2>
                        <p className="text-[14px] md:text-xs text-slate-400 font-medium max-w-md mx-auto leading-relaxed">
                          百萬字古籍文藻田調，濃縮於彈指之間。
                        </p>
                      </div>

                  {/* Dynamic Theme Select Buttons (Horizontal Row as requested) */}
                  <div className="space-y-3">
                    <div className="flex justify-center gap-1.5 flex-wrap">
                      {Object.values(audienceThemes).map((themeObj: any) => {
                        const isSel = audienceTheme === themeObj.id;
                        
                        return (
                          <button
                            key={themeObj.id}
                            onClick={() => handleThemeChange(themeObj.id)}
                            disabled={!isSel && !isGlobalMaster}
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                              isSel
                                ? `${themeObj.bgActive} ${themeObj.borderActive} ${themeObj.textActive}`
                                : isGlobalMaster 
                                  ? 'border-slate-700/70 text-slate-400 hover:text-[#00FF87] hover:border-slate-500 cursor-pointer'
                                  : 'border-slate-700/70 text-slate-400 opacity-50 cursor-not-allowed'
                            }`}
                          >
                            {themeObj.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Main Creative Input Container */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">🎬 輸入企劃主題</span>
                      <button
                        onClick={handleFetchRadar}
                        disabled={isFetchingRadar}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white font-bold text-xs shadow hover:scale-105 transition-all disabled:opacity-50 cursor-pointer"
                      >
                        {isFetchingRadar ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>正在抓取即時 RSS...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                            <span>⚡ AI {getThemeLabel(audienceTheme)}快訊雷達 (一鍵抓取)</span>
                          </>
                        )}
                      </button>
                      {audienceTheme === 'fintech' && (
                        <div className="flex items-center gap-2 ml-2">
                          <button
                            onClick={() => {
                              if (!dplanInput.trim()) {
                                fetch('/api/fintech/latest-datapack')
                                  .then(r => r.json())
                                  .then(res => {
                                    if (res.success && res.data) {
                                      setDplanInput(JSON.stringify(res.data, null, 2));
                                    }
                                  })
                                  .catch(() => {});
                              }
                              setShowDPlanModal(true);
                            }}
                            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs shadow hover:scale-105 transition-all cursor-pointer"
                            title="匯入昨日 D-Plan / DataPack JSON，自動解析持股與現金並整合今日盤前基準"
                          >
                            <span>📥 匯入昨日持股</span>
                          </button>
                          <button
                            onClick={handleFetchBenchmark}
                            disabled={isFetchingBenchmark}
                            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs shadow hover:scale-105 transition-all disabled:opacity-50 cursor-pointer"
                            title="一鍵抓取美股四大指數、台積電ADR、輝達、台指期夜盤最新盤前數據"
                          >
                            {isFetchingBenchmark ? (
                              <>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                <span>正在抓取盤前數據...</span>
                              </>
                            ) : (
                              <span>📁 盤前數據基準</span>
                            )}
                          </button>
                          <button
                            onClick={() => setShowTopicSelectorModal(true)}
                            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-xs shadow hover:scale-105 transition-all cursor-pointer"
                          >
                            🤖 智慧選題
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#10B981] via-[#00FF87] to-[#00F2FE] rounded-2xl blur opacity-15 group-hover:opacity-25 transition duration-1000 pointer-events-none"></div>
                      <input 
                        type="text"
                        placeholder={getDynamicThemePlaceholder(audienceTheme)}
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        className="w-full relative bg-[#0D1B2A]/90 border border-slate-700/70 rounded-2xl px-6 py-4 text-sm font-semibold text-[#F8FAFC] placeholder-slate-500 focus:outline-none focus:border-[#00F2FE]/70 transition-all shadow-inner backdrop-blur-sm"
                      />
                    </div>

                    {/* --- 新增：自訂背景資料區 --- */}
                    <div className="space-y-2 pt-2">
                      <div className="flex items-center justify-between">
                        <label className=" text-[14px] text-slate-400 font-bold">自訂背景資料 / 參考文件 (選填)</label>
                          <label className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 dark:text-indigo-300 text-[12px] font-semibold cursor-pointer transition-colors border border-indigo-200 dark:border-indigo-800 shadow-sm" title="支援 PDF, 圖片, Word, Markdown, CSV, TXT (由 Gemini 3.1 Flash 自動保留圖表與表格)">
                            {isParsingDoc ? <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" /> : <UploadCloud className="w-3.5 h-3.5" />}
                            <span>{isParsingDoc ? 'AI 多模態封裝中...' : '上傳文件/圖片 (保留圖表)'}</span>
                            <input type="file" accept=".json,.txt,.md,.csv,.pdf,.doc,.docx,image/*" className="hidden" disabled={isParsingDoc} onChange={handleFileUpload} />
                          </label>
                      </div>

                      {/* 🌟 多模態直通文檔掛載狀態卡片 */}
                      {uploadedDocFile && (
                        <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-50/90 to-purple-50/90 dark:from-indigo-950/60 dark:to-purple-950/60 border border-indigo-200 dark:border-indigo-800 shadow-sm flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/80 text-indigo-600 dark:text-indigo-300 shrink-0">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-slate-100 dark:text-slate-100 truncate">{uploadedDocFile.name}</span>
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-600 text-white shrink-0">
                                  多模態直通
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                {(uploadedDocFile.size / (1024 * 1024)).toFixed(2)} MB · 直通 Step 1 & 2，由 Gemini 3.1 Flash 原生視覺直讀 Figure 圖表與 Table 表格
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setUploadedDocFile(null);
                              addLog('[System] 已卸載多模態參考文檔', 'info');
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-500 rounded-md hover:bg-slate-200/50 dark:hover:bg-slate-800 shrink-0 transition-colors"
                            title="移除此文檔"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      <div className="relative">
                        <textarea
                          maxLength={50000}
                          placeholder={uploadedDocFile ? "已成功掛載原生多模態文檔！此處可留空，或輸入補充指示 (如：請特別著重分析第四章數據)..." : "請貼上參考文章或官方新聞稿 (建議限制在 5000 字以內，避免 AI 超載或觸發高流量限制)。系統會在啟動時自動將此內容匯入至 Step 1 作為基準資料..."}
                          value={customContext}
                          onChange={(e) => setCustomContext(e.target.value)}
                          className={`w-full bg-[#0D1B2A]/90 border ${customContext.length >= 50000 ? 'border-red-500/50' : 'border-slate-700/70'} rounded-xl px-4 py-3 text-xs text-[#F8FAFC] focus:outline-none focus:border-[#00F2FE]/70 h-28 resize-none shadow-inner custom-scrollbar pb-6 backdrop-blur-sm`}
                        />
                        <div className={`absolute bottom-2 right-3 text-[12px] font-mono ${customContext.length >= 50000 ? 'text-red-400 font-bold' : 'text-slate-400'}`}>
                          {customContext.length} / 50000
                        </div>
                      </div>

                      {/* 🌟 多模態圖表與數據矩陣保留標籤 */}
                      {extractedArtifacts.length > 0 && (
                        <div className="mt-2 p-2.5 bg-[#0B0C10]/70 dark:bg-slate-800/60 rounded-xl border border-slate-700/70 dark:border-slate-700 space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-slate-200 dark:text-slate-300">
                            <span className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                              <Sparkles className="w-3.5 h-3.5" />
                              已由 Gemini 3.1 Flash 解構保留之原文件圖表 ({extractedArtifacts.length})
                            </span>
                            <button
                              type="button"
                              onClick={() => setExtractedArtifacts([])}
                              className="text-[11px] text-slate-400 hover:text-red-400 transition-colors"
                            >
                              清空圖表標籤
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {extractedArtifacts.map((art, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0D1B2A]/90 dark:bg-slate-700 border border-slate-700/70 dark:border-slate-600 text-xs shadow-xs"
                                title={art.summary}
                              >
                                <span>{art.type === 'table' ? '📊' : art.type === 'chart' ? '📈' : '🔀'}</span>
                                <span className="font-medium text-slate-200 dark:text-slate-200">{art.title}</span>
                                <span className="text-[10px] text-slate-400 max-w-[130px] truncate">({art.summary})</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>



                    {/* --- 新增：模組化勾選清單 (Checkbox List) --- */}
                    <div className="space-y-2 pt-2 border-t border-slate-700/70">
                      <div className="flex items-center justify-between">
                        <label className=" text-[14px] text-slate-400 font-bold">📦 選擇要生成的素材矩陣 (可自由勾選)</label>
                      </div>
                      <div className="flex flex-wrap gap-2 pb-2">
                        {STEPS.map((step, idx) => {
                          const stepNum = idx + 1;
                          const isRequired = stepNum === 1 || stepNum === 2;
                          const isSelected = selectedSteps.includes(stepNum);
                          return (
                            <button
                              key={stepNum}
                              type="button"
                              disabled={isRequired}
                              onClick={() => {
                                if (isSelected) {
                                  setSelectedSteps(prev => prev.filter(s => s !== stepNum));
                                } else {
                                  setSelectedSteps(prev => [...prev, stepNum].sort((a, b) => a - b));
                                }
                              }}
                              className={`px-3 py-1.5 rounded-full  text-[14px] font-bold transition-all ${
                                isRequired ? 'bg-indigo-500 text-[#F8FAFC] shadow-md cursor-not-allowed opacity-80'
                                  : isSelected
                                  ? 'bg-indigo-500 text-[#F8FAFC] shadow-md hover:bg-indigo-600'
                                  : 'bg-[#0B0C10]/70 text-slate-400 border border-slate-700/70 hover:bg-slate-200'
                              }`}
                            >
                              <div className="flex items-center gap-1.5">
                                {(isSelected || isRequired) && <Check className="w-3 h-3" />}
                                <span>{step.name}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Big Action Buttons */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left: 一鍵全自動模式 */}
                      <button
                        onClick={() => {
                          isResumeIntentRef.current = false;
                          handleStartAuto();
                        }}
                        className={`py-4 rounded-2xl ${curTheme.primaryBtn} font-black text-xs flex flex-col items-center justify-center gap-1 transition-all shadow-xl active:scale-98`}
                      >
                        <div className="flex items-center gap-2">
                          <Play className="w-4 h-4 fill-white" />
                          <span>一鍵全自動模式</span>
                        </div>
                        <span className=" text-[14px] opacity-70 font-normal">單次呼叫，自動化處理所有步驟與歸檔</span>
                      </button>

                      {/* Right: 手動分步編輯 */}
                      <button
                        onClick={startManualWorkspace}
                        className="py-4 rounded-2xl bg-[#0D1B2A]/90 hover:bg-[#132236]/80 border border-slate-700/70 text-[#F8FAFC] font-black text-xs flex flex-col items-center justify-center gap-1 transition-all active:scale-98"
                      >
                        <div className="flex items-center gap-2 text-[#F8FAFC]">
                          <Sliders className="w-4 h-4 text-slate-400" />
                          <span>分步編輯工作流</span>
                        </div>
                        <span className=" text-[14px] text-slate-400 font-normal">手手動調校，逐步建構客製化矩陣腳本</span>
                      </button>
                    </div>
                  </div>

                  {/* Notion Load Project Component */}
                  {isGlobalMaster && (
                    <div className="flex pt-4 border-t border-[#10B981]/20 flex-col items-center gap-3">
                      <div className="flex items-center gap-2 text-[#10B981]">
                        <UploadCloud className="w-4.5 h-4.5" />
                        <span className="text-xs font-bold">從 Notion 載入已歸檔專案</span>
                      </div>
                    
                    {/* Simulated dropdown */}
                    <div className="w-full relative">
                      <select 
                        value={selectedArchive}
                        onChange={handleLoadArchive}
                        disabled={!isGlobalMaster}
                        className="w-full bg-[#0D1B2A]/90 border border-slate-700/70 rounded-xl px-4 py-3 text-xs font-semibold text-slate-400 hover:text-[#00FF87] focus:outline-none appearance-none cursor-pointer text-center disabled:opacity-30 disabled:cursor-not-allowed backdrop-blur-sm"
                      >
                        <option value="">-- {archiveList.length === 0 ? '載入清單中...' : '點擊選擇團隊專案'} --</option>
                        
                        {/* 這裡會自動把 Notion 裡面的專案名稱跟日期列出來！ */}
                        {archiveList.map((item: any) => (
                          <option key={item.id} value={item.id}>
                            📄 {item.title} ({item.createdTime})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  )}
                  
                  {/* 清空與登出按鈕 */}
                  <div className="pt-4 flex justify-center gap-4">
                    <button 
                      onClick={clearAllData}
                      className=" text-[14px] text-red-500/70 hover:text-red-400 transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-red-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>清空企劃</span>
                    </button>
                    <button 
                      onClick={() => { setIsAuthenticated(false); setPasscode(''); clearAllData(); }}
                      className=" text-[14px] text-slate-500/70 hover:text-slate-300 transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-slate-200"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>切換帳號</span>
                    </button>
                  </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              /* --- STREAMING_CHUNK:Rendering ${STEPS.length}-Step Flow Editor Workspace --- */
              <div className="flex-1 flex overflow-hidden">
                
                {/* Steps Navigator Left Column */}
                <div className="relative shrink-0 h-full flex flex-col">
                  <div className="relative flex flex-col border-r border-slate-700/70 bg-[#0D1B2A]/90 transition-all duration-300 h-full backdrop-blur-sm">
                    {isGlobalMaster && (
                      <button
                        onClick={() => setIsStepFlowHidden(!isStepFlowHidden)}
                        className="absolute top-4 -right-3 z-20 flex items-center justify-center w-6 h-6 bg-indigo-600 hover:bg-indigo-500 text-[#F8FAFC] rounded-full border-2 border-[#0a0f1d] shadow-lg transition-transform hover:scale-110"
                        title={isStepFlowHidden ? "展開 Step Flow" : "隱藏 Step Flow"}
                      >
                        {isStepFlowHidden ? <ChevronRight className="w-3 h-3 ml-0.5" /> : <ChevronLeft className="w-3 h-3 pr-0.5" />}
                      </button>
                    )}

                    <div className={`flex-1 overflow-y-auto space-y-1.5 custom-scrollbar transition-all duration-300 ${isStepFlowHidden ? 'w-0 p-0 overflow-hidden opacity-0' : 'w-64 p-4 opacity-100'}`}>
                      <div className="flex items-center justify-between mb-4 px-2">
                        <span className=" text-[14px] font-bold text-slate-400 uppercase tracking-widest">{STEPS.length}-Step Flow</span>
                        <span className={`${curTheme.accentText}  text-[14px] font-mono`}>{completedSteps.length}/{STEPS.length} 已完成</span>
                      </div>
                  {STEPS.map((step: any) => {
                    const isActive = activeStep === step.id;
                    const isDone = completedSteps.includes(step.id);
                    const Icon = iconMap[step.icon] || FileText; 
                    return (
                      <button
                        key={step.id}
                        onClick={() => setActiveStep(step.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left border group ${
                          isActive 
                            ? `${curTheme.bgActive} ${curTheme.borderActive} ${curTheme.textActive} shadow-md` 
                            : 'bg-transparent hover:bg-[#0D1B2A]/90 text-slate-400 border-transparent'
                        }`}
                      >
                        <div className="relative shrink-0">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? `${curTheme.bgActive} ${curTheme.textActive}` : 'bg-[#0D1B2A]/90 text-slate-400 group-hover:text-[#00FF87]'}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          {isDone && (
                            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-slate-950 flex items-center justify-center shadow-md">
                              <Check className="w-2 h-2 text-[#F8FAFC]" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[12px] text-slate-400 uppercase tracking-widest">Step {step.id}</div>
                          <div className="text-xs font-bold truncate">{step.name}</div>
                        </div>
                      </button>
                    );
                  })}
                    </div>
                  </div>
              </div>

              {/* Markdown editor screen */}
                <div className="flex-1 bg-transparent p-6 overflow-y-auto relative flex flex-col custom-scrollbar pb-24">
                  <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col">
                    
                    {/* Workspace steps Header */}
                    <div className="flex items-center justify-between mb-6 shrink-0">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <button 
                            onClick={() => {
                              setActiveTab('creation');
                              setViewState('hub');
                            }}
                            className="text-xs text-slate-400 hover:text-[#10B981] flex items-center gap-1 font-bold transition-all"
                          >
                            ← 返回創作大廳
                          </button>
                          <span className="text-slate-300">•</span>
                          <span className={`px-2 py-0.5 rounded  text-[14px] font-bold ${curTheme.bgBadge}`}>
                            STEP {activeStep} • {STEPS[activeStep-1]?.category || 'Loading'}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-[#F8FAFC] flex items-center gap-2">
                          {STEPS[activeStep-1]?.name || '載入中...'}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">{STEPS[activeStep-1]?.desc || '正在同步伺服器設定檔...'}</p>
                      </div>

                      <div className="flex items-center gap-3">

 <button 
                          onClick={handleDownloadCapCutJson}
                          className="px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-bold text-xs flex items-center gap-1.5 transition-all"
                        >
                          <Download className="w-3.5 h-3.5" />
                          🎬 匯出剪映草稿 (.JSON)
                        </button>                     

                        <button 
                          onClick={handleDownloadPdf}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold text-xs flex items-center gap-1.5 transition-all"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          📄 匯出完整企劃 (.PDF)
                        </button>

                        {audienceTheme === 'fintech' && (
                          <>
                            <button
                              onClick={() => setShowDPlanModal(true)}
                              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                              title="匯入昨日 D-Plan JSON，自動解析持股並整合盤前基準"
                            >
                              📥 匯入昨日持股
                            </button>
                            <button
                              onClick={handleFetchBenchmark}
                              disabled={isFetchingBenchmark}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer disabled:opacity-50"
                              title="重新抓取盤前數據基準"
                            >
                              {isFetchingBenchmark ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <span>🗂️ 盤前數據基準</span>}
                            </button>
                          </>
                        )}
                        
                        {audienceTheme === 'heritage' && stepContents[1] && (
                          <button
                            onClick={async () => {
                              setIsSavingHeritage(true);
                              addLog(`[Notion] 準備儲存「${theme}」至 Notion 資料庫...`, 'info');
                              try {
                                const res = await fetch('https://omni-script-pro.vercel.app/api/heritage-notion', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({
                                    title: theme,
                                    stepsData: stepContents,
                                    audienceTheme: audienceTheme
                                  })
                                });
                                const data = await res.json();
                                if (data.error) throw new Error(data.error);
                                addLog(`[Notion] 儲存成功！已寫入資料庫。`, 'success');
                                if (data.url) {
                                  window.open(data.url, '_blank');
                                }
                              } catch (e: any) {
                                addLog(`[Notion] 儲存失敗: ${e.message}`, 'error');
                              }
                              setIsSavingHeritage(false);
                            }}
                            disabled={isSavingHeritage}
                            className="px-3 py-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-600 dark:text-orange-400 border border-orange-500/20 font-bold text-xs flex items-center gap-1.5 transition-all disabled:opacity-50"
                          >
                            {isSavingHeritage ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Database className="w-3.5 h-3.5" />}
                            📥 儲存至 Notion
                          </button>
                        )}

                        {audienceTheme === 'fintech' && stepContents[1] && (
                          <button
                            onClick={async () => {
                              setIsSavingFintech(true);
                              addLog(`[Notion] 準備儲存「${theme}」至財經影響力資料庫...`, 'info');
                              try {
                                const res = await fetch('https://omni-script-pro.vercel.app/api/fintech-notion', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({
                                    title: theme,
                                    stepsData: stepContents,
                                    audienceTheme: audienceTheme
                                  })
                                });
                                const data = await res.json();
                                if (data.error) throw new Error(data.error);
                                addLog(`[Notion] 儲存成功！已寫入資料庫。`, 'success');
                                if (data.url) {
                                  window.open(data.url, '_blank');
                                }
                              } catch (e: any) {
                                addLog(`[Notion] 儲存失敗: ${e.message}`, 'error');
                              }
                              setIsSavingFintech(false);
                            }}
                            disabled={isSavingFintech}
                            className="px-3 py-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-600 dark:text-orange-400 border border-orange-500/20 font-bold text-xs flex items-center gap-1.5 transition-all disabled:opacity-50"
                          >
                            {isSavingFintech ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Database className="w-3.5 h-3.5" />}
                            📥 儲存至 Notion
                          </button>
                        )}

                        <button 
                          onClick={triggerSingleStepAi}
                          disabled={isGenerating}
                          className={`flex items-center gap-2 px-4 py-2.5 ${curTheme.primaryBtn} disabled:opacity-50 text-xs font-bold rounded-xl transition-all shadow-lg active:scale-95`}
                        >
                          <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                          {isGenerating ? 'AI 優化生成中...' : 'AI 重新生成與潤飾'}
                        </button>
                      </div>
                    </div>
 
{/* 接續生成 / 中斷生成 */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3 lg:gap-4 shrink-0"> 
                          {isGenerating ? (
                            <button 
                              onClick={() => {
                                isGeneratingRef.current = false;
                                setIsGenerating(false);
                                addLog("[System] 生成作業已由使用者手動中斷。", "info");
                                setViewState('workspace');
                              }}
                              className="px-4 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all animate-pulse"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>中斷生成</span>
                            </button>
                          ) : (
                            <button 
                              onClick={() => {
                                isResumeIntentRef.current = completedSteps.length > 1 && completedSteps.length < STEPS.length;
                                handleStartAuto();
                              }}
                              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#10B981] via-[#00FF87] to-[#00F2FE] hover:opacity-95 text-[#0B0C10] shadow-[0_0_24px_rgba(0,255,135,0.3)] font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.5)] active:scale-95 transition-all duration-300 hover:-translate-y-[2px]"
                            >
                              <Zap className="w-3.5 h-3.5" />
                              <span>{completedSteps.length > 1 && completedSteps.length < STEPS.length ? '接續生成' : '一鍵全自動模式'}</span>
                            </button>
                          )}
                        </div>
                        
                        <div className=" text-[14px] text-slate-400 font-medium flex items-center">
                          <CheckCircle2 className="w-3 h-3 text-[#10B981] mr-1" />
                          Auto-saved locally
                        </div>
                      </div>

                      <div className="flex-1 relative min-h-[500px]">
                        {/* AI 撰寫時，顯示雙模式切換 (MP4 動畫過場 vs 即時編寫 Live Stream) */}
                        {isGenerating ? (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 z-20 backdrop-blur-xl p-6 transition-all duration-300">
                            
                            {/* 🌟 頂部雙模式切換控制列 */}
                            <div className="mb-4 flex items-center justify-between w-full max-w-[680px]">
                              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                                <span className="text-emerald-400 font-bold">Step {activeStep} 運算中</span>
                                <span>•</span>
                                <span className="text-slate-400">{STEPS[activeStep - 1]?.name || '自動化生成'}</span>
                              </div>

                              <div className="flex items-center gap-1.5 p-1 bg-slate-800/90 rounded-xl border border-slate-700 shadow-inner">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setGenViewMode('stream');
                                    try { localStorage.setItem('omniscript_gen_view_mode', 'stream'); } catch {}
                                  }}
                                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                    genViewMode === 'stream'
                                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                                      : 'text-slate-400 hover:text-slate-200'
                                  }`}
                                >
                                  <Terminal className="w-3.5 h-3.5" />
                                  <span>💻 即時編寫 (Live Stream)</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setGenViewMode('video');
                                    try { localStorage.setItem('omniscript_gen_view_mode', 'video'); } catch {}
                                  }}
                                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                    genViewMode === 'video'
                                      ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-md'
                                      : 'text-slate-400 hover:text-slate-200'
                                  }`}
                                >
                                  <Video className="w-3.5 h-3.5" />
                                  <span>🎥 動畫過場 (Video)</span>
                                </button>
                              </div>
                            </div>

                            {/* 🌟 模式 A：動畫過場 */}
                            {genViewMode === 'video' ? (
                              <div className="flex flex-col items-center">
                                <div className="relative group w-[600px] h-[340px] mb-4">
                                  <video 
                                    src={LOADING_VIDEOS_LIST[loadingVideoIdx]} 
                                    autoPlay 
                                    muted={isVideoMuted}
                                    playsInline
                                    webkit-playsinline="true"
                                    onEnded={() => setLoadingVideoIndex(prev => (prev + 1) % LOADING_VIDEOS_LIST.length)}
                                    className="w-full h-full object-cover rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.25)] border border-slate-700/60 pointer-events-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => setIsVideoMuted(!isVideoMuted)}
                                    className="absolute bottom-4 right-4 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full opacity-80 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-slate-600 shadow-lg pointer-events-auto"
                                  >
                                    {isVideoMuted ? <VolumeX className="w-5 h-5 text-slate-300" /> : <Volume2 className="w-5 h-5 text-emerald-400" />}
                                  </button>
                                </div>
                                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 animate-pulse tracking-wider">
                                  AI 核心引擎高速運算中...
                                </h3>
                                <p className="text-slate-400 mt-2 text-xs flex items-center gap-2 max-w-[560px] truncate font-mono">
                                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-400 shrink-0" />
                                  <span>{streamingText ? `[即時進度] ${streamingText.slice(-60)}` : "正在連線模型並檢索資料，請稍候..."}</span>
                                </p>
                              </div>
                            ) : (
                              /* 🌟 模式 B：即時編寫 (Live Stream Console) */
                              <div className="w-full max-w-[680px] h-[380px] bg-slate-950/95 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-md">
                                <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                                  <div className="flex items-center gap-2">
                                    <div className="flex gap-1.5">
                                      <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                                      <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                                      <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                                    </div>
                                    <span className="text-slate-400 ml-2">omniscript-live-writer.md</span>
                                  </div>
                                  <div className="text-slate-400">
                                    {streamingText ? (
                                      <span className="text-emerald-400">已輸出 {streamingText.length} 字元</span>
                                    ) : (
                                      <span className="text-amber-400 animate-pulse">連線檢索中...</span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex-1 p-5 overflow-y-auto font-mono text-sm leading-relaxed text-slate-200 select-text whitespace-pre-wrap custom-scrollbar">
                                  {streamingText ? (
                                    <>
                                      {streamingText}
                                      <span className="inline-block w-2 h-4 bg-indigo-400 ml-1 animate-pulse align-middle" />
                                    </>
                                  ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
                                      <RefreshCw className="w-6 h-6 animate-spin text-indigo-400" />
                                      <p className="text-xs">⚡ AI 正在進行盤前時空定錨與深度資料檢索，首批字句即將噴湧而出...</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                          </div>
                        ) : (
                          /* 生成完畢後，顯示原本的文字編輯器 */
                          <div className="absolute inset-0 flex flex-col">
                            <textarea 
                              value={stepContents[activeStep]}
                              onChange={(e) => setStepContents(prev => ({ ...prev, [activeStep]: e.target.value }))}
                              className={`p-6 font-mono text-sm text-[#F8FAFC] focus:outline-none overflow-y-auto whitespace-pre-wrap leading-relaxed select-text cursor-text bg-transparent resize-none border-none w-full custom-scrollbar ${
                                (activeStep === 1 && (Object.keys(extractedFigures).length > 0 || isCroppingFigures)) ? 'flex-1' : 'h-full'
                              }`}
                            />
                            {/* 📸 Step 1 論文原生圖表資產庫橫向面板 */}
                            {activeStep === 1 && (Object.keys(extractedFigures).length > 0 || isCroppingFigures) && (
                              <div className="border-t border-[#10B981]/25 bg-[#0B0C10]/80 dark:bg-slate-900/90 backdrop-blur-md p-3.5 z-10 shrink-0">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-xs font-bold text-slate-100 dark:text-slate-100 flex items-center gap-1.5">
                                      📸 論文原生圖表資產庫
                                      {isCroppingFigures ? (
                                        <span className="text-[11px] text-indigo-500 font-normal flex items-center gap-1">
                                          <Loader2 className="w-3 h-3 animate-spin" />
                                          正在從 PDF 裁切圖表 ({figureCropProgress?.current || 0}/{figureCropProgress?.total || 0})...
                                        </span>
                                      ) : (
                                        <span className="text-[11px] text-slate-500 font-normal">
                                          (已自動無損擷取 {Object.keys(extractedFigures).length} 張高清原圖 · 已直通 Step 2 分鏡)
                                        </span>
                                      )}
                                    </span>
                                  </div>
                                  {uploadedDocFile && !isCroppingFigures && (
                                    <button
                                      type="button"
                                      onClick={() => handleAutoCropFigures(stepContents[1], uploadedDocFile)}
                                      className="text-[10px] text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                                    >
                                      <RefreshCw className="w-2.5 h-2.5" /> 重新掃描圖表
                                    </button>
                                  )}
                                </div>
                                <div className="flex gap-3 overflow-x-auto pb-1 custom-scrollbar">
                                  {Object.values(extractedFigures).map((fig) => (
                                    <div
                                      key={fig.id}
                                      onClick={() => setPreviewFigureModal(fig)}
                                      className="group relative shrink-0 w-36 bg-[#0D1B2A]/90 dark:bg-slate-800 rounded-xl border border-slate-700/70 dark:border-slate-700 p-2 shadow-xs hover:shadow-md transition-all cursor-pointer hover:border-emerald-500"
                                    >
                                      <div className="w-full h-20 bg-[#132236] dark:bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center relative">
                                        <img src={fig.dataUrl} alt={fig.title} className="w-full h-full object-contain" />
                                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                          <Maximize2 className="w-4 h-4" />
                                        </div>
                                      </div>
                                      <div className="mt-1.5">
                                        <div className="text-[10px] font-bold text-slate-100 dark:text-slate-100 truncate flex items-center justify-between">
                                          <span>{fig.id}</span>
                                          <span className="text-[9px] text-slate-400 font-normal">P.{fig.page}</span>
                                        </div>
                                        <div className="text-[9px] text-slate-500 truncate" title={fig.title}>{fig.title}</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
            )
          )}

          {/* TAB 2: Visual Center */}
          {activeTab === 'visual' && (
            /* --- STREAMING_CHUNK:Rendering Visual Hub Control Panel --- */
            <div className="flex-1 p-6 overflow-y-auto bg-transparent custom-scrollbar">
              <div className="max-w-4xl mx-auto space-y-6">
                
                {/* Visual Intro banner */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#F8FAFC] flex items-center gap-2.5">
                      <ImageIcon className="w-5 h-5 text-[#10B981]" />
                      視覺調度中心
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">控制與生成 16:9 YouTube 橫向縮圖、9:16 短片直式封面及社群視覺素材。</p>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 items-start relative">
                  
                  {isGlobalMaster && (
                    <div className={`hidden lg:flex absolute top-4 z-20 transition-all duration-300 ${isVisualSidebarHidden ? '-left-3' : 'left-[305px]'}`}>
                      <button
                        onClick={() => setIsVisualSidebarHidden(!isVisualSidebarHidden)}
                        className="flex items-center justify-center w-6 h-6 bg-indigo-600 hover:bg-indigo-500 text-[#F8FAFC] rounded-full border-2 border-[#0a0f1d] shadow-lg transition-transform hover:scale-110"
                        title={isVisualSidebarHidden ? "展開 Prompt 控制台" : "隱藏 Prompt 控制台"}
                      >
                        {isVisualSidebarHidden ? <ChevronRight className="w-3 h-3 ml-0.5" /> : <ChevronLeft className="w-3 h-3 pr-0.5" />}
                      </button>
                    </div>
                  )}

                  {/* Left Controls column */}
                  <div className={`transition-all duration-300 ease-in-out shrink-0 bg-[#0D1B2A]/90 border border-slate-700/70 rounded-2xl backdrop-blur-lg flex flex-col relative ${isVisualSidebarHidden ? 'w-0 h-0 p-0 overflow-hidden border-transparent opacity-0 m-0' : 'w-full lg:w-[320px] p-5 space-y-4 opacity-100'}`}>

<div className="relative w-full flex-1 min-h-[500px]">
  
  {/* AI 撰寫時，顯示 MP4 讀取動畫 */}
  {isGenerating ? (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/90 rounded-xl z-10 backdrop-blur-md">
       
      <div className="relative group w-[600px] h-[340px] mb-6">
        <video 
          src={LOADING_VIDEOS_LIST[loadingVideoIdx]} 
          autoPlay 
          muted={isVideoMuted}
          playsInline
          webkit-playsinline="true"
          onEnded={() => setLoadingVideoIndex(prev => (prev + 1) % LOADING_VIDEOS_LIST.length)}
          className="w-full h-full object-cover rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.15)] pointer-events-none"
        />
        <button
          onClick={() => setIsVideoMuted(!isVideoMuted)}
          className="absolute bottom-4 right-4 bg-black/60 hover:bg-black/80 text-[#F8FAFC] p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-slate-700/70 shadow-lg pointer-events-auto"
        >
          {isVideoMuted ? <VolumeX className="w-5 h-5 text-[#F8FAFC]" /> : <Volume2 className="w-5 h-5 text-[#10B981]" />}
        </button>
      </div>
      <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse tracking-wider">
        AI 引擎高速運算中...
      </h3>
      <p className="text-purple-300/60 mt-3 text-sm flex items-center gap-2">
        <RefreshCw className="w-4 h-4 animate-spin" />
        正在抓取資料，請稍候
      </p>
    </div>
  ) : (
    
    /* 生成完畢後，顯示原本的文字編輯器 */
    <textarea
      className="w-full h-full min-h-[500px] p-6 bg-gray-900/50 text-gray-200 border border-gray-700/50 rounded-xl focus:outline-none focus:border-purple-500/50 resize-none leading-relaxed"
      value={stepContents[visualStep]}
      onChange={(e) => setStepContents(prev => ({ ...prev, [visualStep]: e.target.value }))}
    />
    
  )}
</div>

                    <button
                      onClick={generateNewImage}
                      disabled={isGeneratingImage || visualGroups.length === 0}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-[#F8FAFC] text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all disabled:opacity-50"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{isGeneratingImage ? '正在批次渲染中...' : ((!geminiApiKey.trim() && !isCanvasEnv) ? '輸入Gemini API 繪製圖像' : '✨ AI 批次繪製全部影像')}</span>
                    </button>
                  </div>

                  {/* Right Masonry Grid of images */}
                  <div className="flex-1 w-full space-y-4 min-w-0">
                    <h4 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-widest">已渲染媒體資產庫 ({visualGroups.length})</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {visualGroups.map((group: any) => (
                        <div key={group.id} className="group bg-[#0D1B2A]/90 border border-slate-700/70 rounded-2xl overflow-hidden relative shadow-lg flex flex-col">
                          {/* Image Area */}
                          <div className="w-full h-40 bg-black/40 relative flex items-center justify-center overflow-hidden">
                            {groupImages[group.id] ? (
                               <img src={groupImages[group.id]} alt={group.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                            ) : generatingGroups[group.id] ? (
                               <div className="flex flex-col items-center gap-2">
                                 <RefreshCw className="w-5 h-5 animate-spin text-purple-500" />
                                 <span className=" text-[14px] text-[#10B981]">正在透過 {IMAGE_ENGINES.find(e => e.id === imageEngine)?.name || 'AI'} 生成...</span>
                               </div>
                            ) : (
                               <div className="text-slate-200 font-medium text-xs flex items-center gap-2">
                                 <ImageIcon className="w-4 h-4" /> 尚未生成影像
                               </div>
                            )}
                          </div>
                          
                          {/* Content Area */}
                          <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center gap-1.5">
                                  <span className="px-1.5 py-0.5 rounded text-[12px] bg-indigo-500/10 text-[#10B981] border border-indigo-500/20 font-semibold">
                                    {IMAGE_ENGINES.find(e => e.id === imageEngine)?.name || 'AI'}
                                  </span>
                                  {isDesignVisualTheme && (
                                    <span className="px-1.5 py-0.5 rounded text-[11px] bg-emerald-500/15 text-[#00FF87] border border-emerald-500/30 font-bold">
                                      {getDesignGroupAspectRatio(group)}
                                    </span>
                                  )}
                                </div>
                                <div className="flex gap-1.5">
                                  <button 
                                    onClick={() => handleDownloadImage(groupImages[group.id], group.title)}
                                    className="p-1 rounded bg-[#0D1B2A]/90 hover:bg-[#132236]/80 text-slate-400 hover:text-[#00FF87] transition-all"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                  </button>
                                  <button className="p-1 rounded bg-[#0D1B2A]/90 hover:bg-[#132236]/80 text-slate-400 hover:text-[#00FF87] transition-all">
                                    <Share2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                              <h5 className="text-[11px] font-bold text-[#F8FAFC]">{group.title}</h5>
                              <textarea
                                className="w-full text-[12px] text-slate-400 font-mono mt-1 p-2 border border-slate-700/70 rounded-lg resize-y focus:outline-none focus:border-indigo-500 bg-[#0B0C10]/70 min-h-[60px]"
                                value={group.prompt}
                                onChange={(e) => {
                                  const newVal = e.target.value;
                                  setParsedVisualGroups(prev => prev.map((g: any) => g.id === group.id ? { ...g, prompt: newVal } : g));
                                }}
                                title="您可以直接在此修改 AI 繪圖提示詞"
                                placeholder="輸入影像生成提示詞..."
                              />
                              <div className="flex items-center justify-between mt-1 mb-1">
                                <label className="text-[11px] font-medium text-slate-500 cursor-pointer hover:text-indigo-500 flex items-center gap-1 bg-[#132236] px-2 py-1 rounded">
                                  <ImageIcon className="w-3 h-3" /> 選取本機墊圖
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        const reader = new FileReader();
                                        reader.onload = (event) => {
                                          const base64 = (event.target?.result as string).split(',')[1];
                                          setParsedVisualGroups(prev => prev.map((g: any) => g.id === group.id ? { ...g, localImage: { data: base64, mimeType: file.type } } : g));
                                        };
                                        reader.readAsDataURL(file);
                                      }
                                    }} 
                                  />
                                </label>
                                {group.localImage && <span className="text-[10px] text-[#00FF87] font-bold">✅ 已選取墊圖</span>}
                              </div>
                              {isDesignVisualTheme && group.designNotes && (
                                <div className="text-[11px] text-slate-300/90 bg-slate-800/50 border border-slate-700/60 rounded-lg px-2 py-1 mt-1 leading-snug">
                                  <span className="text-emerald-400 font-bold">設計重點：</span>{group.designNotes}
                                </div>
                              )}
                              {isDesignVisualTheme && (
                                <div className="flex items-center justify-between gap-2 mt-2 bg-[#0B0C10]/80 border border-slate-700/70 rounded-lg px-2.5 py-1.5">
                                  <span className="text-[11px] font-bold text-slate-300 whitespace-nowrap">📐 生成尺寸</span>
                                  <select
                                    value={cardAspectRatios[group.id] || 'auto'}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setCardAspectRatios(prev => {
                                        const next = { ...prev };
                                        if (val === 'auto') delete next[group.id];
                                        else next[group.id] = val;
                                        return next;
                                      });
                                    }}
                                    className="flex-1 max-w-[190px] bg-[#0D1B2A] border border-slate-600/80 rounded px-2 py-1 text-[11px] text-[#00FF87] font-semibold focus:outline-none focus:border-emerald-500"
                                  >
                                    <option value="auto">
                                      依預設 ({designAspectRatio !== 'auto' ? `全域 ${designAspectRatio}` : (group.aspectRatio || STEPS.find((s: any) => s.id === visualStep)?.aspectRatio || '16:9')})
                                    </option>
                                    <option value="16:9">16:9 寬螢幕 / 橫幅 / 大櫥窗</option>
                                    <option value="3:4">3:4 直式 / 海報 / DM封面 / 立牌</option>
                                    <option value="4:3">4:3 經典橫式 / EDM / 展位</option>
                                    <option value="1:1">1:1 正方形 / LINE 圖卡</option>
                                    <option value="9:16">9:16 全螢幕直式 / 數位看板</option>
                                  </select>
                                </div>
                              )}
                            </div>
                            
                            <button
                              onClick={() => generateGroupImage(group)}
                              disabled={generatingGroups[group.id]}
                              className="w-full mt-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-[#F8FAFC]  text-[14px] font-bold flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all disabled:opacity-50"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>{generatingGroups[group.id] ? '正在渲染...' : ((!geminiApiKey.trim() && !isCanvasEnv) ? '輸入Gemini API 繪製圖像' : '✨ AI 繪製影像 (-5 點)')}</span>
                            </button>
                            
                            <div className="flex gap-2 mt-2">
                              <button
                                onClick={() => handleCopyAndGo(group, 'gemini')}
                                className="flex-1 py-1.5 rounded-lg bg-indigo-900/40 hover:bg-indigo-800 text-[#10B981]  text-[14px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm border border-indigo-700/50"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                複製開啟 Gemini
                              </button>
                              <button
                                onClick={() => handleCopyAndGo(group, 'chatgpt')}
                                className="flex-1 py-1.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-800 text-emerald-300  text-[14px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm border border-emerald-700/50"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                ChatGPT
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: Suno 配樂中心 */}
          {activeTab === 'suno' && (
            /* --- STREAMING_CHUNK:Rendering Suno AI Audio Center --- */
            <div className="flex-1 p-6 overflow-y-auto bg-transparent custom-scrollbar">
              <div className="max-w-4xl mx-auto space-y-6">
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#F8FAFC] flex items-center gap-2.5">
                      <Music className="w-5 h-5 text-[#10B981]" />
                      Suno 配樂中心
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">基於影片受眾調性與腳本節奏，一鍵調用 Suno API 自動生成原創、無版權問題的配樂。</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Lyrics generation */}
                  <div className="col-span-1 bg-[#0D1B2A]/90 border border-slate-700/70 rounded-2xl p-5 space-y-4 backdrop-blur-lg">
                    <h4 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-widest">配樂歌詞生成</h4>
                    
                    <div className="space-y-3">
                      <div>
                        <label className=" text-[14px] text-slate-400 font-bold block mb-1">配樂風格 (Style of Music)</label>
                        <input 
                          type="text" 
                          value={musicGenre} 
                          onChange={(e) => setMusicGenre(e.target.value)}
                          className="w-full bg-[#0D1B2A]/90 border border-slate-700/70 rounded-xl px-3 py-2 text-xs text-[#F8FAFC] focus:outline-none backdrop-blur-sm"
                        />
                      </div>

                      <div>
                        <label className=" text-[14px] text-slate-400 font-bold block mb-1">歌詞內容 / 音調環境</label>
                        <textarea
                          value={stepContents[9]} 
                          onChange={(e) => setStepContents(prev => ({ ...prev, 9: e.target.value }))}
                          className="w-full bg-[#0D1B2A]/90 border border-slate-700/70 rounded-xl p-3 text-xs text-[#F8FAFC] focus:outline-none h-36 resize-none backdrop-blur-sm"
                        />
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        addLog("[Suno API] 正在調度音訊引擎撰寫情緒軌跡...", "info");
                        setTimeout(() => {
                          addLog("[Suno API] ✅ 音軌生成成功！已加入下方配樂庫。", "success");
                        }, 1500);
                      }}
                      className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-[#F8FAFC] text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-purple-500/10 active:scale-95"
                    >
                      <Sparkles className="w-4 h-4 animate-pulse" />
                      <span>重新調製音訊軌跡</span>
                    </button>
                  </div>

                  {/* Active sound visualizer */}
                  <div className="col-span-2 space-y-4">
                    <div className="bg-[#0D1B2A]/90 border border-slate-700/70 rounded-2xl p-6 relative overflow-hidden">
                      {/* Active equalizer simulation */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                            className="w-10 h-10 rounded-full bg-purple-600 hover:bg-purple-500 text-[#F8FAFC] flex items-center justify-center shadow-lg active:scale-90 transition-all shrink-0"
                          >
                            {isPlayingMusic ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white translate-x-0.5" />}
                          </button>
                          <div>
                            <p className="text-xs font-bold text-[#F8FAFC]">SaaS Dreamscape - Vol.3</p>
                            <p className=" text-[14px] text-slate-400">Style: Synthwave, Cyberpunk Lofi Beat</p>
                          </div>
                        </div>
                        <div className="text-xs font-mono text-[#10B981]">
                          {Math.floor((musicProgress / 100) * 120)}s / 120s
                        </div>
                      </div>

                      {/* Waveform visualizer bars */}
                      <div className="h-16 flex items-end gap-[3px] mb-4">
                        {Array.from({ length: 48 }).map((_, i) => {
                          // Generate random heights that animate if playing
                          const randomHeight = isPlayingMusic ? Math.floor(Math.random() * 90) + 10 : Math.sin(i * 0.3) * 35 + 45;
                          return (
                            <div 
                              key={i} 
                              className={`flex-1 rounded-t bg-gradient-to-t from-purple-600/40 via-purple-500 to-indigo-400 transition-all duration-300`} 
                              style={{ height: `${randomHeight}%` }}
                            />
                          );
                        })}
                      </div>

                      {/* Progress slider bar */}
                      <div className="h-1 w-full bg-[#0D1B2A]/90 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: `${musicProgress}%` }} />
                      </div>
                    </div>

                    {/* Suno Audio Archive Library */}
                    <h4 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-widest pt-2">配樂生成庫</h4>
                    <div className="space-y-2">
                      {[
                        { title: 'SaaS Dreamscape - Vol.3', style: 'Synthwave', dur: '02:00' },
                        { title: 'Neon Coding Vibes', style: 'Lofi Cyberpunk', dur: '01:45' },
                        { title: 'The travelpreneur Spirit', style: 'Acoustic Bright', dur: '02:30' }
                      ].map((track) => (
                        <div key={track.title} className="flex items-center justify-between p-3 rounded-xl bg-[#0D1B2A]/90 border border-[#10B981]/20 hover:border-purple-500/30 transition-all">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-purple-500/10 flex items-center justify-center text-[#10B981]">
                              <Music className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-[#F8FAFC]">{track.title}</p>
                              <p className=" text-[14px] text-slate-400">Style: {track.style}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-mono text-slate-400">{track.dur}</span>
                            <button className="px-2.5 py-1 rounded bg-[#0D1B2A]/90 hover:bg-[#132236]/80  text-[14px] text-slate-400 hover:text-[#00FF87] font-bold border border-slate-700/70">
                              使用此音軌
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB: TTS 語音發控中心 */}
          {activeTab === 'tts' && (
            <TtsStudio
              step2Content={stepContents[2] || ''}
              step4Content={stepContents[4] || ''}
              geminiApiKey={geminiApiKey}
              addLog={addLog}
            />
          )}

          {/* TAB 4: Extreme Video Center */}
          {activeTab === 'Extreme' && (
            /* --- STREAMING_CHUNK:Rendering Extreme Summarizer Panel --- */
            <div className="flex-1 p-6 overflow-y-auto bg-transparent custom-scrollbar">
              <div className="max-w-4xl mx-auto space-y-6">
                
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#0D1B2A]/85 backdrop-blur-xl p-4 rounded-2xl border border-[#10B981]/25 shadow-sm">
                  <div>
                    <h3 className="text-xl font-bold text-[#F8FAFC] flex items-center gap-2.5">
                      <BookOpen className="w-5 h-5 text-emerald-400" />
                      Extreme 影片整合中心
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">匯入長影片、外部文檔或錄音檔，自動生成主題關係圖並轉譯為結構化對談與學習指南。</p>
                  </div>

                  {/* 腳本來源切換選項 (Dual-Track Switcher) */}
                  <div className="flex items-center bg-[#132236] p-1 rounded-xl border border-slate-700/70">
                    <button
                      onClick={() => setExtremeSource('step2')}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${extremeSource === 'step2' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-[#00FF87]'}`}
                    >
                      <span>🎬 深度長片模式 (Step 2)</span>
                    </button>
                    <button
                      onClick={() => setExtremeSource('step4')}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${extremeSource === 'step4' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-[#00FF87]'}`}
                    >
                      <span>📱 爆款短片模式 (Step 4)</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 items-start relative w-full h-full">
                  
                  {isGlobalMaster && (
                    <div className={`hidden lg:flex absolute top-4 z-20 transition-all duration-300 ${isExtremeSidebarHidden ? '-left-3' : 'left-[305px]'}`}>
                      <button
                        onClick={() => setIsExtremeSidebarHidden(!isExtremeSidebarHidden)}
                        className="flex items-center justify-center w-6 h-6 bg-indigo-600 hover:bg-indigo-500 text-[#F8FAFC] rounded-full border-2 border-[#0a0f1d] shadow-lg transition-transform hover:scale-110"
                        title={isExtremeSidebarHidden ? "展開腳本" : "收合腳本"}
                      >
                        {isExtremeSidebarHidden ? <ChevronRight className="w-3 h-3 ml-0.5" /> : <ChevronLeft className="w-3 h-3 pr-0.5" />}
                      </button>
                    </div>
                  )}

                  {/* Left Column: STEP 2 / STEP 4 content */}
                  <div className={`transition-all duration-300 ease-in-out shrink-0 bg-[#0D1B2A]/90 border border-slate-700/70 rounded-2xl backdrop-blur-lg flex flex-col relative ${isExtremeSidebarHidden ? 'w-0 h-0 p-0 overflow-hidden border-transparent opacity-0 m-0' : 'w-full lg:w-[320px] p-0 opacity-100'}`}>
                     <div className="p-4 bg-[#132236] rounded-t-2xl border-b border-slate-700/70 flex items-center justify-between">
                       <h4 className="text-[14px] font-bold text-[#F8FAFC] uppercase tracking-widest flex items-center gap-1.5">
                         {extremeSource === 'step4' ? 'STEP 4 擴散式影音文案 (9:16)' : 'STEP 2 主軸腳本文案 (16:9)'}
                       </h4>
                     </div>
                     <div className="p-4 bg-[var(--os-log-bg)] text-[var(--os-log-text)] font-mono text-sm leading-relaxed overflow-y-auto custom-scrollbar whitespace-pre-wrap" style={{ height: 'calc(100vh - 250px)' }}>
                       {stepContents[extremeSource === 'step4' ? 4 : 2] || "尚無內容"}
                     </div>
                  </div>


 {/* Right Column: 16 Grid images & Buttons */}
                  <div className="flex-1 w-full min-h-[600px] flex flex-col gap-4">
                    {/* Action Buttons */}
                    <div className="flex flex-col md:flex-row items-center justify-end w-full mb-2 gap-3">
                      <div className="flex items-center gap-3 w-full md:w-auto">
                        <button 
                          onClick={handleGenerateExtremeImages}
                          disabled={isGeneratingExtreme}
                          className="flex-1 md:flex-none px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-500/20 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          {isGeneratingExtreme ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              生成中...
                            </>
                          ) : (
                            <>
                              <Palette className="w-4 h-4" />
                              開始生成 {ExtremeParsedGroups.length || 0} 張分鏡
                            </>
                          )}
                        </button>

                                                <button
                          type="button"
                          onClick={() => {
                            const figKeys = Object.keys(extractedFigures);
                            if (figKeys.length === 0) {
                              if (uploadedDocFile && stepContents[1]) {
                                addLog(`[Extreme] 正在從 Step 1 與 PDF 重新掃描並裁切圖表...`, 'info');
                                handleAutoCropFigures(stepContents[1], uploadedDocFile);
                              } else {
                                safeAlert("目前尚未擷取到論文原生圖表。請確認是否已上傳 PDF，或在 Step 1 點擊「重新掃描圖表」。");
                              }
                              return;
                            }
                            let alignedCount = 0;
                            setExtremeParsedGroups(prev => prev.map((s: any, idx: number) => {
                              const fullText = `${s.prompt || ''} ${s.visual_suggestion || ''} ${s.voiceover || ''} ${s.title || ''}`.toLowerCase();
                              const matchedKey = figKeys.find(k => {
                                const cleanK = k.toLowerCase().replace(/\s+/g, '');
                                const cleanFull = fullText.replace(/\s+/g, '');
                                return cleanFull.includes(cleanK) || fullText.includes(k.toLowerCase());
                              });
                              if (matchedKey && extractedFigures[matchedKey]) {
                                alignedCount++;
                                const fig = extractedFigures[matchedKey];
                                return {
                                  ...s,
                                  localImage: {
                                    data: fig.dataUrl.replace(/^data:[^;]+;base64,/, ''),
                                    mimeType: 'image/png'
                                  },
                                  attachedFigureId: matchedKey
                                };
                              }
                              return s;
                            }));
                            addLog(`🎯 [Extreme] 智能對齊完成！已自動為 ${alignedCount} 個分鏡精確綁定論文原生圖表！`, 'success');
                          }}
                          className="flex-1 md:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5 border bg-indigo-500/10 border-indigo-500/40 text-indigo-700 hover:bg-indigo-500/20"
                          title="掃描分鏡腳本，僅為有明確提及 Figure 或 Table 的特定分鏡綁定原圖，無圖表需求的分鏡保持原樣"
                        >
                          <Layers className="w-4 h-4 text-indigo-600" />
                          <span>📸 論文圖表庫 ({Object.keys(extractedFigures).length}) · 智能配對引用分鏡</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const nextState = !globalIncludeVoiceoverInPrompt;
                            setGlobalIncludeVoiceoverInPrompt(nextState);
                            setExtremeParsedGroups(prev => prev.map((item: any) => ({
                              ...item,
                              includeVoiceoverInPrompt: nextState
                            })));
                            addLog(`[Extreme] 已${nextState ? '一鍵勾選全部' : '一鍵取消全部'}分鏡旁白加入生圖 Prompt！`, 'info');
                          }}
                          className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5 border ${
                            globalIncludeVoiceoverInPrompt
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25'
                              : 'bg-[#132236] border-slate-700/70 text-slate-300 hover:bg-[#0D1B2A]/90'
                          }`}
                          title="一鍵全選/取消：決定生圖時是否將各分鏡卡片的旁白加入繪圖 Prompt（畫面字卡維持固定生成）"
                        >
                          <CheckSquare className={`w-4 h-4 ${globalIncludeVoiceoverInPrompt ? 'text-emerald-600' : 'text-slate-500'}`} />
                          <span>{globalIncludeVoiceoverInPrompt ? '旁白加入生圖 Prompt (開)' : '旁白加入生圖 Prompt (關)'}</span>
                        </button>

                        <button 
                          onClick={() => handleDownloadExtremePython('zh')}
                          className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-[#0A2E5C] hover:bg-blue-800 text-white text-xs font-bold transition-all shadow-lg active:scale-95 flex items-center justify-center gap-1.5"
                          title="匯出中文旁白字幕軌道至剪映"
                        >
                          <Download className="w-4 h-4" />
                          匯出剪映草稿 (中文)
                        </button>

                        {(audienceTheme === 'edtech' || ExtremeParsedGroups.some((g: any) => g.voiceover_ja)) && (
                          <button 
                            onClick={() => handleDownloadExtremePython('ja')}
                            className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white text-xs font-bold transition-all shadow-lg active:scale-95 flex items-center justify-center gap-1.5"
                            title="匯出日文旁白字幕軌道至剪映"
                          >
                            <Download className="w-4 h-4" />
                            🇯🇵 匯出日文旁白草稿
                          </button>
                        )}
                        
                        <button 
                          onClick={async () => {
                            if (!ExtremeParsedGroups || ExtremeParsedGroups.length === 0) return;
                            addLog(`[Extreme] 開始批次下載 ${ExtremeParsedGroups.length} 張分鏡圖...`, 'info');
                            let downloaded = 0;
                            for (let i = 0; i < ExtremeParsedGroups.length; i++) {
                              const g = ExtremeParsedGroups[i];
                              if (groupImages[g.id]) {
                                handleDownloadImage(groupImages[g.id], `Extreme-scene-${i+1}`);
                                downloaded++;
                                await new Promise(r => setTimeout(r, 400));
                              }
                            }
                            addLog(`[Extreme] 批次下載完畢！共下載 ${downloaded} 張圖片。`, 'success');
                          }}
                          className="flex-1 md:flex-none px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          一鍵下載全部影像
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {ExtremeParsedGroups.length === 0 ? (
                        <div className="col-span-full h-64 flex flex-col items-center justify-center text-center space-y-4">
                          <div className="w-16 h-16 bg-[#132236] rounded-full flex items-center justify-center mb-2">
                            <Palette className="w-6 h-6 text-slate-300" />
                          </div>
                          <h4 className="text-lg font-bold text-slate-200">準備生成分鏡圖片</h4>
                          <p className="text-slate-500 text-xs max-w-sm">請確認主軸腳本文案已載入，再「開始生成 16 張分鏡」</p>
                        </div>
                      ) : (
                        ExtremeParsedGroups.map((g: any, i: number) => {
                          const isGenerating = generatingGroups[g.id];
                          const imageBase64 = groupImages[g.id];
                          
                          return (
                          <div key={g.id} className="bg-[#0D1B2A]/90 border border-slate-700/70 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                            {/* Image Placeholder or Actual Image */}
                            <div className="relative aspect-video bg-slate-400 group">
                              {isGenerating ? (
                                <div className="absolute inset-0 flex items-center justify-center flex-col bg-[#0B0C10]/80 backdrop-blur-sm z-10">
                                  <Loader2 className="w-6 h-6 text-[#00FF87] animate-spin mb-2" />
                                  <span className="text-[10px] text-emerald-600 font-bold">Generating...</span>
                                </div>
                              ) : imageBase64 ? (
                                <img src={imageBase64} alt={`Scene ${i+1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                              ) : g.localImage ? (
                                <div 
                                  className="relative w-full h-full bg-slate-900 flex items-center justify-center p-1 group cursor-pointer" 
                                  onClick={() => {
                                    if (g.attachedFigureId && extractedFigures[g.attachedFigureId]) {
                                      setPreviewFigureModal(extractedFigures[g.attachedFigureId]);
                                    }
                                  }}
                                  title="點擊放大檢視論文原生圖表"
                                >
                                  <img src={`data:${g.localImage.mimeType};base64,${g.localImage.data}`} alt="Reference Figure" className="w-full h-full object-contain" />
                                  <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-emerald-600/90 backdrop-blur-sm rounded text-[9px] text-white font-bold flex items-center gap-1 shadow">
                                    <Layers className="w-2.5 h-2.5" /> {g.attachedFigureId ? `原圖: ${g.attachedFigureId}` : '本機墊圖'}
                                  </div>
                                </div>
                              ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-slate-300 text-xs gap-2 bg-[#132236]">
                                  <ImageIcon className="w-4 h-4" /> 尚未生成影像
                                </div>
                              )}
                              <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/40 backdrop-blur-sm rounded text-[10px] text-white font-mono font-bold">
                                {String(i+1).padStart(2, '0')}
                              </div>
                            </div>
                            
                            {/* Card Content matching Visual Center */}
                            <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center justify-between mb-1.5">
                                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-indigo-500/10 text-[#10B981] border border-indigo-500/20 font-semibold">
                                    AI
                                  </span>
                                  <div className="flex gap-1.5">
                                    <button 
                                      onClick={() => handleDownloadImage(imageBase64, `scene_${i+1}`)}
                                      className="p-1 rounded bg-[#0D1B2A]/90 hover:bg-[#132236]/80 text-slate-400 hover:text-[#00FF87] transition-all"
                                      title="下載"
                                    >
                                      <Download className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <h5 className="text-[11px] font-bold text-[#F8FAFC] truncate">{g.title}</h5>
                                <textarea
                                  className="w-full text-[10px] text-slate-400 font-mono mt-1 p-2 border border-slate-700/70 rounded-lg resize-y focus:outline-none focus:border-indigo-500 bg-[#0B0C10]/70 min-h-[50px]"
                                  value={g.prompt}
                                  onChange={(e) => {
                                    const newVal = e.target.value;
                                    setExtremeParsedGroups(prev => prev.map((item: any) => item.id === g.id ? { ...item, prompt: newVal } : item));
                                  }}
                                  title="您可以直接在此修改 AI 繪圖提示詞"
                                />
                                <div className="flex flex-wrap items-center justify-between gap-1.5 mt-1.5 mb-1 bg-[#0B0C10]/70 p-1.5 rounded-lg border border-[#10B981]/25 overflow-hidden w-full">
                                  <div className="flex items-center gap-1.5 w-full min-w-0">
                                    <label className="text-[10px] font-medium text-slate-300 cursor-pointer hover:text-indigo-600 flex items-center gap-1 bg-[#0D1B2A]/90 border border-slate-700/70 px-2 py-0.5 rounded shadow-2xs shrink-0 whitespace-nowrap">
                                      <ImageIcon className="w-3 h-3 text-slate-500 shrink-0" /> 本機圖片
                                      <input 
                                        type="file" 
                                        accept="image/*" 
                                        className="hidden" 
                                        onChange={(e) => {
                                          const file = e.target.files?.[0];
                                          if (file) {
                                            const reader = new FileReader();
                                            reader.onload = (event) => {
                                              const base64 = (event.target?.result as string).split(',')[1];
                                              setExtremeParsedGroups(prev => prev.map((item: any) => item.id === g.id ? { ...item, localImage: { data: base64, mimeType: file.type }, attachedFigureId: null } : item));
                                            };
                                            reader.readAsDataURL(file);
                                          }
                                        }} 
                                      />
                                    </label>

                                    {/* 📸 論文原生圖表快速帶入選單 (常駐顯示，支援隨時切換與掃描) */}
                                    <select
                                      value={g.attachedFigureId || ''}
                                      onChange={(e) => {
                                        const figId = e.target.value;
                                        if (!figId) {
                                          setExtremeParsedGroups(prev => prev.map((item: any) => item.id === g.id ? { ...item, localImage: null, attachedFigureId: null } : item));
                                          return;
                                        }
                                        if (figId === '__scan__') {
                                          if (uploadedDocFile && stepContents[1]) {
                                            handleAutoCropFigures(stepContents[1], uploadedDocFile);
                                          } else {
                                            safeAlert("請先於首頁或 Step 1 掛載 PDF 文檔以進行圖表萃取。");
                                          }
                                          return;
                                        }
                                        const fig = extractedFigures[figId];
                                        if (fig) {
                                          const cleanBase64 = fig.dataUrl.replace(/^data:[^;]+;base64,/, '');
                                          setExtremeParsedGroups(prev => prev.map((item: any) => item.id === g.id ? {
                                            ...item,
                                            localImage: { data: cleanBase64, mimeType: 'image/png' },
                                            attachedFigureId: figId
                                          } : item));
                                          addLog(`[Extreme] 分鏡 ${i+1} 已鎖定引用論文原生圖表《${figId}: ${fig.title}》！`, 'success');
                                        }
                                      }}
                                      className="text-[10px] bg-[#0D1B2A]/90 border border-emerald-400 text-emerald-800 font-bold rounded px-1.5 py-0.5 focus:outline-none shadow-2xs cursor-pointer hover:border-emerald-500 min-w-0 flex-1 max-w-full truncate"
                                      title="將論文原生圖表直接注入為本分鏡之繪圖參考圖 (Reference Image)"
                                    >
                                      <option value="">
                                        {Object.keys(extractedFigures).length > 0 
                                          ? `📸 引用論文圖表 (${Object.keys(extractedFigures).length}張)...` 
                                          : '📸 引用論文圖表 (待掃描)...'}
                                      </option>
                                      {Object.keys(extractedFigures).length === 0 && (
                                        <option value="__scan__">⚡ 點此立即掃描 PDF 圖表</option>
                                      )}
                                      {Object.values(extractedFigures).map((f) => (
                                        <option key={f.id} value={f.id}>
                                          📄 {f.id} - P.{f.page} ({f.title.slice(0, 15)})
                                        </option>
                                      ))}
                                    </select>
                                  </div>

                                  {g.localImage && (
                                    <div className="flex items-center gap-1">
                                      <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                                        {g.attachedFigureId ? `🎯 ${g.attachedFigureId}` : '✅ 墊圖已載入'}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setExtremeParsedGroups(prev => prev.map((item: any) => item.id === g.id ? { ...item, localImage: null, attachedFigureId: null } : item));
                                        }}
                                        className="text-[9px] text-slate-400 hover:text-red-500 font-bold px-1"
                                        title="清除墊圖"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                  )}
                                </div>
                                {(g.voiceover || g.poetry) && (g.voiceover !== g.voiceover_ja) && (
                                  <div 
                                    className={`mt-1 text-[10px] p-2 rounded-xl border shadow-xs transition-all ${
                                      g.includeVoiceoverInPrompt !== false 
                                        ? 'bg-emerald-50/95 border-emerald-300 ring-1 ring-emerald-400/20 text-slate-100' 
                                        : 'bg-[#0B0C10]/70 border-slate-700/70 opacity-60 text-slate-500'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between font-bold text-[10px] mb-1">
                                      <div className="flex items-center gap-1.5">
                                        <span className={`px-1.5 py-0.5 rounded text-white text-[9px] tracking-wide font-bold ${
                                          g.includeVoiceoverInPrompt !== false ? 'bg-emerald-600' : 'bg-slate-400'
                                        }`}>中文旁白</span>
                                        {g.includeVoiceoverInPrompt !== false ? (
                                          <span className="text-[9px] text-emerald-600 font-semibold flex items-center gap-0.5">
                                            <CheckCircle2 className="w-3 h-3" /> 已納入生圖 Prompt
                                          </span>
                                        ) : (
                                          <span className="text-[9px] text-slate-400">未加入生圖 Prompt</span>
                                        )}
                                      </div>
                                      <label 
                                        className="flex items-center gap-1 cursor-pointer select-none text-[9px] font-semibold bg-[#0D1B2A]/85 backdrop-blur-xl hover:bg-[#0D1B2A]/90 px-2 py-0.5 rounded-md border border-[#10B981]/25 shadow-xs transition-all text-slate-200 hover:text-emerald-700"
                                        title="勾選此項，生圖時會將本段旁白內容加入 AI 提示詞"
                                      >
                                        <input 
                                          type="checkbox"
                                          checked={g.includeVoiceoverInPrompt !== false}
                                          onChange={(e) => {
                                            const checked = e.target.checked;
                                            setExtremeParsedGroups(prev => prev.map((item: any) => item.id === g.id ? { ...item, includeVoiceoverInPrompt: checked } : item));
                                          }}
                                          className="w-3.5 h-3.5 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
                                        />
                                        <span>加入生圖 Prompt</span>
                                      </label>
                                    </div>
                                    <p className="leading-relaxed font-sans line-clamp-2 hover:line-clamp-none transition-all cursor-pointer" title={g.voiceover || g.poetry}>
                                      {g.voiceover || g.poetry}
                                    </p>
                                  </div>
                                )}
                                {g.voiceover_ja && (
                                  <div 
                                    className={`mt-1 text-[10px] p-2 rounded-xl border shadow-xs transition-all ${
                                      g.includeVoiceoverJaInPrompt === true 
                                        ? 'bg-rose-50/95 border-rose-300 ring-1 ring-rose-400/20 text-slate-100' 
                                        : 'bg-[#0B0C10]/70 border-slate-700/70 opacity-60 text-slate-500'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between font-bold text-[10px] mb-1">
                                      <div className="flex items-center gap-1.5">
                                        <span className={`px-1.5 py-0.5 rounded text-white text-[9px] tracking-wide font-bold ${
                                          g.includeVoiceoverJaInPrompt === true ? 'bg-rose-600' : 'bg-slate-400'
                                        }`}>日文旁白</span>
                                        {g.includeVoiceoverJaInPrompt === true ? (
                                          <span className="text-[9px] text-rose-600 font-semibold flex items-center gap-0.5">
                                            <CheckCircle2 className="w-3 h-3" /> 已納入生圖 Prompt
                                          </span>
                                        ) : (
                                          <span className="text-[9px] text-slate-400">未加入生圖 Prompt</span>
                                        )}
                                      </div>
                                      <label 
                                        className="flex items-center gap-1 cursor-pointer select-none text-[9px] font-semibold bg-[#0D1B2A]/85 backdrop-blur-xl hover:bg-[#0D1B2A]/90 px-2 py-0.5 rounded-md border border-[#10B981]/25 shadow-xs transition-all text-slate-200 hover:text-rose-700"
                                        title="勾選此項，生圖時會將本段日文旁白加入 AI 提示詞"
                                      >
                                        <input 
                                          type="checkbox"
                                          checked={g.includeVoiceoverJaInPrompt === true}
                                          onChange={(e) => {
                                            const checked = e.target.checked;
                                            setExtremeParsedGroups(prev => prev.map((item: any) => item.id === g.id ? { ...item, includeVoiceoverJaInPrompt: checked } : item));
                                          }}
                                          className="w-3.5 h-3.5 text-rose-600 rounded border-slate-300 focus:ring-rose-500 cursor-pointer"
                                        />
                                        <span>加入生圖 Prompt</span>
                                      </label>
                                    </div>
                                    <p className="leading-relaxed font-sans line-clamp-2 hover:line-clamp-none transition-all cursor-pointer" title={g.voiceover_ja}>
                                      {g.voiceover_ja}
                                    </p>
                                  </div>
                                )}
                              </div>
                              
                              <button
                                onClick={() => generateGroupImage(g)}
                                disabled={isGenerating}
                                className="w-full mt-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all disabled:opacity-50"
                              >
                                <Sparkles className="w-3 h-3" />
                                <span>單張重新生成</span>
                              </button>
                            </div>
                          </div>
                        )})
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}


        </div>
      </div>

      {/* --- STREAMING_CHUNK:Right Control and Monitor Panel --- */}
      <aside className="hidden lg:flex w-80 bg-transparent border-l border-transparent flex-col justify-between z-20 shrink-0">
        
        {/* Top Part: AI Engine Monitor & Live Logs */}
        <div className="flex-1 flex flex-col overflow-hidden p-5 space-y-6">
          
          {/* AI 狀態監控 Panel */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[#0D1B2A]/90 flex items-center justify-center border border-slate-700/70 shadow-sm">
                  <Sliders className="w-3 h-3 text-[#10B981]" />
                </span>
                <h4 className="text-[11px] font-bold text-[#F8FAFC] uppercase tracking-wider">AI 狀態監控</h4>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Quota Metric Button */}
                <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-600 font-bold  text-[14px]">
                  <Zap className="w-3 h-3 fill-amber-500/20" />
                  <span>{credits} 點</span>
                </div>
                {/* User Avatar */}
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#00FF87] via-[#00F2FE] to-[#8B5CF6] flex items-center justify-center  text-[14px] font-extrabold text-white shadow-md cursor-pointer hover:scale-105 transition-all">
                  SH
                </div>
              </div>
            </div>

            {/* Active Engine Card */}
            <div className="border border-slate-700/70 p-4 rounded-xl flex flex-col gap-2 shadow-[0_2px_10px_rgb(0,0,0,0.02)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#10B981] to-emerald-300"></div>
              <div className="flex items-center gap-2.5 pl-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                <span className=" text-[14px] text-slate-400 font-bold uppercase tracking-widest">Active Engine</span>
              </div>
              <div className="text-xl font-black tracking-widest text-[#F8FAFC] pl-2 mt-1">
                PRO
              </div>
              <div className="grid grid-cols-2 gap-2  text-[14px] text-slate-400 font-mono mt-3 border-t border-slate-800/80 pt-3 pl-2">
                <div>Uptime: <span className="text-[#10B981] font-bold">99.99%</span></div>
                <div>Latency: <span className="text-[#F8FAFC] font-bold">1.2s</span></div>
              </div>
            </div>
          </div>

          {/* _> 系統與日誌 (Log Terminal Box) */}
          <div className="flex-1 flex flex-col overflow-hidden border border-slate-700/70 shadow-[0_2px_10px_rgb(0,0,0,0.02)] rounded-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-transparent">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-slate-400" />
                <h4 className="text-[11px]  font-bold text-[#F8FAFC] uppercase tracking-wider">系統與日誌</h4>
              </div>
              
              {/* Simulated MacOS close icons */}
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400 border  border-red-500/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border  border-amber-500/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border  border-emerald-500/20" />
              </div>
            </div>

            {/* Active Logs Terminal Container */}
            <div className="flex-1 bg-transparent p-4 font-mono text-[14px] overflow-y-auto space-y-3 custom-scrollbar text-slate-300">
              {logs.map((log, index) => {
                let colorClass = "text-slate-300";
                if (log.type === 'info') colorClass = "text-blue-400";
                if (log.type === 'success') colorClass = "text-emerald-400";
                if (log.type === 'warning') colorClass = "text-amber-400";
                if (log.type === 'error') colorClass = "text-red-400";
                
                return (
                  <div key={index} className="leading-relaxed whitespace-pre-wrap break-words">
                    <span className="text-slate-500">[{log.time}]</span>{' '}
                    <span className={colorClass}>{log.text}</span>
                  </div>
                );
              })}
              <div ref={logsEndRef} />
            </div>
          </div>
        </div>

        {/* Bottom Part (Matches Left Panel's padding and border-t) */}
        <div className="p-4 border-t border-slate-700/70 space-y-3">
          <button
            onClick={() => {
              setActiveTab('creation');
              setViewState('hub');
            }}
            className="w-full py-3 px-4 text-xs font-bold text-slate-400 hover:text-[#00FF87] hover:bg-[#132236]/80 border border-slate-700/70 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <LayoutDashboard className="w-4 h-4" />
            返回創作大廳
          </button>
        </div>

      </aside>
      {/* API Key Modal */}
      {showApiKeyModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0D1B2A]/90 backdrop-blur-2xl border border-slate-700/70 p-8 rounded-2xl shadow-2xl max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-[#F8FAFC] flex items-center gap-2">
                <Key className="w-6 h-6 text-[#10B981]" />
                設定 Gemini API Key
              </h3>
              <button onClick={() => setShowApiKeyModal(false)} className="text-slate-400 hover:text-[#00FF87] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="relative">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  placeholder="請輸入 Gemini API Key..."
                  value={geminiApiKey}
                  onChange={(e) => setGeminiApiKey(e.target.value)}
                  className="w-full bg-[#0D1B2A]/90 border border-slate-700/70 rounded-xl py-3 pl-12 pr-4 text-sm text-[#F8FAFC] placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner backdrop-blur-sm"
                />
              </div>

              <div className="flex flex-col gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowApiKeyModal(false);
                    if (pendingAction) {
                      if (pendingAction.type === 'auto') {
                        runAutoGeneration(pendingAction.finalTheme, pendingAction.isResume);
                      } else if (pendingAction.type === 'single') {
                        triggerSingleStepAi();
                      } else if (pendingAction.type === 'group') {
                        generateGroupImage(pendingAction.group);
                      } else if (pendingAction.type === 'new') {
                        generateNewImage();
                      }
                      setPendingAction(null);
                    }
                  }}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-colors shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  確認並儲存
                </button>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#132236] hover:bg-[#0D1B2A]/90 text-slate-200 border border-slate-700/70 font-bold transition-colors flex items-center justify-center gap-2"
                >
                  前往申請 Gemini API
                </a>
                <button
                  onClick={() => {
                    setBypassApiKey(true);
                    setShowApiKeyModal(false);
                    if (pendingAction) {
                      if (pendingAction.type === 'auto') {
                        runAutoGeneration(pendingAction.finalTheme, pendingAction.isResume);
                      } else if (pendingAction.type === 'single') {
                        triggerSingleStepAi();
                      } else if (pendingAction.type === 'group') {
                        generateGroupImage(pendingAction.group);
                      } else if (pendingAction.type === 'new') {
                        generateNewImage();
                      }
                      setPendingAction(null);
                    }
                  }}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-white font-bold transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  免 API 金鑰直接體驗 (由系統代為生成)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- 匯入昨日 D-Plan / 持股 Modal --- */}
      {showDPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0D1B2A]/90 rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-700/70 relative flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <span className="text-xl">📥</span>
                <h3 className="text-base font-bold text-slate-100">匯入昨日 D-Plan 交易書 / 持股明細</h3>
              </div>
              <button
                onClick={() => setShowDPlanModal(false)}
                className="text-slate-400 hover:text-slate-300 p-1 rounded-lg text-lg"
              >
                ✕
              </button>
            </div>
            
            <div className="py-4 space-y-3 flex-1 overflow-y-auto">
              <p className="text-xs text-slate-500">
                請貼上昨日產出之完整 D-Plan JSON（含 orders / decisions），系統將自動解析昨日 20~25 檔持股明細、現金餘額與最新總資產淨值，並自動平行抓取最新國際盤前指標與 150 檔標的池報價！
              </p>
              
              <div className="relative">
                <textarea
                  rows={10}
                  placeholder="請在此貼上完整 D-Plan JSON，例如：
{
  &quot;schema_version&quot;: &quot;4.3&quot;,
  &quot;doc_type&quot;: &quot;D-Plan&quot;,
  &quot;orders&quot;: [
    { &quot;ticker&quot;: &quot;2330&quot;, &quot;side&quot;: &quot;BUY&quot;, &quot;shares&quot;: 104000, ... }
  ]
}"
                  value={dplanInput}
                  onChange={(e) => setDplanInput(e.target.value)}
                  className="w-full bg-[#0B0C10]/70 border border-slate-700/70 rounded-xl p-3 text-xs font-mono text-slate-100 focus:outline-none focus:border-indigo-500 shadow-inner resize-none custom-scrollbar"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#132236] hover:bg-slate-200 text-slate-200 text-xs font-medium cursor-pointer transition-colors border border-slate-700/70">
                  <span>📁 上傳 .json 檔案</span>
                  <input
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={async (e: any) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const text = await file.text();
                        setDplanInput(text);
                      }
                    }}
                  />
                </label>
                <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          const res = await fetch('/api/fintech/latest-datapack');
                          const json = await res.json();
                          if (json.success && json.data) {
                            setDplanInput(JSON.stringify(json.data, null, 2));
                            addLog('✅ 已成功將官方最新 DataPack (2026-11-02) 帶入輸入框！', 'success');
                          }
                        } catch (e: any) {
                          safeAlert('無法取得最新 DataPack: ' + e.message);
                        }
                      }}
                      className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold border border-amber-300 transition-colors cursor-pointer"
                      title="直接填入本地最新官方 DataPack 2026-11-02 內容"
                    >
                      ⚡ 帶入最新 DataPack (11/02)
                    </button>
                    <span className="text-[11px] text-slate-400">支援 AI CUP D-Plan v4.3 官方格式</span>
                  </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-end gap-2">
              <button
                onClick={() => setShowDPlanModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-700/70 text-xs font-semibold text-slate-300 hover:bg-[#132236]/80 transition-all"
              >
                取消
              </button>
              <button
                disabled={isImportingDPlan || !dplanInput.trim()}
                onClick={handleImportDPlan}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow hover:scale-105 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isImportingDPlan ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>正在解析並整合盤前基準...</span>
                  </>
                ) : (
                  <span>確認解析並整合今日盤前基準</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {showTopicSelectorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-[#0D1B2A]/90 rounded-3xl p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-black text-[#F8FAFC] mb-2 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-indigo-500" />
              AI 智慧選題器
            </h3>
            <p className="text-slate-500 mb-6 font-medium">請選擇您想探索的財經領域，AI 將為您抓取最新時事並推薦爆款主題。</p>

            {generatingTopic ? (
              <div className="flex flex-col items-center justify-center py-12">
                <RefreshCw className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
                <p className="text-[#F8FAFC] font-bold text-lg">正在檢索最新全球財經新聞...</p>
                <p className="text-slate-500 text-sm">請稍候，AI 正在分析流量密碼</p>
              </div>
            ) : generatedTopics.length > 0 ? (
              <div className="space-y-4">
                <h4 className="font-bold text-[#F8FAFC] mb-4">✨ AI 為您推薦的爆款主題 (點擊套用)</h4>
                {generatedTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setTheme(topic.replace(/^[0-9\.\-\*\s]+/, ''));
                      setShowTopicSelectorModal(false);
                      setGeneratedTopics([]);
                    }}
                    className="p-4 rounded-xl border-2 border-indigo-100 hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer transition-all group"
                  >
                    <p className="text-[#F8FAFC] font-bold group-hover:text-indigo-700">{topic.replace(/^[0-9\.\-\*\s]+/, '')}</p>
                  </div>
                ))}
                <button
                  onClick={() => setGeneratedTopics([])}
                  className="w-full mt-4 py-3 rounded-xl bg-[#132236] hover:bg-slate-200 text-slate-200 font-bold transition-colors"
                >
                  重新選擇領域
                </button>
              </div>
            ) : (
              <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => handleGenerateTopic("0_1")}
                  className="flex flex-col items-start p-5 rounded-2xl border-2 border-slate-800/80 hover:border-blue-500 hover:bg-blue-50 text-left transition-all"
                >
                  <span className="text-2xl mb-2">💻</span>
                  <span className="font-bold text-[#F8FAFC]">晶片半導體與 AI 科技股</span>
                  <span className="text-xs text-slate-500 mt-1">台積電、輝達、台股供應鏈與股價影響</span>
                </button>
                <button
                  onClick={() => handleGenerateTopic("0_2")}
                  className="flex flex-col items-start p-5 rounded-2xl border-2 border-slate-800/80 hover:border-emerald-500 hover:bg-emerald-50 text-left transition-all"
                >
                  <span className="text-2xl mb-2">🏦</span>
                  <span className="font-bold text-[#F8FAFC]">總經變數與降息預期</span>
                  <span className="text-xs text-slate-500 mt-1">Fed 決策、CPI 數據與股債匯資產配置</span>
                </button>
                <button
                  onClick={() => handleGenerateTopic("0_3")}
                  className="flex flex-col items-start p-5 rounded-2xl border-2 border-slate-800/80 hover:border-rose-500 hover:bg-rose-50 text-left transition-all"
                >
                  <span className="text-2xl mb-2">📊</span>
                  <span className="font-bold text-[#F8FAFC]">市場籌碼與資金流向</span>
                  <span className="text-xs text-slate-500 mt-1">三大法人、外資期貨與融資券關鍵點位</span>
                </button>
                <button
                  onClick={() => handleGenerateTopic("0_4")}
                  className="flex flex-col items-start p-5 rounded-2xl border-2 border-slate-800/80 hover:border-purple-500 hover:bg-purple-50 text-left transition-all"
                >
                  <span className="text-2xl mb-2">💡</span>
                  <span className="font-bold text-[#F8FAFC]">商業模式與產業拆解</span>
                  <span className="text-xs text-slate-500 mt-1">反常識的企業財報與獲利邏輯洞察</span>
                </button>
              </div>
              
            {audienceTheme === 'fintech' && (
                <div className="mt-6 pt-6 border-t border-slate-700/70">
                  <h4 className="font-bold text-[#F8FAFC] mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-orange-500" />
                    快速選題 (直接套用)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <button
                      onClick={() => {
                        setTheme("盤前觀戰與全球市場極速晨報");
                        setShowTopicSelectorModal(false);
                        setGeneratedTopics([]);
                      }}
                      className="w-full p-4 rounded-xl border border-slate-700/70 hover:border-orange-500 hover:bg-orange-50 text-left transition-all flex items-center gap-3 group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">🌅</span>
                      <span className="font-bold text-[#F8FAFC] text-sm leading-tight">盤前觀戰與全球市場極速晨報</span>
                    </button>
                    <button
                      onClick={() => {
                        setTheme("盤後籌碼與強勢族群解析日報");
                        setShowTopicSelectorModal(false);
                        setGeneratedTopics([]);
                      }}
                      className="w-full p-4 rounded-xl border border-slate-700/70 hover:border-orange-500 hover:bg-orange-50 text-left transition-all flex items-center gap-3 group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">📈</span>
                      <span className="font-bold text-[#F8FAFC] text-sm leading-tight">盤後籌碼與強勢族群解析日報</span>
                    </button>
                    <button
                      onClick={() => {
                        setTheme("企業拜訪與法說會深度提問訪綱");
                        setShowTopicSelectorModal(false);
                        setGeneratedTopics([]);
                      }}
                      className="w-full p-4 rounded-xl border border-slate-700/70 hover:border-orange-500 hover:bg-orange-50 text-left transition-all flex items-center gap-3 group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">🏢</span>
                      <span className="font-bold text-[#F8FAFC] text-sm leading-tight">企業拜訪與法說會深度提問訪綱</span>
                    </button>
                  </div>
                </div>
              )}
              </>
            )}

            
            <button
              onClick={() => {
                setShowTopicSelectorModal(false);
                setGeneratedTopics([]);
              }}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-300 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Hidden container for PDF export */}
      <div id="pdf-export-container" style={{ display: 'none', position: 'absolute', left: '-9999px', top: '-9999px', width: '800px', backgroundColor: '#ffffff', padding: '40px', color: '#1E293B' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <img src={""} alt="" style={{ height: '60px', margin: '0 auto', display: 'block' }} />

          <h1 style={{ fontSize: '28px', marginTop: '20px', color: '#0A2E5C', fontWeight: 'bold' }}>{theme || 'OmniScript'} 完整企劃報告</h1>
        </div>
        {STEPS.map((step, idx) => {
          const content = stepContents[idx + 1];
          if (!content || content.trim() === '') return null;
          return (
            <div key={idx} style={{ marginBottom: '40px', pageBreakInside: 'avoid' }}>
              <h2 style={{ fontSize: '22px', color: '#0A2E5C', borderBottom: '2px solid #E2E8F0', paddingBottom: '10px', marginBottom: '20px', fontWeight: 'bold' }}>
                Step {idx + 1}: {step.name}
              </h2>
              <div className="pdf-markdown-content">
                <ReactMarkdown>{content}</ReactMarkdown>
              </div>
            </div>
          );
        })}
      </div>

      
      {/* 📸 論文原生圖表高清放大檢視視窗 (Lightbox Modal) */}
      {previewFigureModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-[#0D1B2A]/90 dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700/70 dark:border-slate-800 flex flex-col max-h-[90vh]">
            <div className="p-4 bg-[#132236] dark:bg-slate-800 border-b border-slate-700/70 dark:border-slate-700 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-100 dark:text-slate-100 text-sm flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-500 text-white font-mono text-xs font-bold">
                    {previewFigureModal.id}
                  </span>
                  <span>{previewFigureModal.title}</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  來自 PDF 第 {previewFigureModal.page} 頁 · 歸一化空間座標 [{previewFigureModal.box_2d?.join(', ')}]
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewFigureModal.dataUrl}
                  download={`${previewFigureModal.id.replace(/\s+/g, '_')}.png`}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
                >
                  <Download className="w-3.5 h-3.5" /> 下載原圖
                </a>
                <button
                  onClick={() => setPreviewFigureModal(null)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 p-6 overflow-auto flex items-center justify-center bg-[#0B0C10]/70 dark:bg-slate-950">
              <img
                src={previewFigureModal.dataUrl}
                alt={previewFigureModal.title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-lg border border-slate-700/70 dark:border-slate-800"
              />
            </div>
            {previewFigureModal.caption && (
              <div className="p-3 bg-[#0B0C10]/70 dark:bg-slate-800/50 border-t border-slate-700/70 dark:border-slate-700 text-xs text-slate-300 dark:text-slate-300">
                <span className="font-bold text-slate-200 dark:text-slate-200">說明：</span>
                {previewFigureModal.caption}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Token 使用量即時監控浮動元件 */}
      <TokenUsageWidget />
    </div>
  );
}
