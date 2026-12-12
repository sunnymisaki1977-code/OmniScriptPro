// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  LayoutDashboard, FileText, Image as ImageIcon, 
  Play, Pause, Sparkles, 
  Terminal, UploadCloud, ChevronRight, ChevronLeft,
  Database, Video, Search, Music, Facebook,
  Sliders, RefreshCw, Key, 
  Check, Volume2, Download, Zap, X,
  Palette, BookOpen, Lock, Trash2, Menu,
  Square, FileCode, Filter, GraduationCap, EyeOff, Eye, PenLine, Loader2, Star, Compass 
} from 'lucide-react';

// ============================================================================
// 🎨 四套精品美學配色系統 (Unified Design Tokens & Palettes)
// ============================================================================
export const APP_COLOR_PALETTES: Record<string, any> = {
  coastal_mist: {
    id: 'coastal_mist',
    name: '方案一：晨霧海鹽與赤陶金',
    shortName: '晨霧海鹽',
    englishName: 'Coastal Mist & Terracotta',
    badge: '旗艦亮色 · 高通透',
    desc: '海鹽亞麻白 × 深愛琴海藍 × 赤陶暖金，視野明亮通透、最襯托實景與視覺作品',
    isDark: false,
    swatches: ['#0E7490', '#D97706', '#F8FAFC'],
    rootBg: 'radial-gradient(circle at top right, #E0F2FE 0%, #F8FAFC 45%, #F1F5F9 100%)',
    ambientGradient: 'from-cyan-400/20 via-amber-300/15 to-sky-300/20',
    sidebarBg: 'bg-white/88 backdrop-blur-xl border-r border-slate-200/80',
    headerBg: 'bg-white/80 backdrop-blur-md border-b border-slate-200/75',
    cardBg: 'bg-white/95',
    cardSubBg: 'bg-slate-50/95',
    elevatedBg: 'bg-cyan-50/75',
    borderColor: 'border-cyan-700/20',
    borderSubtle: 'border-slate-200/85',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    textMuted: 'text-slate-400',
    accentText: 'text-cyan-700',
    accentWarmText: 'text-amber-600',
    accentGradient: 'from-cyan-700 via-teal-600 to-amber-500',
    primaryBtn: 'bg-gradient-to-r from-cyan-700 via-teal-600 to-cyan-600 text-white font-bold shadow-[0_6px_18px_rgba(14,116,144,0.25)] hover:brightness-105',
    secondaryBtn: 'bg-amber-500/12 hover:bg-amber-500/20 text-amber-800 border border-amber-300/80',
    navActive: 'bg-cyan-700/10 text-cyan-800 border-cyan-600/40 shadow-2xs',
    navHover: 'text-slate-600 border-transparent hover:text-cyan-800 hover:bg-slate-100/80',
    inputBg: 'bg-white border-slate-300/90 text-slate-900 placeholder-slate-400 focus:border-cyan-600',
    pillActive: 'bg-cyan-700 text-white border-cyan-700 shadow-xs',
    pillInactive: 'bg-white text-slate-600 border-slate-200 hover:border-cyan-500 hover:text-cyan-800',
    logBg: 'bg-slate-900 text-slate-200 border-slate-800',
    dotColor: 'bg-cyan-600',
    chunkActiveBg: 'bg-amber-50/90 border-l-4 border-l-amber-500 border-amber-300 shadow-md',
    chunkIdleBg: 'bg-white/90 border-l-4 border-l-transparent border-slate-200 hover:border-cyan-300'
  },
  kyoto_moss: {
    id: 'kyoto_moss',
    name: '方案二：京都嵐山・暮林苔綠與和紙金',
    shortName: '京都苔綠',
    englishName: 'Kyoto Moss & Washi Gold',
    badge: '人文深色 · 溫潤沉穩',
    desc: '嵐山暮林墨綠 × 翡翠竹青 × 和紙鎏金，溫潤不刺眼、富有文化底蘊與電影質感',
    isDark: true,
    swatches: ['#10B981', '#F59E0B', '#111916'],
    rootBg: 'radial-gradient(circle at top right, #1A2E26 0%, #111C18 52%, #0B120F 100%)',
    ambientGradient: 'from-emerald-500/18 via-amber-500/12 to-teal-600/18',
    sidebarBg: 'bg-[#121E1A]/92 backdrop-blur-xl border-r border-emerald-900/60',
    headerBg: 'bg-[#121E1A]/85 backdrop-blur-md border-b border-emerald-900/50',
    cardBg: 'bg-[#172621]/95',
    cardSubBg: 'bg-[#0F1915]/95',
    elevatedBg: 'bg-[#1E302A]/90',
    borderColor: 'border-emerald-700/45',
    borderSubtle: 'border-emerald-900/60',
    textPrimary: 'text-[#F2F6F4]',
    textSecondary: 'text-[#B4C6BE]',
    textMuted: 'text-[#758D83]',
    accentText: 'text-emerald-400',
    accentWarmText: 'text-amber-400',
    accentGradient: 'from-emerald-400 via-teal-300 to-amber-400',
    primaryBtn: 'bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 text-slate-950 font-bold shadow-[0_6px_20px_rgba(16,185,129,0.25)] hover:brightness-105',
    secondaryBtn: 'bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 border border-amber-400/35',
    navActive: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/45 shadow-xs',
    navHover: 'text-[#9DB0A8] border-transparent hover:text-emerald-300 hover:bg-emerald-950/60',
    inputBg: 'bg-[#0F1915] border-emerald-800/70 text-[#F2F6F4] placeholder-[#688076] focus:border-amber-400/70',
    pillActive: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 border-emerald-400 shadow-xs',
    pillInactive: 'bg-[#121E1A] text-[#9DB0A8] border-emerald-900/70 hover:border-emerald-500/60 hover:text-emerald-300',
    logBg: 'bg-[#0A100E] text-emerald-100/90 border-emerald-900/60',
    dotColor: 'bg-emerald-400',
    chunkActiveBg: 'bg-emerald-950/60 border-l-4 border-l-amber-400 border-emerald-500/60 shadow-lg',
    chunkIdleBg: 'bg-[#131F1B]/80 border-l-4 border-l-transparent border-emerald-900/50 hover:border-emerald-700/60'
  },
  nordic_fjord: {
    id: 'nordic_fjord',
    name: '方案三：北歐極光・峽灣深靛與珊瑚橘',
    shortName: '北歐極光',
    englishName: 'Nordic Fjord & Sunset Coral',
    badge: '現代深色 · 視覺張力',
    desc: '挪威峽灣深靛 × 冰河極光青 × 晚霞珊瑚橘，冷暖層次分明、極具現代探索感',
    isDark: true,
    swatches: ['#06B6D4', '#FB7185', '#0B1120'],
    rootBg: 'radial-gradient(circle at top right, #162B45 0%, #0E1628 52%, #080D18 100%)',
    ambientGradient: 'from-cyan-500/20 via-rose-500/12 to-indigo-500/18',
    sidebarBg: 'bg-[#10192B]/92 backdrop-blur-xl border-r border-cyan-900/50',
    headerBg: 'bg-[#10192B]/85 backdrop-blur-md border-b border-cyan-900/45',
    cardBg: 'bg-[#152136]/95',
    cardSubBg: 'bg-[#0C1322]/95',
    elevatedBg: 'bg-[#1C2C47]/90',
    borderColor: 'border-cyan-700/45',
    borderSubtle: 'border-slate-800/80',
    textPrimary: 'text-slate-50',
    textSecondary: 'text-slate-300',
    textMuted: 'text-slate-400',
    accentText: 'text-cyan-400',
    accentWarmText: 'text-rose-400',
    accentGradient: 'from-cyan-400 via-sky-400 to-rose-400',
    primaryBtn: 'bg-gradient-to-r from-cyan-400 via-sky-400 to-rose-400 text-slate-950 font-bold shadow-[0_6px_20px_rgba(6,182,212,0.28)] hover:brightness-105',
    secondaryBtn: 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-400/35',
    navActive: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/45 shadow-xs',
    navHover: 'text-slate-400 border-transparent hover:text-cyan-300 hover:bg-cyan-950/50',
    inputBg: 'bg-[#0C1322] border-cyan-800/60 text-slate-50 placeholder-slate-500 focus:border-cyan-400',
    pillActive: 'bg-gradient-to-r from-cyan-500 to-sky-500 text-slate-950 border-cyan-400 shadow-xs',
    pillInactive: 'bg-[#10192B] text-slate-400 border-slate-700/80 hover:border-cyan-400/60 hover:text-cyan-300',
    logBg: 'bg-[#080D18] text-slate-200 border-cyan-950/70',
    dotColor: 'bg-cyan-400',
    chunkActiveBg: 'bg-cyan-950/50 border-l-4 border-l-rose-400 border-cyan-500/60 shadow-lg',
    chunkIdleBg: 'bg-[#121C30]/80 border-l-4 border-l-transparent border-slate-800 hover:border-cyan-700/60'
  },
  champagne_sand: {
    id: 'champagne_sand',
    name: '方案四：香檳砂岩與莫蘭迪霧藍',
    shortName: '香檳砂岩',
    englishName: 'Champagne Sand & Morandi',
    badge: '暖調護眼 · 紙本質感',
    desc: '羊皮紙暖白 × 莫蘭迪霧藍 × 古銅琥珀，低藍光柔和護眼、宛如精裝旅遊雜誌排版',
    isDark: false,
    swatches: ['#3B6E8C', '#B45309', '#FAF7F2'],
    rootBg: 'radial-gradient(circle at top right, #F3ECE1 0%, #FAF7F2 50%, #F2ECE3 100%)',
    ambientGradient: 'from-amber-300/20 via-stone-300/20 to-sky-300/15',
    sidebarBg: 'bg-[#FCFBF8]/90 backdrop-blur-xl border-r border-stone-200/90',
    headerBg: 'bg-[#FCFBF8]/82 backdrop-blur-md border-b border-stone-200/80',
    cardBg: 'bg-[#FFFDF9]/95',
    cardSubBg: 'bg-[#F5F0E6]/90',
    elevatedBg: 'bg-[#EFE8DC]/85',
    borderColor: 'border-stone-300/90',
    borderSubtle: 'border-stone-200/90',
    textPrimary: 'text-stone-900',
    textSecondary: 'text-stone-600',
    textMuted: 'text-stone-400',
    accentText: 'text-[#2C5E7A]',
    accentWarmText: 'text-amber-700',
    accentGradient: 'from-[#2C5E7A] via-[#4A7C9B] to-amber-600',
    primaryBtn: 'bg-gradient-to-r from-[#2C5E7A] to-[#3B6E8C] text-white font-bold shadow-[0_6px_18px_rgba(44,94,122,0.22)] hover:brightness-105',
    secondaryBtn: 'bg-amber-600/12 hover:bg-amber-600/20 text-amber-900 border border-amber-400/60',
    navActive: 'bg-[#2C5E7A]/12 text-[#234C63] border-[#3B6E8C]/40 shadow-2xs',
    navHover: 'text-stone-600 border-transparent hover:text-[#2C5E7A] hover:bg-stone-100/80',
    inputBg: 'bg-white border-stone-300 text-stone-900 placeholder-stone-400 focus:border-[#3B6E8C]',
    pillActive: 'bg-[#2C5E7A] text-white border-[#2C5E7A] shadow-xs',
    pillInactive: 'bg-[#FFFDF9] text-stone-600 border-stone-300 hover:border-[#3B6E8C] hover:text-[#2C5E7A]',
    logBg: 'bg-stone-900 text-stone-200 border-stone-800',
    dotColor: 'bg-[#3B6E8C]',
    chunkActiveBg: 'bg-amber-50/90 border-l-4 border-l-amber-600 border-amber-300 shadow-md',
    chunkIdleBg: 'bg-[#FFFDF9] border-l-4 border-l-transparent border-stone-200 hover:border-stone-400'
  }
};


// ============================================================================
// 📸 PDF 原生圖表自動辨識與無損向量裁切引擎 (Self-Contained)
// ============================================================================
export interface FigureCatalogItem {
  id: string;
  title: string;
  page: number;
  box_2d: [number, number, number, number];
  caption?: string;
}

export interface ExtractedFigure {
  id: string;
  title: string;
  page: number;
  dataUrl: string;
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
  if (!pdfBase64 || !catalog || catalog.length === 0) return {};

  const pdfjsLib = await ensurePdfJsLoaded();
  const pdfBytes = base64ToUint8Array(pdfBase64);
  const loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
  const pdfDoc = await loadingTask.promise;
  const totalPages = pdfDoc.numPages;

