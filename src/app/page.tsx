"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  Play,
  Sliders,
  Youtube,
  Code,
  Layers,
  Award,
  Mail,
  Sparkles,
  BookOpen,
  ExternalLink,
  FileText,
  Zap,
} from "lucide-react";
import FlipCard from "@/components/FlipCard";
import { ChannelStats } from "@/components/ui/ChannelStats";

// 🔗 請在此替換為你的方格子沙龍與文章實際網址
const VOCUS_PROFILE_URL = "https://vocus.cc/";

const vocusArticles = [
  {
    category: "AI 工作流實測",
    badgeColor: "bg-[#10B981]/15 text-[#0f766e] border-[#10B981]/30",
    title: "【AI 簡報工作流實測】RFM 客戶分群報告轉譯與中文字生圖三層解耦心法",
    summary:
      "實測將 3 萬筆交易數據報告自動轉譯為 15 分鐘商業簡報與 5 張核心圖表掛載，並公開解決 AI 生圖中文字亂碼的「三層語意解耦＋動態開關」實戰架構。",
    tags: ["#AI工作流", "#RFM模型", "#三層語意解耦"],
    url: VOCUS_PROFILE_URL,
  },
  {
    category: "科技金融深度解析",
    badgeColor: "bg-blue-500/15 text-blue-800 border-blue-500/30",
    title: "【總經深度解析】美國晶片法案補貼到期與 48D 稅收抵免斷崖風險評估",
    summary:
      "結合即時數據定錨與歷史週期對照，拆解 48D 設備裝機（Tool-in）時間窗口對資本支出模型的衝擊，以及台積電與二線設備商的風險分化。",
    tags: ["#科技金融", "#半導體供應鏈", "#政策風險"],
    url: VOCUS_PROFILE_URL,
  },
  {
    category: "系統架構總覽",
    badgeColor: "bg-[#D4AF37]/20 text-amber-800 border-[#D4AF37]/40",
    title: "從 14 年營運痛點出發：打造 OmniScript PRO 企業級 AI 知識轉譯引擎",
    summary:
      "分享如何結合千筆 Notion 結構化知識庫、Hybrid RAG 與 Human-in-the-Loop 防呆機制，將繁瑣 SOP 與報告轉化為可複製的自動化產線。",
    tags: ["#知識管理", "#HybridRAG", "#營運優化"],
    url: VOCUS_PROFILE_URL,
  },
];

// --- LazyYoutube Component ---
interface LazyYoutubeProps {
  playlistId: string;
  previewVideoId?: string;
  title: string;
  isShorts?: boolean;
  colorClass?: string;
  className?: string;
}

