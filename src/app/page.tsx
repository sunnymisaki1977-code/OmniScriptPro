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
const VOCUS_PROFILE_URL = "https://vocus.cc/salon/GenImprint/room/ai-ppt-lab";

const vocusArticles = [
  {
    category: "AI 工作流實測",
    badgeColor: "bg-[#10B981]/15 text-[#0f766e] border-[#10B981]/30",
    hoverGlow:
      "hover:shadow-[0_20px_40px_rgba(16,185,129,0.12)] hover:border-[#10B981]/40",
    title: "【AI 簡報工作流實測】RFM 客戶分群報告轉譯與中文字生圖三層解耦心法",
    summary:
      "實測將數據報告自動轉譯為商業簡報與核心圖表掛載，並公開解決 AI 生圖中文字亂碼的「三層語意解耦」實戰架構。",
    tags: ["#AI工作流", "#RFM模型", "#三層語意解耦"],
    url: VOCUS_PROFILE_URL,
  },
  {
    category: "產業與總經深度解析",
    badgeColor: "bg-blue-500/15 text-blue-800 border-blue-500/30",
    hoverGlow:
      "hover:shadow-[0_20px_40px_rgba(10,46,92,0.12)] hover:border-[#0A2E5C]/30",
    title: "【趨勢深度解析】全球總經脈動、科技演進與政策週期多維度觀察",
    summary:
      "結合即時數據定錨與歷史週期對照，拆解跨領域產業結構、資本流向與關鍵政策轉折。",
    tags: ["#總經趨勢", "#科技金融", "#產業週期", "#政策觀察"],
    url: VOCUS_PROFILE_URL,
  },
  {
    category: "系統架構總覽",
    badgeColor: "bg-[#D4AF37]/20 text-amber-800 border-[#D4AF37]/40",
    hoverGlow:
      "hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)] hover:border-[#D4AF37]/40",
    title: "從營運痛點出發：打造 OmniScript PRO 企業級 AI 知識轉譯引擎",
    summary:
      "分享如何結合 Notion 結構化知識庫、Hybrid RAG 與 Human-in-the-Loop 防呆機制，將繁瑣 SOP 與報告轉化為可複製的自動化產線。",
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

  // 跨界降維打擊：四大核心受眾模組
  const audiences = [
    {
      id: "fintech",
      title: "TechFin 科技金融",
      desc: "專為券商與金融機構打造。結合 RSS 總經數據抓取與「彭博全息視覺」，將艱澀市場訊號轉譯為高點擊率影音。",
      color: "from-blue-600 to-teal-500",
      glowColor: "bg-blue-600",
      bgClass: "bg-blue-100",
      textClass: "text-blue-700",
      features: ["總經數據", "全息量化視覺", "合規去幻覺"],
      playlistId: "PLDDnUDat-MmI",
      previewVideoId: "X2zk7iQPGd8",
      isShorts: false,
      flipData: {
        frontImage: [
          "/第一組：【逆轉勝戰略風】.png",
          "/第二組：【領袖影響力風】.png",
          "/第三組：【財富獲利解密風】.png",
        ],
        frontText:
          "全球總經深度解析！聯準會最新政策與市場流動性推演，帶你用客觀數據看懂未來投資趨勢...",
        frontTags: "#總體經濟 #財經分析 #聯準會",
        backInput: "聯準會最新利率決策與跨資產影響",
        systemTasks: [
          "✓ 啟動彭博量化矩陣",
          "✓ 官方數據真實性查核",
          "✓ 生成全息圖表 AI 視覺指令",
        ],
      },
    },
    {
      id: "techravel",
      title: "Techravel 旅遊探索",
      desc: "專為旅遊內容創作者、觀光品牌與旅行規劃打造。結合路線整理、文化背景考據與高質感視覺生成，自動產出吸睛的旅遊攻略與沉浸式景點導覽。",
      color: "from-indigo-500 to-purple-600",
      glowColor: "bg-indigo-500",
      bgClass: "bg-indigo-100",
      textClass: "text-indigo-700",
      features: ["景點深度導覽", "行程動線規劃", "旅遊視覺生成"],
      playlistId: "PLCaj4rNP2njM",
      previewVideoId: "CsgR2tQc36U",
      isShorts: false,
      flipData: {
        frontImage: [
          "/2026_大阪旅遊全攻略 P1.jpg",
          "/2026_大阪旅遊全攻略 P3.jpg",
          "/2026_大阪旅遊全攻略 P2.jpg",
        ],
        frontText:
          "從交通動線、私房景點到在地文化故事，一鍵將繁瑣旅遊資料轉譯為讓人立刻想出發的精緻圖文與影音導覽...",
        frontTags: "#Techravel #旅遊攻略 #深度旅行",
        backInput: "熱門旅遊目的地行程規劃與在地文化導覽",
        systemTasks: [
          "✓ 啟動 Techravel 旅遊導覽矩陣",
          "✓ 整合交通動線與景點亮點",
          "✓ 生成沉浸式旅拍視覺指令",
        ],
      },
    },
    {
      id: "edtech",
      title: "TechEd 知識賦能",
      desc: "專為商務及學術打造。將知識系統化拆解為易於吸收的簡報教學模組。",
      color: "from-sky-400 to-blue-500",
      glowColor: "bg-sky-400",
      bgClass: "bg-sky-100",
      textClass: "text-sky-700",
      features: ["知識萃取", "商務簡報", "痛點洞察"],
      playlistId: "PLci_AF_ugqFA",
      previewVideoId: "e5E1lGocIxY",
      isShorts: false,
      flipData: {
        frontImage: [
          "/第一組：破除社群發文迷思篇.png",
          "/第二組：戰略成熟度階梯篇.png",
          "/第三組：數據驅動轉型篇.png",
        ],
        frontText:
          "從單點創意到系統化 SOP！三分鐘帶你掌握內容團隊高產能背後的專案管理與營運心法...",
        frontTags: "#專案管理 #營運SOP #知識轉譯",
        backInput: "數位內容團隊的 SOP 制定與產能優化",
        systemTasks: [
          "✓ 啟動專業信任矩陣",
          "✓ 知識結構與痛點放大",
          "✓ 生成沉浸式教學視覺",
        ],
      },
    },
    {
      id: "genimprint",
      title: "世代銘印 (文史矩陣)",
      desc: "前台實戰驗證！將文史哲學濃縮為具備強烈 SEO 擴散力的 YouTube Shorts 與跨平台影音，成功驅動自然流量。",
      color: "from-red-500 to-orange-500",
      glowColor: "bg-red-500",
      bgClass: "bg-red-100",
      textClass: "text-red-700",
      features: ["實戰驗證", "SEO 流量漏斗", "歷史節氣"],
      playlistId: "PLXwsv8aBr2qw",
      previewVideoId: "O7J4dqfsOns",
      isShorts: false,
      flipData: {
        frontImage: [
          "/第二組：台灣小雪烏金盛宴.png",
          "/第二組：民俗傳奇版.png",
          "/第二組：六月立秋秋老虎發威版.png",
        ],
        frontText:
          "「致敬古人智慧！根本是古代版數據庫！」用現代觀點轉譯古人生活智慧...",
        frontTags: "#節氣 #無形文化 #古人智慧",
        backInput: "關於「二十節氣」現代影響",
        systemTasks: [
          "✓ 啟動極速流量矩陣",
          "✓ 歷史考據與語氣轉換",
          "✓ 寫入短影音黃金 Hook",
        ],
      },
    },
  ];

  const highlights = [
    {
      label: "營運與管理資歷",
      value: "8 年",
      sub: "電商營運・客服團隊・流程優化",
    },
    {
      label: "知識庫結構化沉澱",
      value: "1,000+ 筆",
      sub: "Notion 雙向閉環與歷史檢索",
    },
    {
      label: "2026 玉山 AI Cup",
      value: "#46 / 社會 #7",
      sub: "696 隊伍 24 日模擬策略實戰",
    },
    {
      label: "跨媒體內容矩陣",
      value: "影音 × 專欄",
      sub: "YouTube 頻道 × 方格子技術洞察",
    },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen transition-colors duration-700 font-sans">
      <div className="min-h-screen text-[#1E293B] selection:bg-indigo-500/30 overflow-x-hidden relative scroll-smooth transition-colors duration-700 bg-gradient-to-br from-[#F9F7F1] via-[#E8EDF2] to-[#E2E6ED]">
        {/* 全域背景環境光 */}
        <div className="fixed top-[-15%] left-[-10%] w-[60%] h-[60%] bg-[#0A2E5C]/[0.08] blur-[120px] md:blur-[180px] rounded-full pointer-events-none z-0 transition-all duration-700" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/[0.08] blur-[120px] md:blur-[160px] rounded-full pointer-events-none z-0 transition-all duration-700" />
        <div className="fixed top-[30%] left-[20%] w-[40%] h-[40%] bg-[#10B981]/[0.06] blur-[100px] md:blur-[150px] rounded-full pointer-events-none z-0 transition-all duration-700" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.25] mix-blend-overlay pointer-events-none z-0" />

        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/40 bg-white/40 backdrop-blur-xl transition-colors duration-500 shadow-sm">
          <div className="w-full px-4 md:px-8 h-[80px] relative flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0 relative z-10 hover:opacity-80 transition-opacity"
            >
              <span className="text-[20px] xl:text-[24px] tracking-[0.2em] font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#0A2E5C] to-[#10B981]" style={{ fontFamily: "'Noto Serif TC', serif" }}>
                  多模態知識轉譯<span className="mx-2 text-[#10B981] font-light">｜</span>Misaki Portfolio
                </span>

            </Link>

            <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
              <a
                href="#showcase"
                className="hover:text-[#0A2E5C] transition-colors"
              >
                四大領域實績
              </a>
              <a
                href="#case-study"
                className="hover:text-[#0A2E5C] transition-colors"
              >
                前台營運驗證
              </a>
              <a
                href="#vocus-column"
                className="hover:text-[#0A2E5C] transition-colors"
              >
                方格子專欄
              </a>
              <a
                href="#architecture"
                className="hover:text-[#0A2E5C] transition-colors"
              >
                技術護城河
              </a>
              <a
                href="#contact"
                className="hover:text-[#0A2E5C] transition-colors"
              >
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
            {/* 還原原版高濃度雙色光暈 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-full flex justify-center items-center pointer-events-none z-0">
              <div className="absolute w-[20rem] h-[20rem] bg-[#10B981]/40 rounded-full blur-[80px] -translate-x-1/3 -translate-y-1/4" />
              <div className="absolute w-[24rem] h-[24rem] bg-[#0A2E5C]/30 rounded-full blur-[100px] translate-x-1/3 translate-y-1/4" />
            </div>

            <div className="relative z-20 px-6 sm:px-14 w-full max-w-5xl mx-auto py-12 flex flex-col items-center justify-center text-center">
              {/* 還原原版高通透玻璃擬態底板，讓後方藍綠光暈透出 */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/20 to-transparent backdrop-blur-2xl rounded-[3rem] border border-white/40 shadow-[0_20px_80px_rgba(10,46,92,0.08)] -z-10" />

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-white/80 text-[#0A2E5C] text-xs sm:text-sm font-bold mb-6 shadow-sm backdrop-blur-md">
                <Code className="w-4 h-4 text-[#10B981]" />
                <span>營運流程優化 × AI 自動化架構 × 全端實作作品集</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-black leading-[1.12] text-transparent bg-clip-text bg-gradient-to-r from-[#0A2E5C] via-[#10B981] to-[#D4AF37] drop-shadow-sm pb-2">
                把複雜營運與知識，
                <br className="hidden sm:block" />
                轉化為可複製的自動化系統
              </h1>

              <p className="text-base sm:text-lg text-slate-700 max-w-3xl mt-6 mb-8 leading-relaxed font-medium">
                具備客服團隊管理與跨部門管理經驗，結合資訊管理研究所訓練與全端 AI
                開發能力。獨立建置 <strong>OmniScript PRO</strong>{" "}
                跨界內容與知識轉譯系統，兼顧實務防呆、數據查核與低維運成本。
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
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/60 text-[#0A2E5C] border border-white/80 font-bold text-sm sm:text-base shadow-sm hover:bg-white/90 backdrop-blur-md transition-colors"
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
                  className="p-5 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-left"
                >
                  <div className="text-xs font-bold text-slate-500 mb-1">
                    {item.label}
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0A2E5C] mb-1">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* 跑馬燈區塊（還原原版 #E3ECE9 漸層邊緣與透明度） */}
            <div className="relative mt-14 w-full flex flex-col justify-center z-10 pointer-events-auto opacity-85 hover:opacity-100 transition-opacity duration-700">
              <div className="absolute top-0 left-0 w-16 md:w-48 h-full bg-gradient-to-r from-[#E3ECE9] to-transparent z-20 pointer-events-none" />
              <div className="absolute top-0 right-0 w-16 md:w-48 h-full bg-gradient-to-l from-[#E3ECE9] to-transparent z-20 pointer-events-none" />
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
                <h2 className="text-3xl md:text-4xl font-black mb-4 text-[#1E293B] drop-shadow-sm">
                  四大領域跨界轉譯實績
                </h2>
                <p className="text-base md:text-lg text-slate-700 max-w-4xl mx-auto font-medium">
                  同一套核心管線可依場景切換分析視角與輸出格式，涵蓋科技金融、旅遊、知識賦能與文化內容實戰。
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
                          ? "bg-white/50 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.08)] relative overflow-hidden transform scale-[1.02]"
                          : "bg-transparent backdrop-blur-sm border border-transparent hover:bg-white/30"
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
                                : "text-slate-600 group-hover:text-[#0A2E5C]"
                            }`}
                          >
                            {aud.title}
                          </h3>
                          <p
                            className={`text-sm transition-colors ${
                              activeTab === idx
                                ? "text-slate-600"
                                : "text-slate-500"
                            }`}
                          >
                            {aud.features.join(" • ")}
                          </p>
                        </div>
                        {activeTab === idx && (
                          <ArrowRight
                            className={`w-5 h-5 ${aud.textClass} animate-pulse`}
                          />
                        )}
                      </div>
                      {activeTab === idx && (
                        <div className="mt-4 pt-4 border-t border-slate-300/50">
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
                    <div className="relative bg-white/60 backdrop-blur-xl border border-white/80 shadow-lg rounded-[2rem] md:rounded-[2.5rem] p-2 md:p-3 overflow-hidden transform transition-transform duration-500 group-hover:scale-[1.02]">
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
          <section
            id="case-study"
            className="py-24 px-6 relative overflow-hidden"
          >
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-white/80 text-[#0A2E5C] text-sm font-bold mb-6 w-max shadow-[0_4px_15px_rgba(10,46,92,0.05)] backdrop-blur-md">
                    <Award className="w-4 h-4 text-[#10B981]" />
                    <span className="tracking-wide">前台營運實戰驗證</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#0A2E5C] to-[#10B981]">
                    從文獻查核到多模態產製，
                    <br />
                    在真實頻道中持續迭代
                  </h2>

                  <blockquote className="text-base md:text-lg text-slate-600 mb-8 pl-6 border-l-4 border-[#10B981] italic leading-relaxed font-medium">
                    「工具好不好用，最終要看能不能穩定產出、降低重複工時。透過工作流把檢索、結構化腳本與視覺分鏡串起來，單人也能維持高頻率與考據深度。」
                    <footer className="mt-3 font-bold not-italic">
                      <a
                        href="https://www.youtube.com/@GenImprint"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#10B981] hover:text-[#0ea5e9] transition-colors"
                      >
                        — <Youtube className="w-5 h-5 text-red-500" />{" "}
                        @genimprint 世代銘印
                      </a>
                    </footer>
                  </blockquote>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-white/60 border border-white/80 p-6 rounded-2xl backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                      <div className="text-slate-600 text-sm font-bold mb-2">
                        頻道起步與成長驗證
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg text-slate-500 line-through decoration-slate-400">
                          0
                        </span>
                        <span className="text-[#10B981] font-black text-xl sm:text-2xl">
                          ➔ 500+ 訂閱與百支影片累積
                        </span>
                      </div>
                    </div>
                    <div className="bg-white/60 border border-white/80 p-6 rounded-2xl backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                      <div className="text-slate-600 text-sm font-bold mb-2">
                        知識與視覺治理機制
                      </div>
                      <div className="text-[#0A2E5C] font-black text-lg sm:text-xl">
                        Notion × 三層生圖解耦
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
                    <div className="relative bg-white/60 backdrop-blur-2xl border border-white/80 shadow-[0_20px_50px_rgba(10,46,92,0.1)] p-3 md:p-4 rounded-[2rem]">
                      <LazyYoutube
                        playlistId="PLFI4BuLJuuBg"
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
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 border border-white/80 text-[#0A2E5C] text-xs sm:text-sm font-bold mb-4 shadow-sm backdrop-blur-md">
                    <BookOpen className="w-4 h-4 text-[#10B981]" />
                    <span>Vocus 方格子深度長文專欄</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black text-[#1E293B] drop-shadow-sm">
                    系統架構拆解與科技金融洞察手記
                  </h2>
                  <p className="text-base md:text-lg text-slate-700 mt-3 max-w-3xl font-medium">
                    除了前端產品與影音驗證，我也將實作過程中的工作流迭代、Prompt
                    工程與產業數據報告整理為可閱讀的深度專欄。
                  </p>
                </div>

                <a
                  href={VOCUS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/60 hover:bg-[#0A2E5C] text-[#0A2E5C] hover:text-white border border-white/80 font-bold text-sm shadow-sm backdrop-blur-md transition-colors shrink-0 w-max"
                >
                  <span>前往方格子沙龍總覽</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {vocusArticles.map((article) => (
                  <article
                    key={article.title}
                    className={`flex flex-col justify-between p-7 rounded-[2rem] bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ${article.hoverGlow} hover:-translate-y-2 transition-all duration-500`}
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
                            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/70 border border-white/80 text-slate-600"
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

          {/* 5. 核心武器與職涯／合作 CTA（還原三張卡片各自專屬品牌色光影） */}
          <section
            id="architecture"
            className="py-24 px-6 max-w-7xl mx-auto relative z-10"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#0A2E5C] via-[#10B981] to-[#D4AF37] tracking-tight drop-shadow-sm">
                建構可落地系統的三大技術護城河
              </h2>
              <p className="text-base md:text-lg text-slate-700 max-w-3xl mx-auto font-medium">
                不只是串接模型 API，更重視資料可追溯、輸出防呆與商業流程可複製性。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Weapon 1: 翡翠綠 #10B981 */}
              <div className="group p-8 rounded-[2rem] bg-white/60 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(16,185,129,0.1)] hover:border-[#10B981]/30 transition-all duration-500 hover:-translate-y-2 backdrop-blur-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#10B981] to-emerald-600 flex items-center justify-center mb-6">
                  <Database className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-2 text-[#1E293B]">
                  混合式 RAG 與知識庫
                </h3>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#10B981]/10 border border-[#10B981]/20 mb-4">
                  <span className="text-[11px] font-bold text-[#10B981] tracking-wider">
                    Notion 沉澱 × 即時搜尋查核
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                  整合 Notion
                  結構化知識資產與即時搜尋定錨，降低長文本與財經數據轉譯幻覺，讓每次產出都能接續既有脈絡與查核基準。
                </p>
              </div>

              {/* Weapon 2: 香檳金 #D4AF37 */}
              <div className="group p-8 rounded-[2rem] bg-white/60 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)] hover:border-[#D4AF37]/40 transition-all duration-500 hover:-translate-y-2 backdrop-blur-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-amber-500 flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-2 text-[#1E293B]">
                  圖表掛載與三層生圖解耦
                </h3>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-4">
                  <span className="text-[11px] font-bold text-amber-600 tracking-wider">
                    原生圖表 × 視覺／字卡／講稿
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                  自動解析報告與文獻中的關鍵圖表並對應簡報時間軸；生圖端將視覺場景、精簡字卡與旁白開關分層控制，並搭配多模型備援提升穩定度。
                </p>
              </div>

              {/* Weapon 3: 深海藍 #0A2E5C */}
              <div className="group p-8 rounded-[2rem] bg-white/60 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(10,46,92,0.15)] hover:border-[#0A2E5C]/30 transition-all duration-500 hover:-translate-y-2 backdrop-blur-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0A2E5C] to-blue-800 flex items-center justify-center mb-6">
                  <Sliders className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-2 text-[#1E293B]">
                  營運 SOP 化與低成本治理
                </h3>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0A2E5C]/5 border border-[#0A2E5C]/20 mb-4">
                  <span className="text-[11px] font-bold text-[#0A2E5C] tracking-wider">
                    Human-in-the-Loop × 流程標準化
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                  以營運與客服管理經驗設計防呆與人工審核節點，把繁瑣的整理、提案與內容產製轉化為可交接、可擴充的標準流程。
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
                  目前專注於{" "}
                  <strong>
                    營運優化、MarTech 自動化工作流、知識管理與 AI 應用落地
                  </strong>{" "}
                  相關職位與專案交流。歡迎體驗線上工作區、閱讀方格子深度文章，或直接與我聯繫。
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
                  href="mailto:sunnymisaki0624@gmail.com"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 text-white border border-white/25 font-bold text-sm hover:bg-white/20 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>聯繫我</span>
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