  const results: Record<string, ExtractedFigure> = {};
  const pageMap = new Map<number, FigureCatalogItem[]>();
  for (const item of catalog) {
    const p = Math.min(Math.max(1, item.page), totalPages);
    if (!pageMap.has(p)) pageMap.set(p, []);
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

      await page.render({ canvasContext: pageCtx, viewport }).promise;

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

          if (sw < 20 || sh < 20) continue;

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
          if (onProgress) onProgress(processedCount, totalFigures, item.id);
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
    id: 'gemini-2.5-flash-image', 
    name: 'Nano Banana',
    desc: 'Nano Banana 系列的先驅模型，享受更優質的體驗、更快的生成速度與更低的 API 價格。'
  },
  {
    id: 'gemini-3.1-flash-image',
    name: 'Nano Banana 2',
    desc: '用途最廣泛的模型，兼顧速度與最先進的 4K 生成技術、世界知識和可靠的文字轉譯功能。'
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

  const fmtCost = (v: number) => v < 0.0001 ? '<$0.0001' : `$${v.toFixed(4)}`;
  const fmtNum  = (v: number) => Number(v).toLocaleString();

  return (
    <div style={{
      position: 'fixed', bottom: 16, right: 16, zIndex: 9999,
      background: 'rgba(15,23,42,0.92)', border: '1px solid rgba(148,163,184,0.25)',
      borderRadius: 12, padding: isOpen ? '12px 16px' : '8px 14px',
      color: '#e2e8f0', fontSize: 12, fontFamily: 'monospace',
      boxShadow: '0 8px 28px rgba(0,0,0,0.28)', minWidth: isOpen ? 260 : 'auto',
      cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.2s',
    }} onClick={() => setIsOpen(o => !o)}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 14 }}>📊</span>
        <span style={{ color: '#94a3b8' }}>{summary.totalCalls} calls</span>
        <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>{fmtNum(summary.totalTokens)} tk</span>
        <span style={{ color: '#34d399', fontWeight: 'bold' }}>{fmtCost(summary.totalCostUsd)}</span>
        <span style={{ color: '#64748b', fontSize: 10 }}>{isOpen ? '▲' : '▼'}</span>
      </div>
      {isOpen && (
        <div style={{ marginTop: 10 }}>
          <div style={{ color: '#64748b', marginBottom: 6, fontSize: 11 }}>本 Session 累計</div>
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
                <tr key={String(label)}>
                  <td style={{ color: '#94a3b8', padding: '2px 0', paddingRight: 12 }}>{label}</td>
                  <td style={{ color: '#e2e8f0', textAlign: 'right' }}>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            onClick={(e) => { e.stopPropagation(); clearLocalSummary(); setSummary(getLocalSummary()); }}
            style={{ marginTop: 10, width: '100%', padding: '4px 0', background: '#1e293b', border: '1px solid #475569', color: '#94a3b8', borderRadius: 6, cursor: 'pointer', fontSize: 11 }}>
            🗑 清除本 Session 統計
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// --- 結合 Vercel 邏輯與 Gemini Canva API 的生成函數 (支援串流) ---
// ============================================================================
async function callVercelApi(stepId, context, audienceTheme, userApiKey = "", onStreamChunk = null) {
    return await callVercelApiSingleStep(stepId, context, audienceTheme, userApiKey, onStreamChunk);
}

async function callVercelApiSingleStep(stepId, context, audienceTheme, userApiKey = "", onStreamChunk = null) {
    const apiKey = userApiKey || (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__ ? (window as any).__GEMINI_API_KEY__ : "");
    const VERCEL_API_URL = 'https://omni-script-pro.vercel.app/api/generate-all';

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
            returnPromptOnly: true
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
    const finalPrompt = vercelData.prompt; 
    const responseSchema = vercelData.schema;
    const isSearchEnabled = vercelData.isSearchEnabled;

    if (!finalPrompt) {
        throw new Error("Vercel API 沒有回傳有效的 Prompt");
    }

    const now = new Date(); 
    const currentDate = now.toLocaleDateString('zh-TW', { timeZone: 'Asia/Taipei', year: 'numeric', month: 'long', day: 'numeric' });
    const isoTimestamp = new Date().toISOString();
    const today = now.toLocaleDateString('en-CA', { timeZone: 'Asia/Taipei' });    

    const isFintech = audienceTheme === 'fintech';
    const isProposal = audienceTheme === 'proposal';
    const isThesis = audienceTheme === 'thesis';
    const systemInstructionText = isFintech
        ? `【絕對時間定錨與強制搜尋指令】：\n系統精確時間戳記：${isoTimestamp}\n今天是 ${currentDate}（標準格式：${today}）。\n請務必強制調用 Google 搜尋工具，檢索今天（以 ${today} 基準）最新市場情報、隔夜美股與即時總經時事進行深度分析。`
        : (isProposal
            ? `你是一位兼具世界級科研敏銳度與專業學術轉化能力的「頂尖科學文獻架構師」與「影音視覺導演」。現在參考時間是 ${currentDate}。\n請客觀、精準、結構化地解讀使用者提供的文獻與多模態資料，深入理解文獻原創架構、圖表與數據，嚴禁憑空捏造無根據的內容。`
            : (isThesis
                ? `你是一位頂尖學術轉化專家與內容策展人。現在參考時間是 ${currentDate}。\n請將學術文獻轉化為深入淺出、具啟發性的企劃底稿。`
                : `你是一位嚴謹客觀的文史、旅遊、美學與文化企劃專家。現在參考時間是 ${currentDate}。\n請務必專注以目標主題【${context.theme || '指定主題'}】為唯一核心進行文獻查證，嚴禁偏離主題！`));

    const geminiDocFile = context.uploadedDocFile;
    const shouldInjectDoc = geminiDocFile && geminiDocFile.base64 && (stepId === 1 || String(stepId).startsWith('1'));

    const contentParts: any[] = [];
    if (shouldInjectDoc) {
        const cleanBase64 = geminiDocFile.base64.replace(/^data:[^;]+;base64,/, '');
        contentParts.push({
            inlineData: { mimeType: geminiDocFile.type, data: cleanBase64 }
        });
        contentParts.push({
            text: `【🎯 原始多模態文檔全保真直讀指示】：\n上方已注入使用者上傳之原始文檔 (${geminiDocFile.name})。請利用 Gemini 原生多模態視覺能力翻閱文檔中的所有原生圖表與數據表格。` + (
                (stepId === 1 || String(stepId).startsWith('1'))
                    ? `\n【⚡ 核心任務：原生圖表空間座標索引】請務必在文獻分析底稿的最末尾，輸出下方格式之結構化圖表目錄：\n[FIGURE_CATALOG_START]\n[\n  {\n    "id": "Figure 1",\n    "title": "圖表標題或主要概念",\n    "page": 3,\n    "box_2d": [120, 85, 450, 915],\n    "caption": "簡要說明"\n  }\n]\n[FIGURE_CATALOG_END]`
                    : ''
            )
        });
    }
    contentParts.push({ text: finalPrompt });

    const isTopicStep = String(stepId).startsWith('0');
    const useThinking = audienceTheme === 'fintech' && !isTopicStep;

    const geminiPayload: any = {
        systemInstruction: { parts: [{ text: systemInstructionText }] },
        contents: [{ parts: contentParts }],
        generationConfig: {
            maxOutputTokens: useThinking ? 32768 : (String(stepId).startsWith('2') ? 16384 : 8192),
            ...(useThinking ? { thinkingConfig: { thinkingBudget: 16384 } } : {})
        }
    };

    const activeSearchEnabled = Boolean(isSearchEnabled) && !shouldInjectDoc;
    if (activeSearchEnabled) {
        geminiPayload.tools = [{ "google_search": {} }];
    } else if (responseSchema) {
        geminiPayload.generationConfig.responseMimeType = "application/json";
        geminiPayload.generationConfig.responseSchema = responseSchema;
    }
    
    let targetModel = useThinking 
        ? 'gemini-3-flash-thinking' 
        : (shouldInjectDoc ? 'gemini-3.1-flash-preview' : 'gemini-2.5-flash');
    let streamApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:streamGenerateContent?alt=sse&key=${apiKey}`;
    const _callStartMs = Date.now();
    let cleanText = "";
    let usageMetadata = null;

    try {
        let aiResponse = await fetch(streamApiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
            body: JSON.stringify(geminiPayload)
        });

        if (!aiResponse.ok && (aiResponse.status === 404 || aiResponse.status === 403 || aiResponse.status === 400)) {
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
                headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
                body: JSON.stringify(geminiPayload)
            });
        }

        if (!aiResponse.ok) {
            let errorDetails = "";
            try { const errData = await aiResponse.json(); errorDetails = errData.error?.message || ""; } catch(e) {}
            throw new Error(`Google API 錯誤: ${aiResponse.status} - ${errorDetails}`);
        }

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
        } else {
            const data = await aiResponse.json();
            usageMetadata = data.usageMetadata;
            const parts = data.candidates?.[0]?.content?.parts || [];
            cleanText = parts.find((p: any) => p.text && !p.thought)?.text || parts[0]?.text || data.candidates?.[0]?.text || "";
            if (onStreamChunk) onStreamChunk(cleanText);
        }
    } catch(streamErr) {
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

    reportTokenUsage({
        model: targetModel,
        endpoint: 'canva-os',
        usage: usageMetadata,
        durationMs: Date.now() - _callStartMs,
        tags: [String(stepId), audienceTheme || 'unknown'],
    });
    
    if (!activeSearchEnabled && responseSchema) {
        try {
            cleanText = cleanText.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/i, "").trim();
            const parsedData = JSON.parse(cleanText);
            if (parsedData && parsedData[stepId.toString()]) {
                return parsedData[stepId.toString()];
            }
        } catch(e) {}
    }
    return cleanText;
}

const getInitialStepContent = (stepId, themeText) => {
  if (!stepId) return "請選擇一個步驟進行檢視。";
  return `【等待從 Vercel 伺服器獲取資料...】\n\n點擊「一鍵全自動模式」或單步「重新生成」來向伺服器發送請求。`;
};


// ============================================================================
// ====== AI 說書人 TTS 語音發控中心元件 (完整保留全部功能並適配新配色) ======
// ============================================================================
interface TtsStudioProps {
  step2Content?: string;
  step4Content?: string;
  geminiApiKey?: string;
  addLog?: (msg: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  palette?: any;
}

const TTS_API_BASE = 'https://omni-script-pro.vercel.app';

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
    <optgroup label="📖 書籍推薦：知識、文學與輕鬆導讀">
      <option value="Sadaltager">Sadaltager (男)：博學專業，適合知識點密集的書</option>
      <option value="Callirrhoe">Callirrhoe (女)：流暢自然，像知性編輯為你朗讀</option>
      <option value="Enceladus">Enceladus (男)：溫柔氣音，適合浪漫小說或療癒書</option>
    </optgroup>
    <optgroup label="📱 短影音 & 日文旁白精選">
      <option value="Fenrir">Fenrir (男)：熱情爆發力，適合高能破冰開場</option>
      <option value="Kore">Kore (女)：咬字清晰，標準專業女主播風格</option>
      <option value="Leda">Leda (女)：年輕可愛聲線，完美對應日系輕快短片</option>
    </optgroup>
  </>
);

function TtsStudio({
  step2Content = '',
  step4Content = '',
  geminiApiKey = '',
  addLog,
  palette
}: TtsStudioProps) {
  const [storyInput, setStoryInput] = useState<string>('正在載入說書範本...');
  const [isEditMode, setIsEditMode] = useState<boolean>(true);
  const [globalVoice, setGlobalVoice] = useState<string>('Sadaltager');
  const [useDspNorm, setUseDspNorm] = useState<boolean>(true);
  const [useConsistencyLock, setUseConsistencyLock] = useState<boolean>(true);
  const [anchorPrompt, setAnchorPrompt] = useState<string>(
    'Say in a natural Taiwanese Mandarin accent, studio recording, close mic, zero reverb, steady pace and consistent tone: '
  );
  const [customApiKey, setCustomApiKey] = useState<string>('');
  const [showKeyPassword, setShowKeyPassword] = useState<boolean>(false);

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

    fetch(`${TTS_API_BASE}/api/tts?story=upwardMobility`)
      .then((r) => r.json())
      .then((data) => {
        if (data && data.text) setStoryInput(data.text);
      })
      .catch(() => {
        setStoryInput('請在此貼上故事或旅遊導覽內容，或點擊上方「《向上流動》」載入範本...');
      });
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (addLog) addLog(msg, 'info');
    setTimeout(() => setToastMsg(''), 3500);
  };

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
    if (fetchPromisesRef.current[index]) return fetchPromisesRef.current[index];

    const fetchTask = async () => {
      const chunkVoiceName = chunkVoices[index] || globalVoice;
      const finalPromptText = (useConsistencyLock && anchorPrompt) ? `${anchorPrompt}${cleanedText}` : cleanedText;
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
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: chunkVoiceName } } }
            }
          };

      try {
        let delay = 2000;
        for (let attempt = 0; attempt < 4; attempt++) {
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
              if (useDspNorm) pcm16 = normalizeAndAlignPCM(pcm16, sampleRate);
              pcmDataQueueRef.current[index] = pcm16;
              pcmTextCacheRef.current[index] = cleanedText;
              pcmVoiceCacheRef.current[index] = chunkVoiceName;
              currentSampleRateRef.current = sampleRate;
              const wavBlob = pcmToWav(pcm16, sampleRate);
              return URL.createObjectURL(wavBlob);
            }
            break;
          } else if (response.status === 429) {
            await new Promise((r) => setTimeout(r, delay));
            delay *= 1.5;
          } else if (response.status === 401 || response.status === 403) {
            showToast('⚠️ API 憑證失效，請在上方「Gemini API Key」輸入有效金鑰！');
            delete fetchPromisesRef.current[index];
            return 'auth_error';
          } else {
            break;
          }
        }
      } catch (err) {
        console.warn('[TTS 請求失敗]:', err);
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
          if (fetchIdx === currentPlayIndex && !isPlaying) playNextChunk(fetchIdx);
        }
      }
      if (currentFetchIndexRef.current === fetchIdx) currentFetchIndexRef.current++;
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
      setCurrentPlayIndex(playIdx + 1);
      playNextChunk(playIdx + 1);
      return;
    }
    setIsPlaying(true);
    setIsPaused(false);
    const activeVoice = chunkVoices[playIdx] || globalVoice;
    setStatusText(`正在朗讀 (第 ${playIdx + 1}/${chunks.length} 段 - ${activeVoice})...`);
    setShowWave(true);

    if (currentAudioRef.current) currentAudioRef.current.pause();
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
    audioQueueRef.current = {};
    pcmDataQueueRef.current = {};
    fetchPromisesRef.current = {};
    pcmTextCacheRef.current = {};
    pcmVoiceCacheRef.current = {};

    const newChunks: string[] = [];
    let current = '';
    rawLines.forEach((line, index) => {
      const isTitle = (line.length < 28 && !/[。！？]/.test(line)) || (line.includes('第') && line.includes('章'));
      if (isTitle) {
        if (current) { newChunks.push(current); current = ''; }
        newChunks.push(line);
      } else {
        current += (current ? '\n\n' : '') + line;
        if (current.length >= 500 || index === rawLines.length - 1) {
          newChunks.push(current);
          current = '';
        }
      }
    });
    if (current) newChunks.push(current);
    setChunks(newChunks);
    setChunkVoices((prev) => (prev.length === newChunks.length ? prev : newChunks.map((_, i) => prev[i] || globalVoice)));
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
      setStatusText(`正在朗讀 (第 ${currentPlayIndex + 1}/${chunks.length} 段)...`);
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
    showToast(`已切換全域聲音為: ${val}`);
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
    showToast(`段落 ${index + 1} 已切換為 ${newVoice}`);
    if (!isStoppedRef.current && currentPlayIndex === index) jumpToChunk(index);
  };

  const handleSettingChange = (updateFn: () => void) => {
    updateFn();
    audioQueueRef.current = {};
    pcmDataQueueRef.current = {};
    fetchPromisesRef.current = {};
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
      const isCacheValid = pcmDataQueueRef.current[index] && pcmTextCacheRef.current[index] === cleanedText && pcmVoiceCacheRef.current[index] === chunkVoiceName;
      if (!isCacheValid) {
        const url = await fetchAudioForChunk(chunks[index], index);
        if (!url || url === 'error' || url === 'empty' || url === 'auth_error') return;
        audioQueueRef.current[index] = url;
      }
      if (pcmDataQueueRef.current[index]) {
        const wavBlob = pcmToWav(pcmDataQueueRef.current[index], currentSampleRateRef.current);
        const downloadUrl = URL.createObjectURL(wavBlob);
        const a = document.createElement('a');
        a.href = downloadUrl;
        a.download = `段落${index + 1}_${chunkVoiceName}.wav`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(downloadUrl);
        showToast(`✅ 第 ${index + 1} 段音檔下載成功！`);
      }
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
    let totalLength = 0;
    let exportSuccess = true;
    let processedCount = 0;

    try {
      for (let i = 0; i < chunks.length; i++) {
        const cleanedText = cleanTextForTTS(chunks[i]);
        const chunkVoiceName = chunkVoices[i] || globalVoice;
        const isCacheValid = pcmDataQueueRef.current[i] && pcmTextCacheRef.current[i] === cleanedText && pcmVoiceCacheRef.current[i] === chunkVoiceName;
        if (!isCacheValid) {
          setStatusText(`獲取音檔 (${i + 1}/${chunks.length})...`);
          const url = await fetchAudioForChunk(chunks[i], i);
          if (!url || url === 'error' || url === 'auth_error') { exportSuccess = false; break; }
          if (url === 'empty') { processedCount++; continue; }
          audioQueueRef.current[i] = url;
        }
        if (pcmDataQueueRef.current[i]) totalLength += pcmDataQueueRef.current[i].length;
        processedCount++;
        setExportProgress(Math.floor((processedCount / chunks.length) * 100));
      }
      if (!exportSuccess) {
        setHasExportError(true);
        showToast('⚠️ 部分段落尚未完成，請點擊「繼續匯出」！');
        return;
      }
      setExportStatusText('合併中...');
      const combinedPcm = new Int16Array(totalLength);
      let offset = 0;
      for (let i = 0; i < chunks.length; i++) {
        if (pcmDataQueueRef.current[i]) {
          combinedPcm.set(pcmDataQueueRef.current[i], offset);
          offset += pcmDataQueueRef.current[i].length;
        }
      }
      const fullWavBlob = pcmToWav(combinedPcm, currentSampleRateRef.current);
      const downloadUrl = URL.createObjectURL(fullWavBlob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `OmniScript_AI說書人完整音檔.wav`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);
      showToast('🎉 完整音檔下載成功！');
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
    <div className="flex-1 p-4 md:p-6 overflow-y-auto bg-transparent custom-scrollbar">
      <div className={`max-w-5xl mx-auto ${palette.cardBg} backdrop-blur-xl shadow-xl rounded-2xl overflow-hidden border ${palette.borderColor}`}>
        {/* Header */}
        <div className={`p-5 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4 border-b ${palette.borderSubtle} ${palette.elevatedBg}`}>
          <div>
            <h1 className={`text-xl md:text-2xl font-bold flex items-center gap-3 ${palette.textPrimary}`}>
              <Volume2 className={`w-7 h-7 ${palette.accentText}`} />
              TTS 語音發控中心 · AI 說書人
            </h1>
            <p className={`${palette.textSecondary} mt-1 text-xs md:text-sm`}>
              多角色對話語音合成、旁白擷取、全流程 DSP 音量平衡與錄音室環境錨定
            </p>
          </div>

          <div className={`flex items-center gap-3 p-2 rounded-xl border ${palette.borderColor} ${palette.cardBg}`}>
            <label htmlFor="voice-select-main" className={`text-xs font-semibold ${palette.textSecondary} shrink-0`}>
              預設全域聲音：
            </label>
            <select
              id="voice-select-main"
              value={globalVoice}
              onChange={(e) => handleGlobalVoiceChange(e.target.value)}
              className={`text-xs md:text-sm rounded-lg px-3 py-1.5 outline-none cursor-pointer max-w-[240px] truncate border ${palette.inputBg}`}
            >
              <VoiceSelectOptions />
            </select>
          </div>
        </div>

        {/* 控制按鈕列 & 狀態儀表 */}
        <div className={`border-b ${palette.borderSubtle} p-4 ${palette.cardBg} flex flex-wrap justify-between items-center gap-4 sticky top-0 z-20 backdrop-blur-md`}>
          <div className="flex flex-wrap gap-2.5">
            {isEditMode ? (
              <>
                <button
                  onClick={() => startStory(0)}
                  className={`${palette.primaryBtn} px-5 py-2 rounded-xl text-xs active:scale-95 transition-all flex items-center gap-2`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  開始說書
                </button>
                <button
                  onClick={exportFullAudio}
                  disabled={isExporting}
                  className={`px-4 py-2 rounded-xl font-bold text-xs active:scale-95 transition-all flex items-center gap-2 ${
                    hasExportError ? 'bg-rose-600 text-white animate-pulse' : `${palette.secondaryBtn} disabled:opacity-50`
                  }`}
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{exportStatusText || `處理中 ${exportProgress ?? 0}%`}</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>{hasExportError ? '繼續匯出 (.wav)' : '匯出完整音檔 (.wav)'}</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <>
                {isPlaying ? (
                  <button onClick={pauseStory} className={`${palette.secondaryBtn} px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2`}>
                    <Pause className="w-4 h-4" /> 暫停
                  </button>
                ) : (
                  <button onClick={() => isPaused ? pauseStory() : startStory(currentPlayIndex, true)} className={`${palette.primaryBtn} px-5 py-2 rounded-xl text-xs flex items-center gap-2`}>
                    <Play className="w-4 h-4 fill-current" />
                    {isPaused ? '繼續' : (currentPlayIndex > 0 ? `繼續說書 (段落 ${currentPlayIndex + 1})` : '開始說書')}
                  </button>
                )}

                {(isPlaying || isPaused) && (
                  <button onClick={stopStory} className="bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 border border-rose-300 px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2">
                    <Square className="w-4 h-4 fill-current" /> 停止
                  </button>
                )}

                <button onClick={switchToEdit} className={`${palette.cardSubBg} border ${palette.borderColor} ${palette.textPrimary} px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2`}>
                  <PenLine className={`w-4 h-4 ${palette.accentText}`} /> 修改故事
                </button>

                <button onClick={exportFullAudio} disabled={isExporting} className={`${palette.secondaryBtn} px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 disabled:opacity-50`}>
                  <Download className="w-4 h-4" />
                  <span>{isExporting ? `處理中 ${exportProgress ?? 0}%` : '匯出完整音檔 (.wav)'}</span>
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs font-medium">
            {showWave && (
              <div className="flex items-center gap-1 h-5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className={`w-1 ${palette.dotColor} rounded-full animate-bounce`}
                    style={{ height: `${10 + (i % 3) * 5}px`, animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            )}
            <span className={`${palette.elevatedBg} px-3 py-1 rounded-full border ${palette.borderColor} font-mono ${palette.accentText}`}>
              {statusText}
            </span>
          </div>
        </div>

        {/* 聲音一致性與 DSP 錨定設定列 */}
        <div className={`border-b ${palette.borderSubtle} px-5 py-3 ${palette.cardSubBg} flex flex-wrap items-center justify-between gap-4 text-xs ${palette.textSecondary}`}>
          <div className="flex flex-wrap items-center gap-4">
            <span className={`font-bold ${palette.accentText} flex items-center gap-1.5`}>
              <Sliders className="w-3.5 h-3.5" />
              段落聲音一致性優化：
            </span>
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input type="checkbox" checked={useDspNorm} onChange={(e) => handleSettingChange(() => setUseDspNorm(e.target.checked))} className="w-4 h-4 accent-cyan-600 rounded cursor-pointer" />
              <span>自動音量平衡與氣口對齊 (DSP)</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input type="checkbox" checked={useConsistencyLock} onChange={(e) => handleSettingChange(() => setUseConsistencyLock(e.target.checked))} className="w-4 h-4 accent-cyan-600 rounded cursor-pointer" />
              <span>鎖定穩定語調與環境</span>
            </label>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <label htmlFor="anchor-select-main" className={`${palette.textMuted} shrink-0`}>環境錨定：</label>
            <select
              id="anchor-select-main"
              value={anchorPrompt}
              onChange={(e) => handleSettingChange(() => setAnchorPrompt(e.target.value))}
              className={`border text-xs rounded-lg px-2.5 py-1.5 outline-none cursor-pointer ${palette.inputBg}`}
            >
              <option value="Say in a natural Taiwanese Mandarin accent, studio recording, close mic, zero reverb, steady pace and consistent tone: ">
                🇹🇼 台灣口音錄音室（自然穩定・無空間回音）
              </option>
              <option value="Say in natural native Japanese (Tokyo standard accent), studio recording, close mic, zero reverb, steady pace and consistent tone: ">
                🇯🇵 日文母語錄音室（東京標準腔・無回音穩定）
              </option>
              <option value="Say as a warm, calm audiobook narrator with steady pacing, consistent volume, close mic, and zero reverb: ">
                📖 沉穩有聲書旁白（溫暖平穩・前後一致）
              </option>
              <option value="">不附加環境錨定詞（維持原文本）</option>
            </select>
          </div>
        </div>

        {/* API 金鑰設定列 */}
        <div className={`border-b ${palette.borderSubtle} px-5 py-2 ${palette.cardBg} flex flex-wrap items-center justify-between gap-3 text-xs ${palette.textSecondary}`}>
          <div className="flex items-center gap-2">
            <Key className={`w-3.5 h-3.5 ${palette.accentWarmText}`} />
            <span className={`${palette.textPrimary} font-medium`}>Gemini API Key（選填）：</span>
            <span className={`${palette.textMuted} hidden md:inline`}>若未輸入將自動使用系統金鑰池代為生成</span>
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
              className={`border text-xs rounded-lg px-3 py-1.5 outline-none flex-grow min-w-[200px] ${palette.inputBg}`}
            />
            <button onClick={() => setShowKeyPassword(!showKeyPassword)} type="button" className={`${palette.textMuted} hover:opacity-80 p-1.5 rounded`}>
              {showKeyPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => { setCustomApiKey(''); localStorage.removeItem('gemini_tts_api_key'); showToast('已清除自訂金鑰'); }}
              type="button"
              className="text-rose-500 hover:text-rose-400 p-1.5 rounded"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 主要工作區 */}
        <div className="p-5 md:p-6 min-h-[440px]">
          {isEditMode ? (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div className={`text-xs ${palette.textSecondary} flex items-center gap-1.5`}>
                  <Sparkles className={`w-4 h-4 ${palette.accentWarmText}`} />
                  <span>支援匯入中文或 .py / .json 剪映腳本，自動擷取旁白成章！</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {step2Content && (
                    <button
                      onClick={() => { setStoryInput(step2Content); showToast('📥 已將 Step 2 長影音腳本載入 TTS 編輯區！'); }}
                      className={`${palette.secondaryBtn} px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5`}
                    >
                      <FileText className="w-3.5 h-3.5" /> 載入 Step 2 腳本
                    </button>
                  )}
                  {step4Content && (
                    <button
                      onClick={() => { setStoryInput(step4Content); showToast('📥 已將 Step 4 短影音腳本載入 TTS 編輯區！'); }}
                      className={`${palette.secondaryBtn} px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5`}
                    >
                      <Zap className="w-3.5 h-3.5" /> 載入 Step 4 腳本
                    </button>
                  )}

                  <label className={`${palette.cardSubBg} border ${palette.borderColor} ${palette.textPrimary} px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1.5`}>
                    <FileCode className={`w-3.5 h-3.5 ${palette.accentText}`} />
                    讀取文件
                    <input ref={fileInputRef} type="file" accept=".txt,.py,.json,.md" onChange={handleFileUpload} className="hidden" />
                  </label>

                  <button onClick={() => handleExtractChapters(storyInput)} className={`${palette.cardSubBg} border ${palette.borderColor} ${palette.textPrimary} px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1`}>
                    <Filter className={`w-3.5 h-3.5 ${palette.accentText}`} /> 擷取旁白成章
                  </button>

                  <button onClick={() => loadStory('upwardMobility')} className={`${palette.cardSubBg} border ${palette.borderColor} ${palette.textPrimary} px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1`}>
                    <GraduationCap className={`w-3.5 h-3.5 ${palette.accentWarmText}`} /> 《向上流動》
                  </button>

                  <button onClick={() => { setStoryInput(''); showToast('已清空內容。'); }} className="text-rose-500 hover:bg-rose-500/10 border border-rose-300/60 px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1">
                    <Trash2 className="w-3.5 h-3.5" /> 清空
                  </button>
                </div>
              </div>

              <textarea
                value={storyInput}
                onChange={(e) => setStoryInput(e.target.value)}
                placeholder="請在此貼上故事內容，或點擊上方「載入 Step 2 / Step 4 腳本」..."
                className={`w-full min-h-[380px] p-4 border rounded-xl text-sm md:text-base leading-relaxed focus:outline-none transition-all resize-y font-serif custom-scrollbar ${palette.inputBg}`}
              />
            </div>
          ) : (
            <div ref={readContainerRef} className="w-full h-[500px] overflow-y-auto px-2 md:px-4 py-2 custom-scrollbar flex flex-col gap-4">
              {chunks.map((text, index) => {
                const isCurrent = currentPlayIndex === index && !isStoppedRef.current;
                const isTitleChunk = (text.length < 28 && !/[。！？]/.test(text)) || (text.includes('第') && text.includes('章'));

                return (
                  <div
                    key={index}
                    id={`tts-chunk-${index}`}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('select')) return;
                      jumpToChunk(index);
                    }}
                    className={`p-4 rounded-xl relative group transition-all duration-300 border cursor-pointer ${
                      isCurrent ? palette.chunkActiveBg : palette.chunkIdleBg
                    }`}
                  >
                    <div className={`flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b ${palette.borderSubtle} text-xs`}>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold px-2.5 py-0.5 rounded-full ${isCurrent ? palette.pillActive : palette.cardSubBg}`}>
                          段落 {index + 1}
                        </span>
                        <select
                          value={chunkVoices[index] || globalVoice}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => { e.stopPropagation(); handleChunkVoiceChange(index, e.target.value); }}
                          className={`border rounded-md px-2 py-1 text-xs outline-none cursor-pointer max-w-[240px] truncate ${palette.inputBg}`}
                        >
                          <VoiceSelectOptions />
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <button onClick={(e) => { e.stopPropagation(); jumpToChunk(index); }} className={`${palette.secondaryBtn} px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1`}>
                          <Play className="w-3 h-3 fill-current" /> 朗讀此段
                        </button>
                        <button
                          disabled={downloadingChunkIndex === index}
                          onClick={(e) => { e.stopPropagation(); exportSingleChunk(index); }}
                          className={`${palette.cardSubBg} border ${palette.borderColor} ${palette.textPrimary} px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1`}
                        >
                          <Download className="w-3 h-3" />
                          <span>{downloadingChunkIndex === index ? '進行中...' : '下載單段'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="whitespace-pre-wrap leading-relaxed font-serif text-sm md:text-base">
                      {isTitleChunk ? (
                        <h2 className={`text-lg font-bold ${palette.accentText} py-1`}>{text}</h2>
                      ) : (
                        <p className={isCurrent ? `${palette.textPrimary} font-semibold` : palette.textSecondary}>{text}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-amber-300 border border-amber-400/40 px-5 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-xs md:text-sm font-medium">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}


// ============================================================================
// 4. React 主應用程式 (App)
// ============================================================================
export default function App() {
  // 🎨 配色主題狀態 (預設為「方案一：晨霧海鹽與赤陶金」，清爽通透且高質感)
  const [colorPaletteId, setColorPaletteId] = useState<string>('coastal_mist');
  const palette = APP_COLOR_PALETTES[colorPaletteId] || APP_COLOR_PALETTES.coastal_mist;

  const [audienceThemes, setAudienceThemes] = useState({});
  const [themeSteps, setThemeSteps] = useState({});
  const [audienceStyles, setAudienceStyles] = useState<any>({});
  const [popularStyles, setPopularStyles] = useState<any[]>([]);
  const [parsedVisualGroups, setParsedVisualGroups] = useState([]);
  const [isParsingVisuals, setIsParsingVisuals] = useState(false);

  useEffect(() => {
    fetch(`https://omni-script-pro.vercel.app/api/config`)
      .then(res => res.json())
      .then(data => {
        setAudienceThemes(data.AUDIENCE_THEMES || {});
        setThemeSteps(data.THEME_STEPS || {});
        if (data.AUDIENCE_STYLES) setAudienceStyles(data.AUDIENCE_STYLES);
        if (data.POPULAR_STYLES) setPopularStyles(data.POPULAR_STYLES);
      })
      .catch(err => console.error('Failed to load config:', err));
  }, []);

  const [isGlobalMaster, setIsGlobalMaster] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('creation');

  const [godsInput, setGodsInput] = useState('');
  const [isGeneratingGods, setIsGeneratingGods] = useState(false);
  const [godsCards, setGodsCards] = useState<any[]>([]);

  const [isMounted, setIsMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedSteps, setSelectedSteps] = useState<number[]>([1, 2]);
  const [isStepFlowHidden, setIsStepFlowHidden] = useState(false);
  const isResumeIntentRef = useRef(false);
  const isGeneratingRef = useRef(false);
  const [viewState, setViewState] = useState('hub');
  const [activeStep, setActiveStep] = useState(1);
  const [theme, setTheme] = useState('');
  const [customContext, setCustomContext] = useState('');
  const [uploadedDocFile, setUploadedDocFile] = useState<{ name: string; type: string; base64: string; size: number } | null>(null);
  const [isParsingDoc, setIsParsingDoc] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([1]);
  const [audienceTheme, setAudienceTheme] = useState('travelpreneur');
  const [extractedFigures, setExtractedFigures] = useState<Record<string, ExtractedFigure>>({});
  const extractedFiguresRef = useRef<Record<string, ExtractedFigure>>({});
  const [isCroppingFigures, setIsCroppingFigures] = useState(false);
  const [previewFigureModal, setPreviewFigureModal] = useState<ExtractedFigure | null>(null);
  const [apiEndpoints, setApiEndpoints] = useState<Record<string, string>>({});
  const [confirmClearPending, setConfirmClearPending] = useState(false);
  const [bannerNotice, setBannerNotice] = useState<string>('');
  
  const [stepContents, setStepContents] = useState(() => ({
    1: getInitialStepContent(1, ""), 2: getInitialStepContent(2, ""), 3: getInitialStepContent(3, ""),
    4: getInitialStepContent(4, ""), 5: getInitialStepContent(5, ""), 6: getInitialStepContent(6, ""),
    7: getInitialStepContent(7, ""), 8: getInitialStepContent(8, ""), 9: getInitialStepContent(9, ""),
    10: getInitialStepContent(10, "")
  }));

  useEffect(() => {
    setIsMounted(true);
    const savedPalette = localStorage.getItem('os_pro_color_palette');
    if (savedPalette && APP_COLOR_PALETTES[savedPalette]) {
      setColorPaletteId(savedPalette);
    }
    const savedAudienceTheme = localStorage.getItem('os_pro_audienceTheme');
    if (savedAudienceTheme) setAudienceTheme(savedAudienceTheme);
    try {
      const savedFigs = localStorage.getItem('os_pro_extracted_figures');
      if (savedFigs) {
        const parsedFigs = JSON.parse(savedFigs);
        extractedFiguresRef.current = parsedFigs;
        setExtractedFigures(parsedFigs);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const isAuth = sessionStorage.getItem('os_pro_auth') === 'true';
    setIsAuthenticated(isAuth);
    if (isAuth) {
      setIsGlobalMaster(sessionStorage.getItem('os_pro_master') === 'true');
      setAudienceTheme(sessionStorage.getItem('os_pro_theme') || 'travelpreneur');
      try {
        setApiEndpoints(JSON.parse(sessionStorage.getItem('os_pro_api_endpoints') || '{}'));
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      if (activeTab !== 'creation') setActiveTab('creation');
      if (viewState !== 'hub') setViewState('hub');
    } else if (audienceTheme === 'travelpreneur' && !isGlobalMaster && activeTab !== 'creation') {
      setActiveTab('creation');
    }
  }, [isAuthenticated, audienceTheme, isGlobalMaster, activeTab, viewState]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingText, setStreamingText] = useState<string>('');
  const [showDPlanModal, setShowDPlanModal] = useState(false);
  const [dplanInput, setDplanInput] = useState('');
  const [isImportingDPlan, setIsImportingDPlan] = useState(false);

  const [visualStep, setVisualStep] = useState(6);
  const [designAspectRatio, setDesignAspectRatio] = useState<string>('auto');
  const [cardAspectRatios, setCardAspectRatios] = useState<Record<string, string>>({});
  const DESIGN_VISUAL_THEMES = ['brandVisual', 'spatialAesthetics', 'eventVisual'];
  const isDesignVisualTheme = DESIGN_VISUAL_THEMES.includes(audienceTheme);
  const [currentImageStyle, setCurrentImageStyle] = useState<any>({ id: "style-travel", name: "國家地理紀實攝影 (NatGeo Cinematic)", promptSuffix: ", National Geographic photography style, golden hour natural sunlight, 35mm wide angle lens, ultra realistic detail, cinematic lighting, 8k," });
  useEffect(() => { if (audienceStyles && audienceStyles[audienceTheme]) { setCurrentImageStyle(audienceStyles[audienceTheme]); } }, [audienceTheme, audienceStyles]);
  const iconMap: any = { Database, FileText, Search, Video, ImageIcon, Music, Facebook };

  const curTheme = audienceThemes[audienceTheme] || {};
  const STEPS = themeSteps[audienceTheme] || themeSteps.travelpreneur || themeSteps.heritage || [];
  const designVisualSteps = STEPS.filter((s: any) => (s.type === 'code' || s.type === 'social') && !s.name?.includes('配樂') && !s.name?.includes('Suno'));

  useEffect(() => {
    if (isDesignVisualTheme && designVisualSteps.length > 0) {
      const validIds = designVisualSteps.map((s: any) => s.id);
      if (!validIds.includes(visualStep)) setVisualStep(designVisualSteps[0].id);
    }
  }, [audienceTheme, STEPS.length]);

  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('os_pro_audienceTheme', audienceTheme);
  }, [audienceTheme]);

  const [archiveList, setArchiveList] = useState([]); 
  const [selectedArchive, setSelectedArchive] = useState("");
  const fetchArchives = async () => {
    try {
      const response = await fetch(`https://omni-script-pro.vercel.app/api/notion/history?theme=${audienceTheme}`);
      const data = await response.json();
      if (data.history) setArchiveList(data.history);
    } catch {}
  };

  useEffect(() => { fetchArchives(); }, [audienceTheme]);

  const [logs, setLogs] = useState([
    { time: "System", text: "OmniScript Pro OS 全新美學配色版初始化完畢。", type: "info" },
    { time: "Theme", text: "已啟用「晨霧海鹽與赤陶金」配色，可於頂部或左側隨時切換 4 套主題。", type: "success" }
  ]);
  
  const [credits, setCredits] = useState(125);
  const [isNotionExporting, setIsNotionExporting] = useState(false);
  const [notionStatus, setNotionStatus] = useState('尚未歸檔');
  const [notionUrl, setNotionUrl] = useState('');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicProgress, setMusicProgress] = useState(35);
  const [musicGenre, setMusicGenre] = useState('Acoustic Travel Indie');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const [groupImages, setGroupImages] = useState({});
  const [generatingGroups, setGeneratingGroups] = useState({});
  const [imageEngine, setImageEngine] = useState('gemini-2.5-flash-image');

  const [ExtremeParsedGroups, setExtremeParsedGroups] = useState<any[]>([]);
  const [isGeneratingExtreme, setIsGeneratingExtreme] = useState(false);
  const [globalIncludeVoiceoverInPrompt, setGlobalIncludeVoiceoverInPrompt] = useState(true);
  const [extremeSource, setExtremeSource] = useState<'step2' | 'step4'>('step2');

  const logsEndRef = useRef(null);

  const addLog = (message: string, type = 'default') => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    setLogs(prev => [...prev, { time: timestamp, text: message, type }]);
  };

  const notifyUser = (msg: string, type: 'info' | 'warning' | 'error' | 'success' = 'info') => {
    addLog(msg, type);
    setBannerNotice(msg);
    setTimeout(() => setBannerNotice(''), 4000);
  };

  const handleSelectPalette = (id: string) => {
    if (!APP_COLOR_PALETTES[id]) return;
    setColorPaletteId(id);
    try { localStorage.setItem('os_pro_color_palette', id); } catch {}
    addLog(`🎨 [配色切換] 已切換至「${APP_COLOR_PALETTES[id].name}」`, 'success');
  };

  const handleCopyAndGo = (group: any, platform: 'gemini' | 'chatgpt') => {
    const text = `${group.prompt || ''}${currentImageStyle?.promptSuffix || ''}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    notifyUser(`📋 已複製繪圖指令至剪貼簿，正在開啟 ${platform === 'gemini' ? 'Gemini' : 'ChatGPT'}...`, 'success');
    if (typeof window !== 'undefined') {
      window.open(platform === 'gemini' ? 'https://gemini.google.com/app' : 'https://chatgpt.com/', '_blank');
    }
  };

  const getDynamicThemePlaceholder = (themeKey: string) => {
    switch (themeKey) {
      case 'fintech': return "例如：7. AI 宏觀風控與選股決策引擎";
      case 'heritage':
      case 'story': return "例如：藥師佛琉璃之光：東方醫學信仰與身心解密";
      case 'travelpreneur': return "例如：日本京阪神五日遊深度文化與隱藏景點探索";
      case 'brandVisual': return "例如：2026 極光尊榮圓夢之旅：挪威峽灣與幸福極光主視覺企劃";
      case 'spatialAesthetics': return "例如：春季賞櫻主題季｜台北中山旗艦門市臨街櫥窗與洽談空間美學";
      case 'eventVisual': return "例如：ITF 台北國際旅展｜百年世界探索嘉年華旗艦展館視覺企劃";
      case 'food': return "例如：米其林三星私房料理：法式低溫舒肥牛排秘訣";
      case 'beauty': return "例如：秋冬換季修護水光美學全攻略";
      default: return "例如：輸入創作核心企劃主題或點擊上方快訊雷達";
    }
  };

  useEffect(() => {
    const content = stepContents[visualStep];
    if (!content) return;
    setIsParsingVisuals(true);
    const endpoint = isDesignVisualTheme
      ? 'https://omni-script-pro.vercel.app/api/parse-visual-design'
      : 'https://omni-script-pro.vercel.app/api/parse-visuals';
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, visualStep, theme: audienceTheme })
    })
      .then(res => res.json())
      .then(data => {
        setParsedVisualGroups(data.parsedGroups || []);
        setIsParsingVisuals(false);
      })
      .catch(() => setIsParsingVisuals(false));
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
              includeVoiceoverInPrompt: s.includeVoiceoverInPrompt !== undefined ? s.includeVoiceoverInPrompt : true
            };
          });
          setExtremeParsedGroups(mappedScenes);
          setIsGeneratingExtreme(false);
        })
        .catch(() => setIsGeneratingExtreme(false));
    }
  }, [stepContents, activeTab, extremeSource]);

  useEffect(() => {
    if (logsEndRef.current) logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleGenerateExtremeImages = async () => {
    if (ExtremeParsedGroups.length === 0) {
      notifyUser("請先確認腳本中包含有效的視覺畫面建議！", 'warning');
      return;
    }
    setIsGeneratingExtreme(true);
    addLog(`[Extreme] 啟動批次 ${ExtremeParsedGroups.length} 組 Prompt 圖像生成...`, 'info');
    for (const group of ExtremeParsedGroups) {
      await generateGroupImage(group);
    }
    setIsGeneratingExtreme(false);
    addLog(`[Extreme] 🎨 所有影像生成完畢！`, 'success');
  };

  const handleDownloadExtremePython = async (lang: 'zh' | 'ja' = 'zh') => {
    if (ExtremeParsedGroups.length === 0) {
      notifyUser("請先產生分鏡卡片！", 'warning');
      return;
    }
    const isJa = lang === 'ja';
    const scenesToExport = ExtremeParsedGroups.map(g => ({
      title: g.title,
      caption: g.subTitle || "",
      voiceover: isJa ? (g.voiceover_ja || g.poetry || g.voiceover || "") : (g.voiceover || g.poetry || ""),
      voiceover_ja: g.voiceover_ja || "",
      prompt: g.prompt || ""
    }));

    try {
      const response = await fetch('https://omni-script-pro.vercel.app/api/Extreme/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenes: scenesToExport, theme: audienceTheme, lang })
      });
      if (!response.ok) throw new Error("匯出失敗");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = isJa ? 'capcut_generator_ja.py' : 'capcut_generator.py';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      addLog(`[System] 成功下載 ${a.download}！`, 'success');
    } catch (err: any) {
      notifyUser("匯出失敗：" + err.message, 'error');
    }
  };

  const generateGroupImage = async (group: any) => {
    const { id: groupId, prompt, mainTitle, subTitle, poetry } = group;
    if (!prompt) return;
    setGeneratingGroups(prev => ({ ...prev, [groupId]: true }));
    
    const engineConfig = IMAGE_ENGINES.find(e => e.id === imageEngine) || IMAGE_ENGINES[0];
    addLog(`[${engineConfig.name}] 啟動 ${groupId} 繪製進程...`, 'info');
    
    try {
      const activeApiKey = (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__) ? (window as any).__GEMINI_API_KEY__ : "";
      let aspectRatio = cardAspectRatios[groupId] || (designAspectRatio !== 'auto' ? designAspectRatio : '') || "16:9";
      if (!cardAspectRatios[groupId] && designAspectRatio === 'auto') {
        if (visualStep === 7) aspectRatio = "9:16";
        else if (visualStep === 6 || visualStep === 8 || visualStep === 10) aspectRatio = "16:9";
      }
      
      const finalPromptWithStyle = prompt + (currentImageStyle ? currentImageStyle.promptSuffix : "");
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${engineConfig.id}:generateContent?key=${activeApiKey}`;

      let flashPrompt = finalPromptWithStyle;
      const shouldIncludeVo = group.includeVoiceoverInPrompt !== undefined ? group.includeVoiceoverInPrompt : globalIncludeVoiceoverInPrompt;
      const cleanVo = (shouldIncludeVo && (group.voiceover || group.poetry || poetry)) ? (group.voiceover || group.poetry || poetry).trim() : "";

      if (cleanVo) flashPrompt += `\n\n【情境旁白故事背景】：\n"${cleanVo}"`;
      if (mainTitle || subTitle) {
        flashPrompt += `\n\nMust integrate clean typography: ${mainTitle || ''} ${subTitle || ''}`;
      }
      
      const finalPrompt = `${flashPrompt}\n(Generate image with aspect ratio ${aspectRatio})`;
      const partsArr: any[] = [{ text: finalPrompt }];
      if (group.localImage) {
        partsArr.push({ inlineData: { mimeType: group.localImage.mimeType, data: group.localImage.data } });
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
        addLog(`[${engineConfig.name}] ✨ ${groupId} 渲染完成！`, 'success');
      } else {
        throw new Error("模型未回傳圖像資料");
      }
    } catch (err: any) {
      addLog(`[${engineConfig.name}] 繪製失敗: ${err.message}`, 'error');
    } finally {
      setGeneratingGroups(prev => ({ ...prev, [groupId]: false }));
    }
  };

  const handleDownloadImage = (url, filename) => {
    if (!url) {
      notifyUser('尚未生成影像，無法下載', 'warning');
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
        notifyUser("當前步驟沒有腳本可以匯出！", 'warning');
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
        notifyUser("無法解析腳本，請確認是否包含時間軸與旁白配音格式。", 'warning');
        return;
      }
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(jsonOutput, null, 2));
      const a = document.createElement('a');
      a.setAttribute("href", dataStr);
      a.setAttribute("download", `capcut_script_step${activeStep}.json`);
      document.body.appendChild(a);
      a.click();
      a.remove();
      addLog(`[System] 剪映結構化 JSON 匯出成功！(${jsonOutput.length} 段分鏡)`, 'success');
    } catch (err: any) {
      notifyUser(`剪映 JSON 匯出失敗: ${err.message}`, 'error');
    }
  };

  const handleDownloadPdf = async () => {
    try {
      addLog('[System] 正在生成 PDF，請稍候...', 'info');
      let html2pdf;
      try {
        const html2pdfModule = await import('html2pdf.js');
        html2pdf = html2pdfModule.default || html2pdfModule;
      } catch {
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
      const clone = element.cloneNode(true) as HTMLElement;
      clone.style.display = 'block';
      clone.style.position = 'relative';
      clone.style.left = 'auto';
      clone.style.top = 'auto';
      clone.style.width = '800px';
      const wrapper = document.createElement('div');
      wrapper.style.position = 'absolute';
      wrapper.style.top = '-9999px';
      wrapper.style.left = '-9999px';
      wrapper.appendChild(clone);
      document.body.appendChild(wrapper);
      await new Promise(r => setTimeout(r, 600));
      await html2pdf().set({
        margin: 10,
        filename: `${theme || 'OmniScript'}_企劃.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      }).from(clone).save();
      document.body.removeChild(wrapper);
      addLog('[System] 成功匯出 PDF 報告', 'success');
    } catch {
      notifyUser('匯出 PDF 失敗', 'error');
    }
  };

  useEffect(() => {
    let progressInterval;
    if (isPlayingMusic) {
      progressInterval = setInterval(() => {
        setMusicProgress(prev => (prev >= 100 ? 0 : prev + 1));
      }, 500);
    }
    return () => clearInterval(progressInterval);
  }, [isPlayingMusic]);

  const handleThemeChange = (newThemeId) => {
    setAudienceTheme(newThemeId);
    setCardAspectRatios({});
    setDesignAspectRatio('auto');
    if (newThemeId === 'brandVisual') setVisualStep(4);
    else if (newThemeId === 'spatialAesthetics' || newThemeId === 'eventVisual') setVisualStep(3);
    else if (![6, 7, 8, 10].includes(visualStep)) setVisualStep(6);
    addLog(audienceThemes[newThemeId]?.themeLogMessage || `[Theme] 已切換至 ${newThemeId}`, 'info');  
  };

  const getThemeLabel = (themeId: string) => {
    const map: Record<string, string> = {
      heritage: '民俗信仰', beauty: '美妝保養', travelpreneur: '旅遊生活',
      brandVisual: '品牌視覺', spatialAesthetics: '空間美學', eventVisual: '活動視覺',
      food: '美食探店', pet: '寵物照護', fintech: '財經知識',
      story: '銘印說書', 'fairy tales': '銘印童話', proposal: '企劃文案',
      edtech: '教育科技', competition: '競賽企劃'
    };
    return map[themeId] || '旅遊生活';
  };

  const [isFetchingRadar, setIsFetchingRadar] = useState(false);
  const handleFetchRadar = async () => {
    const label = getThemeLabel(audienceTheme);
    setIsFetchingRadar(true);
    addLog(`📡 正在啟動 AI ${label}快訊雷達...`, 'info');
    try {
      const res = await fetch(`https://omni-script-pro.vercel.app/api/radar?theme=${audienceTheme}`);
      const data = await res.json();
      if (data.success && data.analysis) {
        setTheme(data.analysis.theme);
        if (data.news && Array.isArray(data.news)) {
          const newsBgText = `【📡 AI ${label}快訊雷達 - 最新 5 則即時快訊摘要】\n` + 
            data.news.map((n: any, idx: number) => `[${idx + 1}] ${n.title}\n摘要：${n.summary || '無摘要'}`).join('\n\n');
          setCustomContext(newsBgText);
        }
        addLog(`🚨 [AI 雷達偵測完成] 已自動匯入爆款標題與即時快訊參考！`, 'success');
      } else {
        notifyUser(`抓取快訊失敗: ${data.message || '無新聞'}`, 'warning');
      }
    } catch (err: any) {
      notifyUser(`AI ${label}雷達連線異常: ${err.message}`, 'error');
    } finally {
      setIsFetchingRadar(false);
    }
  };

  const [isFetchingBenchmark, setIsFetchingBenchmark] = useState(false);
  const handleFetchBenchmark = async () => {
    setIsFetchingBenchmark(true);
    try {
      const res = await fetch('https://omni-script-pro.vercel.app/api/fintech/benchmark');
      const data = await res.json();
      if (data.success && data.formatted) {
        setCustomContext(data.formatted);
        if (!theme.trim()) setTheme('7. AI 宏觀風控與選股決策引擎');
        addLog('✅ [盤前數據基準抓取完成] 已自動匯入最新基準！', 'success');
      }
    } catch (err: any) {
      notifyUser('盤前數據連線異常: ' + err.message, 'error');
    } finally {
      setIsFetchingBenchmark(false);
    }
  };

  const handleImportDPlan = async () => {
    if (!dplanInput.trim()) return;
    setIsImportingDPlan(true);
    try {
      const res = await fetch('https://omni-script-pro.vercel.app/api/fintech/benchmark', {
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
        addLog(`✅ [昨日 D-Plan 匯入成功] 已整合今日盤前數據基準！`, 'success');
      }
    } catch (err: any) {
      notifyUser('匯入連線異常: ' + err.message, 'error');
    } finally {
      setIsImportingDPlan(false);
    }
  };

  const handleFetchTravelAttractions = async (step1Text: string) => {
    if (!step1Text || !step1Text.includes('[ATTRACTION_CATALOG_START]')) return;
    addLog(`📸 [景點實景抓圖] 偵測到旅遊景點檢索清單，正在檢索真實地標照片...`, 'info');
    setIsCroppingFigures(true);
    try {
      const res = await fetch('https://omni-script-pro.vercel.app/api/travel/fetch-attractions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: step1Text })
      });
      const data = await res.json();
      if (data?.success && Array.isArray(data.figures) && data.figures.length > 0) {
        const figureMap: Record<string, ExtractedFigure> = {};
        data.figures.forEach((fig: ExtractedFigure) => { figureMap[fig.id] = fig; });
        setExtractedFigures(prev => {
          const updated = { ...prev, ...figureMap };
          extractedFiguresRef.current = updated;
          try { localStorage.setItem('os_pro_extracted_figures', JSON.stringify(updated)); } catch {}
          return updated;
        });
        addLog(`✅ [景點實景庫已就緒] 成功取得 ${data.figures.length} 張真實景點照片！`, 'success');
      }
    } finally {
      setIsCroppingFigures(false);
    }
  };

  const handleAutoCropFigures = async (step1Text: string, docFile: any) => {
    if (!docFile || !docFile.base64 || !step1Text) return;
    let catalog: FigureCatalogItem[] = [];
    try {
      const parseRes = await fetch('https://omni-script-pro.vercel.app/api/pdf/parse-figures', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: step1Text })
      });
      const parseData = await parseRes.json();
      catalog = Array.isArray(parseData?.catalog) ? parseData.catalog : [];
    } catch {}
    if (!catalog || catalog.length === 0) return;

    setIsCroppingFigures(true);
    try {
      const cropped = await cropFiguresFromPdf(docFile.base64, catalog, 2.0);
      if (Object.keys(cropped).length > 0) {
        setExtractedFigures(prev => {
          const updated = { ...prev, ...cropped };
          extractedFiguresRef.current = updated;
          try { localStorage.setItem('os_pro_extracted_figures', JSON.stringify(updated)); } catch {}
          return updated;
        });
        addLog(`✅ [原生圖表庫已就緒] 成功無損擷取 ${Object.keys(cropped).length} 張原生圖表！`, 'success');
      }
    } finally {
      setIsCroppingFigures(false);
    }
  };

  const uploadExtractedFiguresToNotion = async (pageId: string) => {
    const activeFigs = Object.keys(extractedFiguresRef.current).length > 0 ? extractedFiguresRef.current : extractedFigures;
    const figs = Object.values(activeFigs);
    if (!pageId || figs.length === 0) return;
    for (const fig of figs) {
      try {
        const cleanB64 = fig.dataUrl.replace(/^data:[^;]+;base64,/, '');
        const binaryStr = window.atob(cleanB64);
        const bytes = new Uint8Array(binaryStr.length);
        for (let idx = 0; idx < binaryStr.length; idx++) bytes[idx] = binaryStr.charCodeAt(idx);
        const blob = new Blob([bytes], { type: 'image/png' });
        const formData = new FormData();
        formData.append('pageId', pageId);
        formData.append('file', blob, `${fig.id.replace(/\s+/g, '_')}.png`);
        formData.append('stepName', `[實景/圖表] ${fig.id} | ${fig.title}`);
        await fetch('https://omni-script-pro.vercel.app/api/notion/upload-file', { method: 'POST', body: formData });
      } catch {}
    }
  };

  const runAutoGeneration = async (startTheme: string, isResume = false) => {
    setIsGenerating(true);
    isGeneratingRef.current = true;
    setViewState('workspace');
    
    let currentContextContents = { ...stepContents }; 
    if (!isResume) {
      currentContextContents = { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "", 9: "", 10: "" };
      setStepContents(currentContextContents);
    }

    const isStepEmpty = (stepId: number) => {
      const content = currentContextContents[stepId];
      return !content || content.trim() === '' || content === getInitialStepContent(stepId, "");
    };

    let usedCustomContextForStep1 = false;
    if (!uploadedDocFile && audienceTheme !== 'fintech' && customContext.trim() && isStepEmpty(1)) {
      currentContextContents[1] = customContext;
      setStepContents(prev => ({ ...prev, 1: customContext }));
      usedCustomContextForStep1 = true;
    }

    addLog(`🚀 [Process] 自動化流水線啟動：目標主題【${startTheme}】...`, 'info');
    let currentRunningStep = 1;
    try {
      for (let i = 1; i <= STEPS.length; i++) {
        if (!isGeneratingRef.current) break;
        if (!selectedSteps.includes(i)) continue;
        if (isResume && completedSteps.includes(i)) continue;
        if (i === 1 && usedCustomContextForStep1) {
          setCompletedSteps(prev => [...new Set([...prev, 1])]);
          continue;
        }
        currentRunningStep = i;
        addLog(`▶️ [Process] 正在執行 Step ${i}: ${STEPS[i-1]?.name || ''}...`, 'info');
        setActiveStep(i);
        setStreamingText('');

        const activeApiKey = (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__) ? (window as any).__GEMINI_API_KEY__ : "";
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

        const outputText = await callVercelApi(i, context, audienceTheme, activeApiKey, (chunk) => setStreamingText(chunk));
        if (outputText) {
          currentContextContents[i] = outputText;
          setStepContents({ ...currentContextContents });
          setCompletedSteps(prev => [...new Set([...prev, i])]);
          addLog(`✅ [AI] Step ${i} 執行成功！`, 'success');

          if (i === 1 && uploadedDocFile) await handleAutoCropFigures(outputText, uploadedDocFile);
          if (i === 1 && ['travelpreneur', 'brandVisual', 'spatialAesthetics', 'eventVisual'].includes(audienceTheme)) {
            await handleFetchTravelAttractions(outputText);
          }
        }
      }

      addLog(`🎉 [System] 所有企劃步驟全自動流水線執行完畢！`, 'success');
      setCredits(prev => Math.max(0, prev - 15));
      await startNotionExport(currentContextContents, startTheme);
      setActiveStep(1);
    } catch (error: any) {
      notifyUser(`流水線在 Step ${currentRunningStep} 發生中斷: ${error.message}`, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLoadArchive = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const pageId = e.target.value;
    if (!pageId) return;
    setSelectedArchive(pageId);
    addLog(`[Notion] 正在從資料庫讀取專案內容...`, 'info');
    try {
      const response = await fetch(`https://omni-script-pro.vercel.app/api/notion/history?id=${pageId}&theme=${audienceTheme}`);
      const data = await response.json();
      if (data.stepsData) {
        setTheme(data.theme || '');
        setStepContents({
          1: data.stepsData[1] || "", 2: data.stepsData[2] || "", 3: data.stepsData[3] || "",
          4: data.stepsData[4] || "", 5: data.stepsData[5] || "", 6: data.stepsData[6] || "",
          7: data.stepsData[7] || "", 8: data.stepsData[8] || "", 9: data.stepsData[9] || "",
          10: data.stepsData[10] || ""
        });
        setViewState('workspace');
        setActiveTab('creation');
        addLog(`[Notion] 專案讀取成功，已導入內容創作中心！`, 'success');
      }
    } catch (error: any) {
      notifyUser(`讀取失敗: ${error.message}`, 'error');
    }
  };

  const handleStartAuto = () => {
    if (customContext.length > 50000) {
      notifyUser(`字數總和 (${customContext.length} 字) 超過 50000 字上限，請刪減後再執行！`, 'warning');
      return;
    }
    if (!theme.trim() && !customContext.trim()) {
      notifyUser("請輸入「企劃主題」或提供「自訂背景資料」，系統才能為您進行企劃！", 'warning');
      return;
    }
    const isResume = isResumeIntentRef.current;
    const finalTheme = theme.trim() || '自訂企劃 (未命名)';
    runAutoGeneration(finalTheme, isResume);
    isResumeIntentRef.current = false;
  };

  const startManualWorkspace = () => {
    if (!theme.trim() && !customContext.trim()) {
      notifyUser("請輸入「企劃主題」或提供「自訂背景資料」，以便進入手動工作區！", 'warning');
      return;
    }
    if (customContext.trim()) {
      setStepContents(prev => {
        const isStep1Empty = !prev[1] || prev[1].trim() === '' || prev[1] === getInitialStepContent(1, "");
        return isStep1Empty ? { ...prev, 1: customContext } : prev;
      });
    }
    setViewState('workspace');
  };

  const handleFileUpload = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsParsingDoc(true);
      if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf') || file.type.startsWith('image/')) {
        const base64Data: string = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        const mime = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');
        setUploadedDocFile({ name: file.name, type: mime, base64: base64Data, size: file.size });
        if (!theme.trim()) setTheme(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, ' '));
        addLog(`✅ [多模態直通成功] 已掛載《${file.name}》！`, 'success');
        setIsParsingDoc(false);
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = (event: any) => {
        const text = event.target.result;
        if (typeof text === 'string') {
          setCustomContext((prev: string) => (prev ? `${prev}\n\n${text}` : text).substring(0, 50000));
          addLog(`[System] 已成功匯入文件：${file.name}`, 'success');
        }
        setIsParsingDoc(false);
      };
      reader.readAsText(file);
    } catch (err: any) {
      notifyUser(`檔案解析失敗：${err.message}`, 'error');
    } finally {
      setIsParsingDoc(false);
      e.target.value = '';
    }
  };