const LazyYoutube = ({
  playlistId,
  previewVideoId,
  title,
  isShorts = false,
  colorClass = "from-slate-700 to-slate-900",
  className = "",
}: LazyYoutubeProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const baseAspect = isShorts
    ? "aspect-[9/16] rounded-[2rem] md:rounded-[2.5rem] border-[4px] md:border-[8px] border-[#0A2E5C]"
    : "aspect-video rounded-2xl md:rounded-[2rem]";
  const widthClass = className.includes("w-")
    ? ""
    : isShorts
    ? "max-w-[280px] md:max-w-[320px] w-full mx-auto"
    : "w-full";

  return (
    <div
      className={`relative overflow-hidden bg-[#0A2E5C] group shadow-[0_15px_40px_rgba(10,46,92,0.3)] ${baseAspect} ${widthClass} ${className}`}
    >
      {isShorts && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 md:w-32 h-5 md:h-6 bg-[#0A2E5C] rounded-b-xl md:rounded-b-2xl z-20 pointer-events-none flex justify-center items-end pb-1">
          <div className="w-12 md:w-16 h-1 rounded-full bg-black/50 border border-white/5" />
        </div>
      )}
      {!isLoaded ? (
        <button
          onClick={() => setIsLoaded(true)}
          className="absolute inset-0 w-full h-full"
          aria-label={`Play video ${title}`}
        >
          {previewVideoId ? (
            <img
              src={`https://i.ytimg.com/vi/${previewVideoId}/maxresdefault.jpg`}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"
            />
          ) : (
            <div
              className={`absolute inset-0 w-full h-full bg-gradient-to-br ${colorClass} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
            />
          )}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 flex flex-col items-center justify-center">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-red-600 transition-all duration-300 mb-3 md:mb-4 border border-white/30">
              <Play className="w-6 h-6 md:w-8 md:h-8 text-white ml-1 fill-white" />
            </div>
            <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase opacity-80 group-hover:opacity-100 transition-opacity">
              Click to Play
            </span>
          </div>
        </button>
      ) : (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}&autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      )}
    </div>
  );
};

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const audiences = [
    {
      id: "fintech",
      title: "TechFin 科技金融與總經",
      desc: "結合即時搜尋查核、財經數據與結構化拆解，將宏觀政策、產業鏈變化與量化風控邏輯轉譯為高資訊密度的商業分析與影音腳本。",
      color: "from-blue-600 to-teal-500",
      glowColor: "bg-blue-600",
      bgClass: "bg-blue-100",
      textClass: "text-blue-700",
      features: ["總經與產業拆解", "數據定錨查核", "量化風控思維"],
      playlistId: "PLDDnUDat-MmI",
      previewVideoId: "X2zk7iQPGd8",
      isShorts: false,
      flipData: {
        frontImage: [
          "/FinTech【崩盤警示篇】.png",
          "/FinTech【恐慌警示版】亞股血洗極限視覺.png",
          "/FinTech【資金流向版】AI 引擎過熱解構.png",
        ],
        frontText:
          "宏觀政策、利率環境與供應鏈變數拆解，用客觀數據與跨資產視角梳理關鍵風險與結構機會。",
        frontTags: "#科技金融 #總經分析 #產業拆解",
        backInput: "宏觀政策變數與半導體供應鏈風險評估",
        systemTasks: [
          "✓ 啟動即時搜尋事實定錨",
          "✓ 拆解指標邏輯與跨市場影響",
          "✓ 產出簡報腳本與視覺指令",
        ],
      },
    },
    {
      id: "techsaas",
      title: "Tech 資訊服務與 AI 工作流",
      desc: "展示以 Next.js、TypeScript、Python 與 Notion API 打造的端到端自動化管線，涵蓋多模型編排、容錯備援與商務提案快訊雷達。",
      color: "from-indigo-500 to-purple-600",
      glowColor: "bg-indigo-500",
      bgClass: "bg-indigo-100",
      textClass: "text-indigo-700",
      features: ["全端與 API 整合", "多模型容錯備援", "B2B 提案快訊"],
      playlistId: "PLJiiiXnK3Xf0",
      previewVideoId: "E-cMoaWOHnM",
      isShorts: false,
      flipData: {
        frontImage: ["/Tech_SaaS_p1.jpg", "/Tech_SaaS_p2.jpg", "/Tech_SaaS_p3.jpg"],
        frontText:
          "從千筆 Notion 知識庫到多模態輸出，以實戰架構示範如何降低人工重複作業與維運成本。",
        frontTags: "#AI工作流 #系統架構 #知識管理",
        backInput: "企業知識庫檢索與多模態內容自動化",
        systemTasks: [
          "✓ 檢索千筆結構化知識庫",
          "✓ 執行多階段轉譯與防呆校驗",
          "✓ 輸出簡報、腳本與分鏡資產",
        ],
      },
    },
    {
      id: "edtech",
      title: "TechEd 知識賦能與商業報告",
      desc: "針對論文、SOP 與商業數據分析報告進行結構化萃取，支援原生圖表自動掛載至簡報時間軸，讓複雜知識更快被團隊吸收與落地。",
      color: "from-sky-400 to-blue-500",
      glowColor: "bg-sky-400",
      bgClass: "bg-sky-100",
      textClass: "text-sky-700",
      features: ["原生圖表掛載", "SOP 與報告轉譯", "RFM 商業洞察"],
      playlistId: "PLci_AF_ugqFA",
      previewVideoId: "e5E1lGocIxY",
      isShorts: false,
      flipData: {
        frontImage: [
          "/Edu_Training_p1.jpg",
          "/Edu_Training_p2.jpg",
          "/Edu_Training_p3.jpg",
        ],
        frontText:
          "把長篇報告與數據分析轉化為清晰簡報節點與可執行行動方案，縮短跨部門溝通與學習曲線。",
        frontTags: "#知識賦能 #數據報告 #流程優化",
        backInput: "商業數據分群報告轉譯為 15 分鐘簡報",
        systemTasks: [
          "✓ 萃取核心指標與清洗邏輯",
          "✓ 自動對齊原生圖表至對應段落",
          "✓ 生成策略建議與講稿結構",
        ],
      },
    },
    {
      id: "genimprint",
      title: "世代銘印 (文史與多語系實戰)",
      desc: "以自營頻道「世代銘印」作為真實營運實驗場，驗證長短影音、文史考據與多語系內容的單人高效產製與自然流量成長。",
      color: "from-red-500 to-orange-500",
      glowColor: "bg-red-500",
      bgClass: "bg-red-100",
      textClass: "text-red-700",
      features: ["單人高產能實戰", "文史與節氣敘事", "SEO 流量漏斗"],
      playlistId: "PLS7BJQ4awAeM",
      previewVideoId: "Anq2dnER4TA",
      isShorts: true,
      flipData: {
        frontImage: ["/Kongming_p1.jpg", "/Kongming_p2.jpg", "/Kongming_p3.jpg"],
        frontText:
          "將歷史典故、節氣文化與故事敘事轉化為吸睛短影音與專欄內容，在真實市場中持續驗證迭代。",
        frontTags: "#世代銘印 #內容營運 #多模態創作",
        backInput: "歷史文化故事轉譯為高完播短影音腳本",
        systemTasks: [
          "✓ 考據史料與建立敘事主軸",
          "✓ 拆解視覺畫面、字卡與口白",
          "✓ 優化標題與跨平台擴散結構",
        ],
      },
    },
  ];

  const highlights = [
    { label: "營運與管理資歷", value: "14–15 年", sub: "電商營運・客服團隊・流程優化" },
    { label: "知識庫結構化沉澱", value: "1,000+ 筆", sub: "Notion 雙向閉環與歷史檢索" },
    { label: "2026 玉山 AI Cup", value: "#46 / 社會 #7", sub: "696 隊伍 24 日模擬策略實戰" },
    { label: "跨媒體內容矩陣", value: "影音 × 專欄", sub: "YouTube 頻道 × 方格子技術洞察" },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen transition-colors duration-700 font-sans">
      <div className="min-h-screen text-[#1E293B] selection:bg-indigo-500/30 overflow-x-hidden relative scroll-smooth transition-colors duration-700 bg-gradient-to-br from-[#F9F7F1] via-[#E8EDF2] to-[#E2E6ED]">
        {/* 全域背景環境光 */}
        <div className="fixed top-[-15%] left-[-10%] w-[60%] h-[60%] bg-[#0A2E5C]/[0.08] blur-[120px] md:blur-[180px] rounded-full pointer-events-none z-0" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/[0.08] blur-[120px] md:blur-[160px] rounded-full pointer-events-none z-0" />
        <div className="fixed top-[30%] left-[20%] w-[40%] h-[40%] bg-[#10B981]/[0.06] blur-[100px] md:blur-[150px] rounded-full pointer-events-none z-0" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.25] mix-blend-overlay pointer-events-none z-0" />

        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/40 bg-white/55 backdrop-blur-xl transition-colors duration-500 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 md:px-8 h-[80px] flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <img
                src="/OmniScript%20logo.png"
                alt="OmniScript PRO"
                className="h-10 md:h-11 object-contain drop-shadow-sm hover:scale-105 transition-transform"
              />
              <span className="hidden sm:inline-block text-sm font-bold tracking-wider text-[#0A2E5C]">
                江世銘 (Misaki)｜作品集
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
              <a href="#showcase" className="hover:text-[#0A2E5C] transition-colors">
                四大領域實績
              </a>
              <a href="#case-study" className="hover:text-[#0A2E5C] transition-colors">
                前台營運驗證
              </a>
              <a href="#vocus-column" className="hover:text-[#0A2E5C] transition-colors">
                方格子專欄
              </a>
              <a href="#architecture" className="hover:text-[#0A2E5C] transition-colors">
                技術護城河
              </a>
              <a href="#contact" className="hover:text-[#0A2E5C] transition-colors">
                職涯與合作
              </a>
            </div>

            <Link
              href="/workspace"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0A2E5C] text-white text-sm font-bold shadow-md hover:bg-[#10B981] transition-colors shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>進入工作區</span>
            </Link>
          </div>
        </nav>

        <main className="relative z-10">
          {/* 1. Hero Section */}
          <section className="relative w-full pt-28 pb-16 px-6 flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-full flex justify-center items-center pointer-events-none z-0">
              <div className="absolute w-[22rem] h-[22rem] bg-[#10B981]/35 rounded-full blur-[90px] -translate-x-1/3 -translate-y-1/4" />
              <div className="absolute w-[26rem] h-[26rem] bg-[#0A2E5C]/25 rounded-full blur-[110px] translate-x-1/3 translate-y-1/4" />
            </div>

            <div className="relative z-20 px-6 sm:px-12 w-full max-w-5xl mx-auto py-12 flex flex-col items-center justify-center text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-white/30 to-white/15 backdrop-blur-2xl rounded-[2.5rem] border border-white/70 shadow-[0_20px_80px_rgba(10,46,92,0.08)] -z-10" />

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/75 border border-white text-[#0A2E5C] text-xs sm:text-sm font-bold mb-6 shadow-sm">
                <Code className="w-4 h-4 text-[#10B981]" />
                <span>營運流程優化 × AI 自動化架構 × 全端實作作品集</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-black leading-[1.12] text-transparent bg-clip-text bg-gradient-to-r from-[#0A2E5C] via-[#10B981] to-[#D4AF37] drop-shadow-sm pb-2">
                把複雜營運與知識，<br className="hidden sm:block" />
                轉化為可複製的自動化系統
              </h1>

              <p className="text-base sm:text-lg text-slate-700 max-w-3xl mt-6 mb-8 leading-relaxed font-medium">
                具備 14～15 年電商營運與跨部門管理經驗，結合資訊管理研究所訓練與全端 AI 開發能力。獨立建置 <strong>OmniScript PRO</strong> 跨界內容與知識轉譯系統，兼顧實務防呆、數據查核與低維運成本。
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/workspace"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0A2E5C] text-white font-bold text-sm sm:text-base shadow-lg hover:bg-[#10B981] transition-colors"
                >
                  <span>體驗線上工作流 (/workspace)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#vocus-column"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/80 text-[#0A2E5C] border border-white font-bold text-sm sm:text-base shadow-sm hover:bg-white transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#10B981]" />
                  <span>閱讀方格子技術專欄</span>
                </a>
              </div>
            </div>

            {/* 2. 量化實戰指標列 */}
            <div className="w-full max-w-6xl mx-auto mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-20">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-5 rounded-2xl bg-white/65 backdrop-blur-xl border border-white/80 shadow-sm text-left"
                >
                  <div className="text-xs font-bold text-slate-500 mb-1">{item.label}</div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0A2E5C] mb-1">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-600 font-medium">{item.sub}</div>
                </div>
              ))}
            </div>

            {/* 跑馬燈區塊 */}
            <div className="relative mt-14 w-full flex flex-col justify-center z-10">
              <div className="absolute top-0 left-0 w-16 md:w-40 h-full bg-gradient-to-r from-[#E8EDF2] to-transparent z-20 pointer-events-none" />
              <div className="absolute top-0 right-0 w-16 md:w-40 h-full bg-gradient-to-l from-[#E8EDF2] to-transparent z-20 pointer-events-none" />
              <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-6 px-3">
                {[...audiences, ...audiences].map((a, idx) => (
                  <div
                    key={`marquee-${a.id}-${idx}`}
                    className="w-[300px] sm:w-[280px] shrink-0 transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <FlipCard
                      theme={a.title}
                      frontImage={a.flipData.frontImage}
                      frontText={a.flipData.frontText}
                      frontTags={a.flipData.frontTags}
                      backInput={a.flipData.backInput}
                      systemTasks={a.flipData.systemTasks}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. 四大領域互動展示區 */}
          <section id="showcase" className="py-24 px-6 relative">
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] max-w-4xl max-h-4xl rounded-full blur-[120px] md:blur-[180px] opacity-20 pointer-events-none z-0 transition-colors duration-1000 ${audiences[activeTab].glowColor}`}
            />
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center mb-14">
                <h2 className="text-3xl md:text-4xl font-black mb-4 text-[#1E293B]">
                  四大領域跨界轉譯實績
                </h2>
                <p className="text-base md:text-lg text-slate-700 max-w-4xl mx-auto font-medium">
                  同一套核心管線可依場景切換分析視角與輸出格式，涵蓋科技金融、資訊服務、知識賦能與文化內容實戰。
                </p>
              </div>

              <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 items-center">
                <div className="flex-1 w-full flex flex-col gap-3">
                  {audiences.map((aud, idx) => (
                    <button
                      key={aud.id}
                      onClick={() => setActiveTab(idx)}
                      className={`min-h-[64px] text-left px-6 py-5 rounded-[1.5rem] transition-all duration-300 group ${
                        activeTab === idx
                          ? "bg-white/65 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] relative overflow-hidden transform scale-[1.02]"
                          : "bg-white/25 backdrop-blur-sm border border-transparent hover:bg-white/45"
                      }`}
                    >
                      {activeTab === idx && (
                        <div
                          className={`absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b ${aud.color}`}
                        />
                      )}
                      <div className="flex justify-between items-center">
                        <div>
                          <h3
                            className={`text-xl font-bold mb-1 transition-colors ${
                              activeTab === idx
                                ? "text-[#0A2E5C]"
                                : "text-slate-700 group-hover:text-[#0A2E5C]"
                            }`}
                          >
                            {aud.title}
                          </h3>
                          <p className="text-sm text-slate-600">
                            {aud.features.join(" • ")}
                          </p>
                        </div>
                        {activeTab === idx && (
                          <ArrowRight className={`w-5 h-5 ${aud.textClass}`} />
                        )}
                      </div>
                      {activeTab === idx && (
                        <div className="mt-4 pt-4 border-t border-slate-300/60">
                          <p className="text-sm md:text-base text-slate-700 leading-relaxed font-medium">
                            {aud.desc}
                          </p>
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex-[1.35] w-full flex items-center justify-center relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-tr ${audiences[activeTab].color} opacity-10 rounded-[3rem] -z-10 transition-colors duration-700`}
                  />
                  <div
                    className={`relative group w-full ${
                      audiences[activeTab].isShorts
                        ? "max-w-[280px] md:max-w-[320px]"
                        : "max-w-2xl"
                    } mx-auto transition-all duration-500`}
                  >
                    <div className="relative bg-white/65 backdrop-blur-xl border border-white/80 shadow-lg rounded-[2rem] md:rounded-[2.5rem] p-2 md:p-3 overflow-hidden">
                      <LazyYoutube
                        playlistId={audiences[activeTab].playlistId}
                        previewVideoId={audiences[activeTab].previewVideoId}
                        title={`${audiences[activeTab].title} Demo Video`}
                        isShorts={audiences[activeTab].isShorts}
                        colorClass={audiences[activeTab].color}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. 前台營運實戰案例 */}
          <section id="case-study" className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-white text-[#0A2E5C] text-sm font-bold mb-6 w-max shadow-sm">
                    <Award className="w-4 h-4 text-[#10B981]" />
                    <span className="tracking-wide">前台營運實戰驗證</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#0A2E5C] to-[#10B981]">
                    從文獻查核到多模態產製，<br />
                    在真實頻道中持續迭代
                  </h2>

                  <blockquote className="text-base md:text-lg text-slate-700 mb-8 pl-6 border-l-4 border-[#10B981] italic leading-relaxed font-medium">
                    「工具好不好用，最終要看能不能穩定產出、降低重複工時。透過工作流把檢索、結構化腳本與視覺分鏡串起來，單人也能維持高頻率與考據深度。」
                    <footer className="mt-3 font-bold not-italic">
                      <a
                        href="https://www.youtube.com/@GenImprint"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#10B981] hover:text-[#0A2E5C] transition-colors"
                      >
                        — <Youtube className="w-5 h-5 text-red-500" /> @genimprint 世代銘印
                      </a>
                    </footer>
                  </blockquote>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-white/65 border border-white/80 p-6 rounded-2xl backdrop-blur-xl shadow-sm">
                      <div className="text-slate-600 text-sm font-bold mb-2">
                        頻道起步與成長驗證
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg text-slate-400 line-through">0</span>
                        <span className="text-[#10B981] font-black text-xl sm:text-2xl">
                          ➔ 500+ 訂閱與百支影片累積
                        </span>
                      </div>
                    </div>
                    <div className="bg-white/65 border border-white/80 p-6 rounded-2xl backdrop-blur-xl shadow-sm">
                      <div className="text-slate-600 text-sm font-bold mb-2">
                        知識與視覺治理機制
                      </div>
                      <div className="text-[#0A2E5C] font-black text-lg sm:text-xl">
                        千筆 Notion 庫 × 三層生圖解耦
                      </div>
                    </div>
                  </div>
                  <div className="mt-8">
                    <ChannelStats />
                  </div>
                </div>

                <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
                  <div className="w-full max-w-md relative group">
                    <div className="absolute -inset-4 bg-gradient-to-tr from-[#0A2E5C] to-[#10B981] rounded-[2.5rem] blur-2xl opacity-20" />
                    <div className="relative bg-white/65 backdrop-blur-2xl border border-white/80 shadow-[0_20px_50px_rgba(10,46,92,0.1)] p-3 md:p-4 rounded-[2rem]">
                      <LazyYoutube
                        playlistId="PL0WZUXr5VzkcDbUbMjUIUeom8T4ksmhxK"
                        title="@genimprint 實戰紀錄片"
                        isShorts={true}
                        colorClass="from-slate-200 to-slate-400"
                        className="w-full mx-auto"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4.5 新增：方格子技術與洞察專欄 (Vocus Columns) */}
          <section id="vocus-column" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 border border-white text-[#0A2E5C] text-xs sm:text-sm font-bold mb-4 shadow-sm">
                    <BookOpen className="w-4 h-4 text-[#10B981]" />
                    <span>Vocus 方格子深度長文專欄</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black text-[#1E293B]">
                    系統架構拆解與科技金融洞察手記
                  </h2>
                  <p className="text-base md:text-lg text-slate-700 mt-3 max-w-3xl font-medium">
                    除了前端產品與影音驗證，我也將實作過程中的工作流迭代、Prompt 工程與產業數據報告整理為可閱讀的深度專欄。
                  </p>
                </div>

                <a
                  href={VOCUS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/80 hover:bg-[#0A2E5C] text-[#0A2E5C] hover:text-white border border-white font-bold text-sm shadow-sm transition-colors shrink-0 w-max"
                >
                  <span>前往方格子沙龍總覽</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {vocusArticles.map((article) => (
                  <article
                    key={article.title}
                    className="flex flex-col justify-between p-7 rounded-[2rem] bg-white/65 backdrop-blur-xl border border-white/85 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${article.badgeColor}`}
                        >
                          <FileText className="w-3.5 h-3.5" />
                          {article.category}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-[#0A2E5C] leading-snug mb-3">
                        {article.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed font-medium mb-6">
                        {article.summary}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {article.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100/80 text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#10B981] hover:text-[#0A2E5C] transition-colors"
                      >
                        <span>在方格子閱讀全文</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 5. 核心武器與職涯／合作 CTA */}
          <section id="architecture" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#0A2E5C] via-[#10B981] to-[#D4AF37] tracking-tight">
                建構可落地系統的三大技術護城河
              </h2>
              <p className="text-base md:text-lg text-slate-700 max-w-3xl mx-auto font-medium">
                不只是串接模型 API，更重視資料可追溯、輸出防呆與商業流程可複製性。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="group p-8 rounded-[2rem] bg-white/65 border border-white/80 shadow-sm hover:shadow-xl hover:border-[#10B981]/40 transition-all duration-300 backdrop-blur-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#10B981] to-emerald-600 flex items-center justify-center mb-6">
                  <Database className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-2 text-[#1E293B]">
                  混合式 RAG 與千筆知識庫
                </h3>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#10B981]/10 border border-[#10B981]/20 mb-4">
                  <span className="text-[11px] font-bold text-[#10B981] tracking-wider">
                    Notion 沉澱 × 即時搜尋查核
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                  整合逾千筆 Notion 結構化知識資產與即時搜尋定錨，降低長文本與財經數據轉譯幻覺，讓每次產出都能接續既有脈絡與查核基準。
                </p>
              </div>

              <div className="group p-8 rounded-[2rem] bg-white/65 border border-white/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/50 transition-all duration-300 backdrop-blur-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-amber-500 flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-2 text-[#1E293B]">
                  圖表掛載與三層生圖解耦
                </h3>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-4">
                  <span className="text-[11px] font-bold text-amber-700 tracking-wider">
                    原生圖表對齊 × 視覺／字卡／旁白分層
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                  自動解析報告與文獻中的關鍵圖表並對應簡報時間軸；生圖端將視覺場景、精簡字卡與旁白開關分層控制，並搭配多模型備援提升穩定度。
                </p>
              </div>

              <div className="group p-8 rounded-[2rem] bg-white/65 border border-white/80 shadow-sm hover:shadow-xl hover:border-[#0A2E5C]/40 transition-all duration-300 backdrop-blur-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0A2E5C] to-blue-800 flex items-center justify-center mb-6">
                  <Sliders className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-2 text-[#1E293B]">
                  營運 SOP 化與低成本治理
                </h3>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0A2E5C]/10 border border-[#0A2E5C]/20 mb-4">
                  <span className="text-[11px] font-bold text-[#0A2E5C] tracking-wider">
                    Human-in-the-Loop × 流程標準化
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                  以 14～15 年營運與客服管理經驗設計防呆與人工審核節點，把繁瑣的整理、提案與內容產製轉化為可交接、可擴充的標準流程。
                </p>
              </div>
            </div>

            {/* 作品集收尾 CTA */}
            <div
              id="contact"
              className="mt-20 p-8 sm:p-12 rounded-[2.5rem] bg-[#0A2E5C] text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl"
            >
              <div className="max-w-2xl">
                <div className="text-xs font-bold tracking-widest uppercase text-[#10B981] mb-2">
                  Open for Opportunities & Collaboration
                </div>
                <h3 className="text-2xl sm:text-3xl font-black mb-3">
                  尋找能把「營運痛點」變成「自動化系統」的實戰夥伴？
                </h3>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  目前專注於 <strong>營運優化、MarTech 自動化工作流、知識管理與 AI 應用落地</strong> 相關職位與專案交流。歡迎體驗線上工作區、閱讀方格子深度文章，或直接與我聯繫。
                </p>
              </div>
              <div className="flex flex-wrap gap-4 shrink-0">
                <Link
                  href="/workspace"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#10B981] text-slate-950 font-black text-sm hover:bg-emerald-300 transition-colors"
                >
                  <span>前往工作區</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={VOCUS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/15 text-white border border-white/25 font-bold text-sm hover:bg-white/25 transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>方格子專欄</span>
                </a>
                <a
                  href="mailto:your-email@example.com"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 text-white border border-white/25 font-bold text-sm hover:bg-white/20 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>聯繫江世銘</span>
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