  const executeClearAllData = () => {
    setTheme('');
    setCustomContext('');
    setUploadedDocFile(null);
    setStepContents({
      1: getInitialStepContent(1, ""), 2: getInitialStepContent(2, ""), 3: getInitialStepContent(3, ""),
      4: getInitialStepContent(4, ""), 5: getInitialStepContent(5, ""), 6: getInitialStepContent(6, ""),
      7: getInitialStepContent(7, ""), 8: getInitialStepContent(8, ""), 9: getInitialStepContent(9, ""),
      10: getInitialStepContent(10, "")
    });
    setCompletedSteps([1]);
    setActiveStep(1);
    setViewState('hub');
    setConfirmClearPending(false);
    addLog('[System] 🗑️ 舊企劃資料已全數清空。', 'info');
  };

  const triggerSingleStepAi = async () => {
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
      const activeApiKey = (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY__) ? (window as any).__GEMINI_API_KEY__ : "";
      const content = await callVercelApi(activeStep, context, audienceTheme, activeApiKey, (chunk) => setStreamingText(chunk));
      setStepContents(prev => ({ ...prev, [activeStep]: content }));
      setCompletedSteps(prev => [...new Set([...prev, activeStep])]);
      setCredits(prev => Math.max(0, prev - 2));
      addLog(`[AI] ✨ Step ${activeStep} 內容生成完畢！`, 'success');

      if (activeStep === 1 && uploadedDocFile) handleAutoCropFigures(content, uploadedDocFile);
      if (activeStep === 1 && ['travelpreneur', 'brandVisual', 'spatialAesthetics', 'eventVisual'].includes(audienceTheme)) {
        handleFetchTravelAttractions(content);
      }
    } catch (error: any) {
      notifyUser(`API 呼叫失敗: ${error.message}`, 'error');
    } finally {
      setIsGenerating(false);
      setStreamingText('');
    }
  };

  const startNotionExport = async (customContents = null, customTheme = null) => {
    setIsNotionExporting(true);
    setNotionStatus('正在同步至 Notion...');
    try {
      const VERCEL_NOTION_URL = 'https://omni-script-pro.vercel.app/api/notion';
      const targetTheme = customTheme || theme || "未命名企劃主題";
      const targetContents = customContents || stepContents;
      const apiUrl = apiEndpoints[audienceTheme] || apiEndpoints['default'] || VERCEL_NOTION_URL;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme: targetTheme,
          title: targetTheme,
          stepsData: targetContents,
          creatorName: curTheme.title,
          audienceTheme
        })
      });
      if (!response.ok) throw new Error(`伺服器錯誤: ${response.status}`);
      const data = await response.json();
      setNotionStatus('✅ 已成功歸檔');
      addLog(`[Notion] ✨ 企劃成功寫入資料庫！`, 'success');
      if (data.id) await uploadExtractedFiguresToNotion(data.id);
      if (data.url) {
        setNotionUrl(data.url);
        fetchArchives();
      }
    } catch (error: any) {
      setNotionStatus('❌ 歸檔失敗');
      addLog(`[Error] 匯出失敗: ${error.message}`, 'error');
    } finally {
      setIsNotionExporting(false);
    }
  };

  const generateNewImage = async () => {
    if (visualGroups.length === 0) return;
    setIsGeneratingImage(true);
    await Promise.all(visualGroups.map(group => generateGroupImage(group)));
    setIsGeneratingImage(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = passcode.trim();
    if (!code) return;
    if (code !== 'travel2026' && code !== 'MASTER') {
      setAuthError('目前僅開放「✈️ 旅遊生活・世界漫遊 (travel2026)」主題登入');
      return;
    }
    try {
      const res = await fetch('https://omni-script-pro.vercel.app/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: code })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setAuthError('');
        setAudienceTheme(data.theme);
        setIsGlobalMaster(data.isMaster);
        sessionStorage.setItem('os_pro_auth', 'true');
        sessionStorage.setItem('os_pro_theme', data.theme);
        if (data.apiEndpoints) {
          sessionStorage.setItem('os_pro_api_endpoints', JSON.stringify(data.apiEndpoints));
          setApiEndpoints(data.apiEndpoints);
        }
        if (data.isMaster) sessionStorage.setItem('os_pro_master', 'true');
        addLog(`[System] 成功驗證授權，載入 ${data.theme} 工作區。`, 'success');
      } else {
        setAuthError(data.error || '授權碼無效或已過期');
      }
    } catch {
      setAuthError('伺服器連線失敗，請稍後再試');
    }
  };

  if (!isMounted) return null;

  return (
    <div
      className={`flex h-screen ${palette.textPrimary} font-sans overflow-hidden selection:bg-cyan-500/20 relative z-0 transition-colors duration-500`}
      style={{ background: palette.rootBg }}
    >
      {/* 柔和氛圍光暈 */}
      <div className={`fixed inset-0 opacity-45 blur-[130px] bg-gradient-to-br ${palette.ambientGradient} -z-10 transition-all duration-700 pointer-events-none`} />

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/45 z-40 lg:hidden backdrop-blur-xs"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* --- 左側導覽側邊欄 --- */}
      <aside className={`fixed inset-y-0 left-0 w-64 ${palette.sidebarBg} flex flex-col justify-between z-50 shrink-0 transform transition-all duration-300 lg:relative lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:shadow-none'}`}>
        <div className="p-4 space-y-5 overflow-y-auto custom-scrollbar">
          {/* 品牌識別標題 */}
          <div className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl border ${palette.borderSubtle} ${palette.elevatedBg}`}>
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${palette.accentGradient} flex items-center justify-center text-white shadow-sm shrink-0`}>
              <Compass className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className={`text-sm font-black tracking-tight ${palette.textPrimary} truncate`}>OmniScript PRO</div>
              <div className={`text-[10px] font-bold ${palette.accentText} truncate`}>全域創作與視覺中樞</div>
            </div>
          </div>

          {/* 導覽選單 */}
          <nav className="space-y-1.5">
            {[
              { id: 'creation', icon: FileText, label: '內容創作中心' },
              { id: 'visual', icon: ImageIcon, label: '視覺發控中心' },
              { id: 'suno', icon: Music, label: 'Suno 配樂中心' },
              { id: 'tts', icon: Volume2, label: 'TTS 語音發控中心' },
              { id: 'Extreme', icon: BookOpen, label: '極速影片中心' },
              { id: 'gods_data', icon: Star, label: '文化地標解碼中心' }
            ].map((tab) => {
              const isTabLocked = !isAuthenticated || (audienceTheme === 'travelpreneur' && !isGlobalMaster && tab.id !== 'creation');
              const isActive = isAuthenticated && activeTab === tab.id;
              return (
                <div key={tab.id} className="space-y-1.5">
                  <button
                    type="button"
                    disabled={isTabLocked}
                    onClick={() => {
                      if (isTabLocked) return;
                      if (tab.id === 'creation' && isAuthenticated && stepContents[1] && stepContents[1].length > 10) {
                        setViewState('workspace');
                      }
                      setActiveTab(tab.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all text-left border relative ${
                      isTabLocked
                        ? `${palette.textMuted} border-transparent opacity-45 cursor-not-allowed select-none`
                        : isActive
                          ? palette.navActive
                          : palette.navHover
                    }`}
                  >
                    {isActive && !isTabLocked && (
                      <div className={`absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-md bg-gradient-to-b ${palette.accentGradient}`} />
                    )}
                    <tab.icon className="w-4 h-4 shrink-0" />
                    <span className="font-semibold flex-1 truncate">{tab.label}</span>
                    {isTabLocked && <Lock className="w-3.5 h-3.5 opacity-75 shrink-0" />}
                  </button>

                  {isActive && !isTabLocked && (tab.id === 'visual' || tab.id === 'Extreme') && (
                    <div className={`mx-1 p-3.5 ${palette.cardBg} border ${palette.borderColor} rounded-xl space-y-3 shadow-2xs`}>
                      <h4 className={`text-[11px] font-bold ${palette.textPrimary} uppercase tracking-wider flex items-center gap-1.5`}>
                        <Sliders className={`w-3.5 h-3.5 ${palette.accentText}`} />
                        視覺參數設定
                      </h4>

                      <div className="space-y-2.5">
                        <div>
                          <label className={`text-[11px] ${palette.textSecondary} font-bold block mb-1`}>畫風濾鏡</label>
                          <select
                            value={currentImageStyle.id}
                            onChange={(e) => {
                              const selectedId = e.target.value;
                              const rec = audienceStyles?.[audienceTheme];
                              if (rec && rec.id === selectedId) { setCurrentImageStyle(rec); return; }
                              const pop = popularStyles?.find((s: any) => s.id === selectedId);
                              if (pop) setCurrentImageStyle(pop);
                            }}
                            className={`w-full border rounded-lg px-2 py-1.5 text-[11px] focus:outline-none ${palette.inputBg}`}
                          >
                            {audienceStyles?.[audienceTheme] && (
                              <optgroup label="💡 專屬推薦風格">
                                <option value={audienceStyles[audienceTheme].id}>✨ {audienceStyles[audienceTheme].name}</option>
                              </optgroup>
                            )}
                            <optgroup label="🔥 精選畫風">
                              {popularStyles?.map((style: any) => (
                                <option key={style.id} value={style.id}>{style.name}</option>
                              ))}
                            </optgroup>
                          </select>
                        </div>

                        <div>
                          <label className={`text-[11px] ${palette.textSecondary} font-bold block mb-1`}>輸出比例 / 步驟</label>
                          <select
                            value={visualStep}
                            onChange={(e) => setVisualStep(Number(e.target.value))}
                            className={`w-full border rounded-lg px-2 py-1.5 text-[11px] focus:outline-none ${palette.inputBg}`}
                          >
                            {isDesignVisualTheme ? (
                              designVisualSteps.map((s: any) => (
                                <option key={s.id} value={s.id}>Step {s.id} - {s.name}</option>
                              ))
                            ) : (
                              <>
                                <option value={6}>16:9 - 橫幅縮圖 (YouTube / FB)</option>
                                <option value={7}>9:16 - 短片直式封面 (Shorts / Reels)</option>
                                <option value={8}>16:9 - 意象圖 / 海報</option>
                                <option value={10}>16:9 / 9:16 - 社群推播素材</option>
                              </>
                            )}
                          </select>
                        </div>

                        <div>
                          <label className={`text-[11px] ${palette.textSecondary} font-bold block mb-1`}>影像生成引擎</label>
                          <select
                            value={imageEngine}
                            onChange={(e) => setImageEngine(e.target.value)}
                            className={`w-full border rounded-lg px-2 py-1.5 text-[11px] focus:outline-none ${palette.inputBg}`}
                          >
                            {IMAGE_ENGINES.map(engine => (
                              <option key={engine.id} value={engine.id}>{engine.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* 左側底部：四套美學配色快速切換卡 */}
        <div className={`p-3.5 border-t ${palette.borderSubtle} space-y-2 ${!isAuthenticated ? 'opacity-45 pointer-events-none select-none' : ''}`}>
          <div className={`text-[10px] font-bold uppercase tracking-wider ${palette.textMuted} flex items-center gap-1.5 px-1`}>
            <Palette className={`w-3.5 h-3.5 ${palette.accentText}`} />
            <span>介面美學配色 (4選1)</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {Object.values(APP_COLOR_PALETTES).map((scheme: any) => {
              const isSelected = colorPaletteId === scheme.id;
              return (
                <button
                  key={scheme.id}
                  type="button"
                  disabled={!isAuthenticated}
                  onClick={() => { if (isAuthenticated) handleSelectPalette(scheme.id); }}
                  className={`flex flex-col justify-between p-2 rounded-xl border text-left transition-all ${
                    isSelected
                      ? `${palette.navActive} font-bold`
                      : `${palette.cardBg} ${palette.borderSubtle} ${palette.textSecondary} hover:opacity-90`
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="text-[11px] truncate">{scheme.shortName}</span>
                    <div className="flex items-center -space-x-1 shrink-0">
                      {scheme.swatches.slice(0, 2).map((hex: string, idx: number) => (
                        <span
                          key={idx}
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className={`text-[9px] ${palette.textMuted} truncate`}>{scheme.badge.split('·')[0].trim()}</div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* --- 中央主工作區 --- */}
      <div className="flex-1 flex flex-col min-w-0 bg-transparent relative">
        {/* Top Header：整合四套配色即時切換膠囊列 */}
        <header className={`min-h-14 ${palette.headerBg} flex flex-wrap items-center justify-between px-4 lg:px-6 py-2 z-10 shrink-0 gap-3 transition-colors duration-300 ${!isAuthenticated ? 'opacity-50 pointer-events-none select-none' : ''}`}>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={!isAuthenticated}
              onClick={() => { if (isAuthenticated) setIsMobileMenuOpen(true); }}
              className={`lg:hidden p-2 -ml-2 ${palette.textSecondary} hover:opacity-80`}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold ${palette.textSecondary} hidden sm:inline`}>🎨 配色切換：</span>
              <div className={`flex items-center gap-1 p-1 rounded-full border ${palette.borderSubtle} ${palette.cardSubBg}`}>
                {Object.values(APP_COLOR_PALETTES).map((scheme: any) => {
                  const active = colorPaletteId === scheme.id;
                  return (
                    <button
                      key={scheme.id}
                      type="button"
                      disabled={!isAuthenticated}
                      onClick={() => { if (isAuthenticated) handleSelectPalette(scheme.id); }}
                      title={scheme.desc}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                        !isAuthenticated ? 'cursor-not-allowed' : 'cursor-pointer'
                      } ${
                        active ? palette.pillActive : `${palette.textSecondary} hover:opacity-80`
                      }`}
                    >
                      <span className="flex items-center -space-x-1">
                        {scheme.swatches.slice(0, 2).map((hex: string, i: number) => (
                          <span key={i} className="w-2.5 h-2.5 rounded-full ring-1 ring-white/80" style={{ backgroundColor: hex }} />
                        ))}
                      </span>
                      <span>{scheme.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={`text-[11px] font-medium ${palette.textSecondary} hidden xl:flex items-center gap-2`}>
            <Sparkles className={`w-3.5 h-3.5 ${palette.accentWarmText}`} />
            <span>{palette.desc}</span>
          </div>
        </header>

        {/* 全域非阻塞通知橫幅 */}
        {bannerNotice && (
          <div className="mx-6 mt-3 px-4 py-2.5 rounded-xl bg-slate-900 text-amber-300 border border-amber-400/40 text-xs font-semibold flex items-center justify-between shadow-lg z-30">
            <span>{bannerNotice}</span>
            <button onClick={() => setBannerNotice('')} className="text-slate-400 hover:text-white ml-4">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* --- Central Main Content Panels --- */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {activeTab === 'creation' && (
            viewState === 'hub' ? (
              <div className="flex-1 p-4 md:p-8 flex flex-col items-center overflow-y-auto relative bg-transparent">
                <div className={`w-full max-w-2xl ${palette.cardBg} backdrop-blur-xl border ${palette.borderColor} shadow-xl rounded-3xl p-6 md:p-8 relative space-y-6 my-auto shrink-0 transition-colors duration-300`}>
                  <div className={`absolute left-0 right-0 top-0 h-1 rounded-t-3xl bg-gradient-to-r ${palette.accentGradient}`} />

                  {!isAuthenticated ? (
                    <>
                      <div className="text-center space-y-2">
                        <div className={`w-14 h-14 bg-gradient-to-br ${palette.accentGradient} text-white rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4`}>
                          <Lock className="w-7 h-7" />
                        </div>
                        <h2 className={`text-2xl md:text-3xl font-black tracking-tight ${palette.textPrimary}`}>
                          品牌美學 × 整合行銷 
                        </h2>
                        <p className={`text-xs ${palette.textSecondary} font-medium max-w-md mx-auto leading-relaxed`}>
                          請輸入授權碼進入系統，或點擊下方主題授權碼一鍵帶入。
                        </p>
                      </div>

                      <div className={`mt-4 ${palette.cardSubBg} border ${palette.borderSubtle} rounded-2xl p-4 text-left space-y-3`}>
                        <div className={`flex items-center gap-1.5 text-xs font-bold ${palette.textPrimary} border-b ${palette.borderSubtle} pb-2`}>
                          <Sparkles className={`w-4 h-4 ${palette.accentText} shrink-0`} />
                          <span>主題授權碼（點擊快速帶入）：</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium">
                          {[
                            { label: '✈️ 旅遊生活・世界漫遊', code: 'travel2026' },
                            { label: '🎨 品牌視覺・DM與主視覺', code: 'brandvisual2026' },
                            { label: '🏛️ 空間美學・門市櫥窗陳列', code: 'spatial2026' },
                            { label: '🎪 活動視覺・旅展展館企劃', code: 'eventvisual2026' },
                            { label: '🏛️ 民俗信仰・文化傳承', code: 'culture2026' },
                            { label: '🍳 美食料理・風味探索', code: 'food2026' },
                            { label: '💄 美妝保養・悅己美學', code: 'beauty2026' },
                            { label: '💼 企劃文案・AI 提案', code: 'proposal2026' }
                          ].map((item) => {
                            const isAllowed = item.code === 'travel2026';
                            return (
                              <button
                                key={item.code}
                                type="button"
                                disabled={!isAllowed}
                                onClick={() => {
                                  if (!isAllowed) return;
                                  setPasscode(item.code);
                                  setAuthError('');
                                }}
                                className={`flex items-center justify-between ${palette.cardBg} px-3 py-2 rounded-xl border transition-all text-left ${
                                  isAllowed
                                    ? 'border-cyan-500/70 hover:border-cyan-500 shadow-2xs cursor-pointer'
                                    : `${palette.borderSubtle} opacity-45 cursor-not-allowed select-none`
                                }`}
                              >
                                <span className={`${palette.textPrimary} truncate mr-2`}>{item.label}</span>
                                {isAllowed ? (
                                  <code className={`font-mono font-bold ${palette.accentText} ${palette.elevatedBg} px-2 py-0.5 rounded shrink-0`}>
                                    {item.code}
                                  </code>
                                ) : (
                                  <span className={`flex items-center gap-1 text-[10px] ${palette.textMuted} ${palette.cardSubBg} px-2 py-0.5 rounded shrink-0`}>
                                    <Lock className="w-3 h-3" />
                                    <span>未開放</span>
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <form onSubmit={handleLogin} className="space-y-4 mt-4">
                        <input
                          type="password"
                          placeholder="輸入授權碼（例如 travel2026）"
                          value={passcode}
                          onChange={(e) => { setPasscode(e.target.value); setAuthError(''); }}
                          className={`w-full border rounded-2xl px-6 py-3.5 text-sm font-semibold text-center focus:outline-none transition-all tracking-widest ${palette.inputBg}`}
                          autoFocus
                        />
                        {authError && <p className="text-rose-500 text-xs text-center font-bold">{authError}</p>}
                        <button
                          type="submit"
                          className={`w-full py-3.5 rounded-2xl ${palette.primaryBtn} text-sm transition-all flex items-center justify-center gap-2 cursor-pointer`}
                        >
                          <Lock className="w-4 h-4" />
                          解鎖並登入工作區
                        </button>
                      </form>
                    </>
                  ) : (
                    <>
                      <div className="text-center space-y-2">
                        <h2 className={`text-2xl md:text-3xl font-black tracking-tight ${palette.textPrimary}`}>
  設計<span className={palette.accentText}>點亮</span>品牌價值，行銷<span className={palette.accentWarmText}>觸動</span>人心
</h2>
                        <p className={`text-XS ${palette.textSecondary} font-medium max-w-md mx-auto leading-relaxed`}>
                          匠心藏進細節，用有溫度的美學說好每一個品牌故事。
                        </p>
                      </div>

                      {/* 受眾領域選擇按鈕列 */}
                      <div className="flex justify-center gap-1.5 flex-wrap">
                        {Object.values(audienceThemes).map((themeObj: any) => {
                          const isSel = audienceTheme === themeObj.id;
                          const isDisabled = !isSel && !isGlobalMaster;
                          return (
                            <button
                              key={themeObj.id}
                              onClick={() => handleThemeChange(themeObj.id)}
                              disabled={isDisabled}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                                isSel
                                  ? palette.pillActive
                                  : isDisabled
                                    ? `${palette.pillInactive} opacity-45 cursor-not-allowed`
                                    : palette.pillInactive
                              }`}
                            >
                              {themeObj.title}
                            </button>
                          );
                        })}
                      </div>

                      {/* 主題輸入區 */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <span className={`text-xs font-bold ${palette.textSecondary}`}>🎬 輸入創作核心企劃主題</span>
                          <div className="flex items-center gap-2">
                            {audienceTheme === 'fintech' && (
                              <>
                                <button
                                  onClick={handleFetchBenchmark}
                                  disabled={isFetchingBenchmark}
                                  className={`px-3 py-1 rounded-full ${palette.secondaryBtn} font-bold text-xs cursor-pointer`}
                                >
                                  {isFetchingBenchmark ? '抓取中...' : '📊 盤前基準'}
                                </button>
                                <button
                                  onClick={() => setShowDPlanModal(true)}
                                  className={`px-3 py-1 rounded-full ${palette.secondaryBtn} font-bold text-xs cursor-pointer`}
                                >
                                  📥 匯入 D-Plan
                                </button>
                              </>
                            )}
                            <button
                              onClick={handleFetchRadar}
                              disabled={isFetchingRadar}
                              className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${palette.secondaryBtn} font-bold text-xs transition-all cursor-pointer`}
                            >
                              {isFetchingRadar ? (
                                <>
                                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                  <span>抓取中...</span>
                                </>
                              ) : (
                                <>
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>⚡ AI {getThemeLabel(audienceTheme)}快訊雷達</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <input
                          type="text"
                          placeholder={getDynamicThemePlaceholder(audienceTheme)}
                          value={theme}
                          onChange={(e) => setTheme(e.target.value)}
                          className={`w-full border rounded-2xl px-5 py-3.5 text-sm font-semibold focus:outline-none transition-all ${palette.inputBg}`}
                        />

                        {/* 自訂背景資料區 */}
                        <div className="space-y-2 pt-1">
                          <div className="flex items-center justify-between">
                            <label className={`text-xs ${palette.textSecondary} font-bold`}>自訂背景資料 / 參考文件 (選填)</label>
                            <label className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${palette.secondaryBtn} text-xs font-semibold cursor-pointer transition-colors`}>
                              {isParsingDoc ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UploadCloud className="w-3.5 h-3.5" />}
                              <span>{isParsingDoc ? '封裝中...' : '上傳文件/PDF/圖片'}</span>
                              <input type="file" accept=".json,.txt,.md,.csv,.pdf,.doc,.docx,image/*" className="hidden" disabled={isParsingDoc} onChange={handleFileUpload} />
                            </label>
                          </div>

                          <div className="relative">
                            <textarea
                              maxLength={50000}
                              placeholder="請貼上參考文章、行程草案或官方新聞稿..."
                              value={customContext}
                              onChange={(e) => setCustomContext(e.target.value)}
                              className={`w-full border rounded-xl px-4 py-3 text-xs focus:outline-none h-24 resize-none custom-scrollbar pb-6 ${palette.inputBg}`}
                            />
                            <div className={`absolute bottom-2 right-3 text-[11px] font-mono ${palette.textMuted}`}>
                              {customContext.length} / 50000
                            </div>
                          </div>
                        </div>

                        {/* 模組化勾選清單 */}
                        <div className={`space-y-2 pt-2 border-t ${palette.borderSubtle}`}>
                          <label className={`text-xs ${palette.textSecondary} font-bold block`}>📦 選擇要生成的素材矩陣 (可自由勾選)</label>
                          <div className="flex flex-wrap gap-1.5 pb-1">
                            {STEPS.map((step: any, idx: number) => {
                              const stepNum = idx + 1;
                              const isRequired = stepNum === 1 || stepNum === 2;
                              const isSelected = selectedSteps.includes(stepNum);
                              return (
                                <button
                                  key={stepNum}
                                  type="button"
                                  disabled={isRequired}
                                  onClick={() => {
                                    if (isSelected) setSelectedSteps(prev => prev.filter(s => s !== stepNum));
                                    else setSelectedSteps(prev => [...prev, stepNum].sort((a, b) => a - b));
                                  }}
                                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all border ${
                                    (isSelected || isRequired) ? palette.pillActive : palette.pillInactive
                                  }`}
                                >
                                  <div className="flex items-center gap-1">
                                    {(isSelected || isRequired) && <Check className="w-3 h-3" />}
                                    <span>{step.name}</span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 主要行動按鈕 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                          <button
                            onClick={() => { isResumeIntentRef.current = false; handleStartAuto(); }}
                            className={`py-3.5 rounded-2xl ${palette.primaryBtn} text-xs flex flex-col items-center justify-center gap-1 transition-all active:scale-98 cursor-pointer`}
                          >
                            <div className="flex items-center gap-2">
                              <Play className="w-4 h-4 fill-current" />
                              <span>一鍵全自動模式</span>
                            </div>
                            <span className="text-[11px] opacity-85 font-normal">自動考證、抓取實景圖表並產出全套腳本</span>
                          </button>

                          <button
                            onClick={startManualWorkspace}
                            className={`py-3.5 rounded-2xl ${palette.cardSubBg} border ${palette.borderColor} ${palette.textPrimary} hover:opacity-90 font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all cursor-pointer`}
                          >
                            <div className="flex items-center gap-2">
                              <Sliders className={`w-4 h-4 ${palette.accentText}`} />
                              <span>分步編輯工作流</span>
                            </div>
                            <span className={`text-[11px] ${palette.textSecondary} font-normal`}>手動調校，逐步建構客製化矩陣腳本</span>
                          </button>
                        </div>
                      </div>

                      {/* Notion 載入區 */}
                      {isGlobalMaster && (
                        <div className={`pt-4 border-t ${palette.borderSubtle} flex flex-col items-center gap-2.5`}>
                          <div className={`flex items-center gap-2 text-xs font-bold ${palette.accentText}`}>
                            <UploadCloud className="w-4 h-4" />
                            <span>從 Notion 載入已歸檔專案</span>
                          </div>
                          <select
                            value={selectedArchive}
                            onChange={handleLoadArchive}
                            className={`w-full border rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none cursor-pointer text-center ${palette.inputBg}`}
                          >
                            <option value="">-- {archiveList.length === 0 ? '載入清單中...' : '點擊選擇團隊專案'} --</option>
                            {archiveList.map((item: any) => (
                              <option key={item.id} value={item.id}>📄 {item.title} ({item.createdTime})</option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* 防誤觸清空企劃按鈕 */}
                      <div className="pt-1 flex justify-center">
                        {!confirmClearPending ? (
                          <button
                            onClick={() => setConfirmClearPending(true)}
                            className="text-xs text-rose-500 hover:text-rose-400 transition-colors flex items-center gap-1.5 px-3 py-1 rounded-full hover:bg-rose-500/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>清空企劃</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-400/40 px-3 py-1.5 rounded-full text-xs">
                            <span className="text-rose-600 font-bold">確定清空所有資料？</span>
                            <button onClick={executeClearAllData} className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white font-bold">確認</button>
                            <button onClick={() => setConfirmClearPending(false)} className={`px-2 py-0.5 rounded-full ${palette.textSecondary}`}>取消</button>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              /* --- 工作區編輯畫面 --- */
              <div className="flex-1 flex overflow-hidden">
                <div className="relative shrink-0 h-full flex flex-col">
                  <div className={`relative flex flex-col border-r ${palette.borderSubtle} ${palette.sidebarBg} transition-all duration-300 h-full`}>
                    {isGlobalMaster && (
                      <button
                        onClick={() => setIsStepFlowHidden(!isStepFlowHidden)}
                        className={`absolute top-4 -right-3 z-20 flex items-center justify-center w-6 h-6 ${palette.primaryBtn} rounded-full shadow-md`}
                      >
                        {isStepFlowHidden ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
                      </button>
                    )}

                    <div className={`flex-1 overflow-y-auto space-y-1.5 custom-scrollbar transition-all duration-300 ${isStepFlowHidden ? 'w-0 p-0 overflow-hidden opacity-0' : 'w-64 p-4 opacity-100'}`}>
                      <div className="flex items-center justify-between mb-3 px-1">
                        <span className={`text-[11px] font-bold ${palette.textMuted} uppercase tracking-widest`}>{STEPS.length}-Step Flow</span>
                        <span className={`${palette.accentText} text-[11px] font-mono font-bold`}>{completedSteps.length}/{STEPS.length}</span>
                      </div>
                      {STEPS.map((step: any) => {
                        const isActive = activeStep === step.id;
                        const isDone = completedSteps.includes(step.id);
                        const Icon = iconMap[step.icon] || FileText;
                        return (
                          <button
                            key={step.id}
                            onClick={() => setActiveStep(step.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left border ${
                              isActive ? palette.navActive : palette.navHover
                            }`}
                          >
                            <div className="relative shrink-0">
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? palette.elevatedBg : palette.cardSubBg}`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              {isDone && (
                                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full flex items-center justify-center shadow">
                                  <Check className="w-2 h-2 text-white" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className={`text-[10px] ${palette.textMuted} uppercase`}>Step {step.id}</div>
                              <div className="text-xs font-bold truncate">{step.name}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex-1 bg-transparent p-6 overflow-y-auto relative flex flex-col custom-scrollbar pb-24">
                  <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5 shrink-0">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <button
                            onClick={() => { setActiveTab('creation'); setViewState('hub'); }}
                            className={`text-xs ${palette.textSecondary} hover:opacity-80 flex items-center gap-1 font-bold`}
                          >
                            ← 返回創作大廳
                          </button>
                          <span className={palette.textMuted}>•</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${palette.elevatedBg} ${palette.accentText}`}>
                            STEP {activeStep}
                          </span>
                        </div>
                        <h3 className={`text-xl font-bold ${palette.textPrimary}`}>
                          {STEPS[activeStep - 1]?.name || '載入中...'}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={handleDownloadCapCutJson}
                          className={`px-3 py-1.5 rounded-xl ${palette.secondaryBtn} font-bold text-xs flex items-center gap-1.5`}
                        >
                          <Download className="w-3.5 h-3.5" />
                          🎬 匯出剪映草稿
                        </button>

                        <button
                          onClick={handleDownloadPdf}
                          className={`px-3 py-1.5 rounded-xl ${palette.cardBg} border ${palette.borderColor} ${palette.textPrimary} font-bold text-xs flex items-center gap-1.5`}
                        >
                          <FileText className="w-3.5 h-3.5" />
                          📄 匯出 PDF
                        </button>

                        <button
                          onClick={() => startNotionExport()}
                          disabled={isNotionExporting}
                          className={`px-3 py-1.5 rounded-xl ${palette.cardBg} border ${palette.borderColor} ${palette.accentText} font-bold text-xs flex items-center gap-1.5`}
                        >
                          <UploadCloud className="w-3.5 h-3.5" />
                          {isNotionExporting ? '同步中...' : '歸檔至 Notion'}
                        </button>

                        <button
                          onClick={triggerSingleStepAi}
                          disabled={isGenerating}
                          className={`flex items-center gap-2 px-4 py-2 ${palette.primaryBtn} disabled:opacity-50 text-xs rounded-xl transition-all`}
                        >
                          <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                          {isGenerating ? 'AI 生成中...' : 'AI 重新生成'}
                        </button>
                      </div>
                    </div>

                    <div className={`flex-1 relative min-h-[500px] ${palette.cardBg} border ${palette.borderColor} rounded-2xl shadow-sm overflow-hidden flex flex-col`}>
                      {isGenerating ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
                          <RefreshCw className={`w-8 h-8 animate-spin ${palette.accentText}`} />
                          <h4 className={`text-base font-bold ${palette.textPrimary}`}>AI 正在編寫 Step {activeStep} 內容...</h4>
                          {streamingText && (
                            <div className={`w-full max-w-2xl max-h-80 overflow-y-auto text-left p-4 rounded-xl border ${palette.borderSubtle} ${palette.cardSubBg} font-mono text-xs whitespace-pre-wrap`}>
                              {streamingText}
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          <textarea
                            value={stepContents[activeStep]}
                            onChange={(e) => setStepContents(prev => ({ ...prev, [activeStep]: e.target.value }))}
                            className={`p-6 font-mono text-sm ${palette.textPrimary} focus:outline-none overflow-y-auto whitespace-pre-wrap leading-relaxed bg-transparent resize-none border-none w-full flex-1 custom-scrollbar`}
                          />
                          {activeStep === 1 && (Object.keys(extractedFigures).length > 0 || isCroppingFigures) && (
                            <div className={`border-t ${palette.borderSubtle} ${palette.elevatedBg} p-3.5 shrink-0`}>
                              <div className="flex items-center justify-between mb-2">
                                <span className={`text-xs font-bold ${palette.textPrimary} flex items-center gap-1.5`}>
                                  📸 旅遊實景 / 原生圖表資產庫 ({Object.keys(extractedFigures).length} 張)
                                </span>
                              </div>
                              <div className="flex gap-3 overflow-x-auto pb-1 custom-scrollbar">
                                {Object.values(extractedFigures).map((fig) => (
                                  <div
                                    key={fig.id}
                                    onClick={() => setPreviewFigureModal(fig)}
                                    className={`group shrink-0 w-36 ${palette.cardBg} rounded-xl border ${palette.borderColor} p-2 shadow-2xs hover:shadow-md transition-all cursor-pointer`}
                                  >
                                    <div className="w-full h-20 bg-slate-900/10 rounded-lg overflow-hidden flex items-center justify-center">
                                      <img src={fig.dataUrl} alt={fig.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="mt-1.5">
                                      <div className={`text-[11px] font-bold ${palette.textPrimary} truncate`}>{fig.id}</div>
                                      <div className={`text-[10px] ${palette.textSecondary} truncate`}>{fig.title}</div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          )}

          {/* TAB 2: 視覺發控中心 */}
          {activeTab === 'visual' && (
            <div className="flex-1 p-6 overflow-y-auto bg-transparent custom-scrollbar">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h3 className={`text-xl font-bold ${palette.textPrimary} flex items-center gap-2.5`}>
                      <ImageIcon className={`w-5 h-5 ${palette.accentText}`} />
                      視覺調度中心
                    </h3>
                    <p className={`text-xs ${palette.textSecondary} mt-1`}>控制與生成橫幅縮圖、短片直式封面及社群視覺素材。</p>
                  </div>
                  <button
                    onClick={generateNewImage}
                    disabled={isGeneratingImage || visualGroups.length === 0}
                    className={`px-4 py-2 rounded-xl ${palette.primaryBtn} text-xs flex items-center gap-1.5 disabled:opacity-50`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isGeneratingImage ? '批次渲染中...' : '✨ AI 批次繪製全部影像'}</span>
                  </button>
                </div>

                {visualGroups.length === 0 ? (
                  <div className={`${palette.cardBg} border ${palette.borderColor} rounded-2xl p-10 text-center space-y-2`}>
                    <ImageIcon className={`w-8 h-8 mx-auto ${palette.textMuted}`} />
                    <p className={`text-xs ${palette.textSecondary}`}>尚無視覺 Prompt 資料，請先於內容創作中心生成對應視覺步驟。</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {visualGroups.map((group: any) => (
                      <div key={group.id} className={`${palette.cardBg} border ${palette.borderColor} rounded-2xl overflow-hidden shadow-sm flex flex-col`}>
                        <div className={`w-full h-44 ${palette.cardSubBg} relative flex items-center justify-center overflow-hidden`}>
                          {groupImages[group.id] ? (
                            <img src={groupImages[group.id]} alt={group.title} className="w-full h-full object-cover" />
                          ) : generatingGroups[group.id] ? (
                            <div className="flex flex-col items-center gap-2">
                              <RefreshCw className={`w-5 h-5 animate-spin ${palette.accentText}`} />
                              <span className={`text-xs ${palette.accentText}`}>正在生成影像...</span>
                            </div>
                          ) : (
                            <div className={`${palette.textMuted} text-xs flex items-center gap-2`}>
                              <ImageIcon className="w-4 h-4" /> 尚未生成影像
                            </div>
                          )}
                        </div>

                        <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <h5 className={`text-xs font-bold ${palette.textPrimary}`}>{group.title}</h5>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => handleCopyAndGo(group, 'gemini')}
                                  className={`px-2 py-1 rounded-md text-[10px] font-bold ${palette.secondaryBtn}`}
                                  title="複製指令並開啟 Gemini"
                                >
                                  Gemini
                                </button>
                                <button
                                  onClick={() => handleDownloadImage(groupImages[group.id], group.title)}
                                  className={`p-1.5 rounded-lg ${palette.cardSubBg} ${palette.textSecondary} hover:opacity-80`}
                                >
                                  <Download className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <textarea
                              className={`w-full text-xs font-mono mt-1 p-2.5 border rounded-xl resize-y focus:outline-none min-h-[64px] ${palette.inputBg}`}
                              value={group.prompt}
                              onChange={(e) => {
                                const newVal = e.target.value;
                                setParsedVisualGroups(prev => prev.map((g: any) => g.id === group.id ? { ...g, prompt: newVal } : g));
                              }}
                            />
                          </div>

                          <button
                            onClick={() => generateGroupImage(group)}
                            disabled={generatingGroups[group.id]}
                            className={`w-full py-2 rounded-xl ${palette.primaryBtn} text-xs flex items-center justify-center gap-1.5 disabled:opacity-50`}
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{generatingGroups[group.id] ? '正在渲染...' : '✨ AI 繪製影像'}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Suno 配樂中心 */}
          {activeTab === 'suno' && (
            <div className="flex-1 p-6 overflow-y-auto bg-transparent custom-scrollbar">
              <div className="max-w-4xl mx-auto space-y-6">
                <div>
                  <h3 className={`text-xl font-bold ${palette.textPrimary} flex items-center gap-2.5`}>
                    <Music className={`w-5 h-5 ${palette.accentText}`} />
                    Suno 配樂中心
                  </h3>
                  <p className={`text-xs ${palette.textSecondary} mt-1`}>依據企劃氛圍與剪輯節奏生成主題曲與 BGM。</p>
                </div>
                <div className={`${palette.cardBg} border ${palette.borderColor} rounded-2xl p-5 space-y-4 shadow-sm`}>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                      className={`w-10 h-10 rounded-full ${palette.primaryBtn} flex items-center justify-center shrink-0`}
                    >
                      {isPlayingMusic ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span className={palette.textPrimary}>預覽音軌：{musicGenre}</span>
                        <span className={palette.accentText}>{musicProgress}%</span>
                      </div>
                      <div className={`w-full h-2 rounded-full ${palette.cardSubBg} overflow-hidden`}>
                        <div className={`h-full bg-gradient-to-r ${palette.accentGradient} transition-all`} style={{ width: `${musicProgress}%` }} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className={`text-xs ${palette.textSecondary} font-bold block mb-1`}>配樂風格 (Style of Music)</label>
                    <input
                      type="text"
                      value={musicGenre}
                      onChange={(e) => setMusicGenre(e.target.value)}
                      className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none ${palette.inputBg}`}
                    />
                  </div>
                  <div>
                    <label className={`text-xs ${palette.textSecondary} font-bold block mb-1`}>歌詞與段落結構</label>
                    <textarea
                      value={stepContents[9]}
                      onChange={(e) => setStepContents(prev => ({ ...prev, 9: e.target.value }))}
                      className={`w-full border rounded-xl p-3 text-xs focus:outline-none h-48 resize-none ${palette.inputBg}`}
                    />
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
              addLog={addLog}
              palette={palette}
            />
          )}

          {/* TAB 4: Extreme 影片整合中心 */}
          {activeTab === 'Extreme' && (
            <div className="flex-1 p-6 overflow-y-auto bg-transparent custom-scrollbar">
              <div className="max-w-5xl mx-auto space-y-6">
                <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${palette.cardBg} p-4 rounded-2xl border ${palette.borderColor} shadow-sm`}>
                  <div>
                    <h3 className={`text-xl font-bold ${palette.textPrimary} flex items-center gap-2.5`}>
                      <BookOpen className={`w-5 h-5 ${palette.accentText}`} />
                      Extreme 極速分鏡整合中心
                    </h3>
                    <p className={`text-xs ${palette.textSecondary} mt-1`}>自動綁定實景／原檔圖表作為分鏡墊圖，支援批次生圖與剪映草稿匯出。</p>
                  </div>

                  <div className={`flex items-center ${palette.cardSubBg} p-1 rounded-xl border ${palette.borderSubtle}`}>
                    <button
                      onClick={() => setExtremeSource('step2')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${extremeSource === 'step2' ? palette.pillActive : palette.textSecondary}`}
                    >
                      🎬 深度長片 (Step 2)
                    </button>
                    <button
                      onClick={() => setExtremeSource('step4')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${extremeSource === 'step4' ? palette.pillActive : palette.textSecondary}`}
                    >
                      📱 爆款短片 (Step 4)
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    onClick={handleGenerateExtremeImages}
                    disabled={isGeneratingExtreme}
                    className={`px-5 py-2.5 rounded-xl ${palette.primaryBtn} text-xs flex items-center gap-2 disabled:opacity-50`}
                  >
                    <Palette className="w-4 h-4" />
                    開始生成 {ExtremeParsedGroups.length || 0} 張分鏡
                  </button>
                  <button
                    onClick={() => handleDownloadExtremePython('zh')}
                    className={`px-4 py-2.5 rounded-xl ${palette.secondaryBtn} text-xs font-bold flex items-center gap-1.5`}
                  >
                    <Download className="w-4 h-4" />
                    匯出剪映草稿 (.py)
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ExtremeParsedGroups.map((g: any, i: number) => {
                    const isGen = generatingGroups[g.id];
                    const imageBase64 = groupImages[g.id];
                    return (
                      <div key={g.id} className={`${palette.cardBg} border ${palette.borderColor} rounded-2xl overflow-hidden shadow-sm flex flex-col`}>
                        <div className={`relative aspect-video ${palette.cardSubBg}`}>
                          {isGen ? (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Loader2 className={`w-6 h-6 ${palette.accentText} animate-spin`} />
                            </div>
                          ) : imageBase64 ? (
                            <img src={imageBase64} alt={`Scene ${i + 1}`} className="w-full h-full object-cover" />
                          ) : g.localImage ? (
                            <img src={`data:${g.localImage.mimeType};base64,${g.localImage.data}`} alt="Attraction" className="w-full h-full object-cover" />
                          ) : (
                            <div className={`absolute inset-0 flex items-center justify-center ${palette.textMuted} text-xs gap-2`}>
                              <ImageIcon className="w-4 h-4" /> 尚未生成影像
                            </div>
                          )}
                          <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/55 rounded text-[10px] text-white font-mono font-bold">
                            {String(i + 1).padStart(2, '0')}
                          </div>
                        </div>

                        <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                          <div>
                            <h5 className={`text-xs font-bold ${palette.textPrimary} truncate`}>{g.title}</h5>
                            <textarea
                              className={`w-full text-[11px] font-mono mt-1.5 p-2 border rounded-lg resize-y focus:outline-none min-h-[54px] ${palette.inputBg}`}
                              value={g.prompt}
                              onChange={(e) => {
                                const newVal = e.target.value;
                                setExtremeParsedGroups(prev => prev.map((item: any) => item.id === g.id ? { ...item, prompt: newVal } : item));
                              }}
                            />
                          </div>
                          <button
                            onClick={() => generateGroupImage(g)}
                            className={`w-full py-2 rounded-xl ${palette.primaryBtn} text-xs flex items-center justify-center gap-1.5`}
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>單張重新生成</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: 文化地標解碼中心 */}
          {activeTab === 'gods_data' && (
            <div className="flex-1 p-6 overflow-y-auto bg-transparent custom-scrollbar">
              <div className="max-w-5xl mx-auto space-y-6">
                <h3 className={`text-xl font-bold ${palette.textPrimary} flex items-center gap-2.5`}>
                  <Star className={`w-5 h-5 ${palette.accentText}`} />
                  文化地標與信仰解碼中心
                </h3>
                <div className={`${palette.cardBg} rounded-2xl p-5 border ${palette.borderColor} flex flex-col md:flex-row gap-3 shadow-sm`}>
                  <input
                    value={godsInput}
                    onChange={(e) => setGodsInput(e.target.value)}
                    placeholder="輸入文化地標或神明尊號，以逗號分隔..."
                    className={`flex-1 px-4 py-3 border rounded-xl text-xs focus:outline-none ${palette.inputBg}`}
                  />
                  <button
                    onClick={async () => {
                      if (!godsInput.trim()) return;
                      setIsGeneratingGods(true);
                      try {
                        const res = await fetch('https://omni-script-pro.vercel.app/api/gods-generate', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ names: godsInput })
                        });
                        const data = await res.json();
                        if (data.cards) setGodsCards(data.cards);
                      } finally {
                        setIsGeneratingGods(false);
                      }
                    }}
                    disabled={isGeneratingGods}
                    className={`px-6 py-3 rounded-xl ${palette.primaryBtn} text-xs flex items-center justify-center gap-2`}
                  >
                    <Sparkles className={`w-4 h-4 ${isGeneratingGods ? 'animate-spin' : ''}`} />
                    {isGeneratingGods ? '考證中...' : '開始考證'}
                  </button>
                </div>

                {godsCards.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {godsCards.map((card: any, idx: number) => (
                      <div key={idx} className={`${palette.cardBg} border ${palette.borderColor} rounded-2xl p-4 space-y-2 shadow-sm`}>
                        <div className={`text-sm font-bold ${palette.accentText}`}>{card.name || card.title}</div>
                        <p className={`text-xs ${palette.textSecondary} whitespace-pre-wrap leading-relaxed`}>{card.summary || card.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* --- 右側監控與日誌欄 --- */}
      <aside className={`hidden lg:flex w-80 ${palette.sidebarBg} flex-col justify-between z-20 shrink-0 transition-colors duration-300`}>
        <div className="flex-1 flex flex-col overflow-hidden p-5 space-y-5">
          {/* AI 狀態監控 */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className={`w-3.5 h-3.5 ${palette.accentText}`} />
                <h4 className={`text-xs font-bold ${palette.textPrimary} uppercase tracking-wider`}>AI 狀態監控</h4>
              </div>
              <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${palette.secondaryBtn} font-bold text-xs`}>
                <Zap className="w-3 h-3" />
                <span>{credits} 點</span>
              </div>
            </div>

            <div className={`${palette.cardBg} border ${palette.borderColor} p-4 rounded-2xl shadow-2xs relative overflow-hidden`}>
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${palette.accentGradient}`} />
              <div className="flex items-center gap-2 pl-2">
                <span className={`w-2 h-2 rounded-full ${palette.dotColor} animate-pulse`} />
                <span className={`text-[11px] ${palette.textMuted} font-bold uppercase tracking-widest`}>Active Theme</span>
              </div>
              <div className={`text-sm font-black ${palette.textPrimary} pl-2 mt-1`}>
                {palette.name}
              </div>
              <div className={`text-[11px] ${palette.textSecondary} pl-2 mt-0.5`}>
                {palette.englishName} · {notionStatus}
              </div>
              {notionUrl && (
                <a href={notionUrl} target="_blank" rel="noreferrer" className={`inline-block pl-2 mt-2 text-[11px] font-bold underline ${palette.accentText}`}>
                  開啟已歸檔 Notion 頁面 →
                </a>
              )}
            </div>
          </div>

          {/* 系統與日誌 */}
          <div className={`flex-1 flex flex-col overflow-hidden border ${palette.borderSubtle} rounded-2xl shadow-2xs`}>
            <div className={`flex items-center justify-between px-4 py-2.5 border-b ${palette.borderSubtle} ${palette.cardBg}`}>
              <div className="flex items-center gap-2">
                <Terminal className={`w-3.5 h-3.5 ${palette.accentText}`} />
                <h4 className={`text-xs font-bold ${palette.textPrimary}`}>系統執行日誌</h4>
              </div>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
            </div>

            <div className={`flex-1 ${palette.logBg} p-4 font-mono text-xs overflow-y-auto space-y-2.5 custom-scrollbar`}>
              {logs.map((log, index) => {
                let colorClass = "text-slate-300";
                if (log.type === 'info') colorClass = "text-cyan-400";
                if (log.type === 'success') colorClass = "text-emerald-400";
                if (log.type === 'warning') colorClass = "text-amber-400";
                if (log.type === 'error') colorClass = "text-rose-400";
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

        <div className={`p-4 border-t ${palette.borderSubtle}`}>
          <button
            type="button"
            disabled={!isAuthenticated}
            onClick={() => {
              if (!isAuthenticated) return;
              setActiveTab('creation');
              setViewState('hub');
            }}
            className={`w-full py-2.5 px-4 text-xs font-bold ${palette.cardBg} ${palette.textPrimary} border ${palette.borderColor} rounded-xl transition-all flex items-center justify-center gap-2 shadow-2xs ${
              !isAuthenticated ? 'opacity-45 cursor-not-allowed' : 'hover:opacity-90'
            }`}
          >
            {!isAuthenticated ? <Lock className="w-4 h-4" /> : <LayoutDashboard className="w-4 h-4" />}
            返回創作大廳
          </button>
        </div>
      </aside>

      {/* D-Plan 匯入視窗 */}
      {showDPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className={`max-w-lg w-full ${palette.cardBg} border ${palette.borderColor} rounded-2xl p-6 space-y-4 shadow-2xl`}>
            <div className="flex items-center justify-between">
              <h3 className={`text-sm font-bold ${palette.textPrimary}`}>📥 匯入昨日 D-Plan 數據</h3>
              <button onClick={() => setShowDPlanModal(false)} className={palette.textSecondary}><X className="w-4 h-4" /></button>
            </div>
            <textarea
              value={dplanInput}
              onChange={(e) => setDplanInput(e.target.value)}
              placeholder="貼上昨日盤後 D-Plan 內容..."
              className={`w-full h-36 p-3 border rounded-xl text-xs focus:outline-none ${palette.inputBg}`}
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowDPlanModal(false)} className={`px-4 py-2 rounded-xl text-xs ${palette.textSecondary}`}>取消</button>
              <button onClick={handleImportDPlan} disabled={isImportingDPlan} className={`px-5 py-2 rounded-xl text-xs ${palette.primaryBtn}`}>
                {isImportingDPlan ? '整合中...' : '確認匯入'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 實景照片高清放大檢視視窗 */}
      {previewFigureModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className={`relative max-w-4xl w-full ${palette.cardBg} rounded-2xl shadow-2xl overflow-hidden border ${palette.borderColor} flex flex-col max-h-[90vh]`}>
            <div className={`p-4 ${palette.elevatedBg} border-b ${palette.borderSubtle} flex items-center justify-between`}>
              <h3 className={`font-bold ${palette.textPrimary} text-sm flex items-center gap-2`}>
                <span className={`px-2 py-0.5 rounded ${palette.pillActive} font-mono text-xs`}>{previewFigureModal.id}</span>
                <span>{previewFigureModal.title}</span>
              </h3>
              <div className="flex items-center gap-2">
                <a
                  href={previewFigureModal.dataUrl}
                  download={`${previewFigureModal.id.replace(/\s+/g, '_')}.png`}
                  className={`px-3 py-1.5 rounded-lg ${palette.primaryBtn} text-xs flex items-center gap-1.5`}
                >
                  <Download className="w-3.5 h-3.5" /> 下載原圖
                </a>
                <button onClick={() => setPreviewFigureModal(null)} className={`p-1.5 rounded-lg ${palette.textSecondary}`}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 p-6 overflow-auto flex items-center justify-center bg-slate-950/90">
              <img src={previewFigureModal.dataUrl} alt={previewFigureModal.title} className="max-w-full max-h-[70vh] object-contain rounded-lg" />
            </div>
          </div>
        </div>
      )}

      {/* Hidden container for PDF export */}
      <div id="pdf-export-container" style={{ display: 'none', position: 'absolute', left: '-9999px', top: '-9999px', width: '800px', backgroundColor: '#ffffff', padding: '40px', color: '#0F172A' }}>
        <h1 style={{ fontSize: '26px', color: '#0E7490', fontWeight: 'bold' }}>{theme || 'OmniScript'} 完整企劃報告</h1>
        {STEPS.map((step, idx) => {
          const content = stepContents[idx + 1];
          if (!content || content.trim() === '') return null;
          return (
            <div key={idx} style={{ marginBottom: '28px' }}>
              <h2 style={{ fontSize: '18px', color: '#0E7490', borderBottom: '2px solid #E2E8F0', paddingBottom: '6px', marginBottom: '12px', fontWeight: 'bold' }}>
                Step {idx + 1}: {step.name}
              </h2>
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          );
        })}
      </div>

      <TokenUsageWidget />
    </div>
  );
}
