return (
    <div
      style={{ colorScheme: "light" }}
      className="min-h-screen transition-colors duration-700 font-sans bg-[#F9F7F1] text-[#1E293B]"
    >
      <div className="min-h-screen text-[#1E293B] selection:bg-indigo-500/30 overflow-x-hidden relative scroll-smooth transition-colors duration-700 bg-gradient-to-br from-[#F9F7F1] via-[#EDF2F7] to-[#E2E8F0]">
        {/* 全域背景環境光（柔和提亮版） */}
        <div className="fixed top-[-15%] left-[-10%] w-[60%] h-[60%] bg-[#3B82F6]/[0.10] blur-[120px] md:blur-[180px] rounded-full pointer-events-none z-0" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/[0.12] blur-[120px] md:blur-[160px] rounded-full pointer-events-none z-0" />
        <div className="fixed top-[30%] left-[20%] w-[40%] h-[40%] bg-[#10B981]/[0.10] blur-[100px] md:blur-[150px] rounded-full pointer-events-none z-0" />

        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl transition-colors duration-500 shadow-sm">
          <div className="w-full px-4 md:px-8 h-[80px] relative flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0 relative z-10 hover:opacity-80 transition-opacity"
            >
              <span className="text-base md:text-lg font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#0F4C81] to-[#10B981]">
                Misaki｜作品集
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
              <a href="#showcase" className="hover:text-[#0F4C81] transition-colors">
                四大領域實績
              </a>
              <a href="#case-study" className="hover:text-[#0F4C81] transition-colors">
                前台營運驗證
              </a>
              <a href="#vocus-column" className="hover:text-[#0F4C81] transition-colors">
                方格子專欄
              </a>
              <a href="#architecture" className="hover:text-[#0F4C81] transition-colors">
                技術護城河
              </a>
              <a href="#contact" className="hover:text-[#0F4C81] transition-colors">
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
            {/* 背景雙色光暈 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-full flex justify-center items-center pointer-events-none z-0">
              <div className="absolute w-[22rem] h-[22rem] bg-[#10B981]/25 rounded-full blur-[90px] -translate-x-1/3 -translate-y-1/4" />
              <div className="absolute w-[26rem] h-[26rem] bg-[#3B82F6]/20 rounded-full blur-[110px] translate-x-1/3 translate-y-1/4" />
            </div>

            <div className="relative z-20 px-6 sm:px-14 w-full max-w-5xl mx-auto py-12 flex flex-col items-center justify-center text-center">
              {/* 高對比亮白霧面玻璃卡片 */}
              <div className="absolute inset-0 bg-white/75 backdrop-blur-2xl rounded-[3rem] border border-white shadow-[0_20px_60px_rgba(15,76,129,0.08)] -z-10" />

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F4C81]/10 border border-[#0F4C81]/20 text-[#0F4C81] text-xs sm:text-sm font-bold mb-6">
                <Code className="w-4 h-4 text-[#10B981]" />
                <span>營運流程優化 × AI 自動化架構 × 全端實作作品集</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-black leading-[1.12] text-transparent bg-clip-text bg-gradient-to-r from-[#0F4C81] via-[#10B981] to-[#D97706] pb-2">
                把複雜營運與知識，
                <br className="hidden sm:block" />
                轉化為可複製的自動化系統
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-3xl mt-6 mb-8 leading-relaxed font-medium">
                具備客服團隊管理與跨部門管理經驗，結合資訊管理研究所訓練與全端 AI
                開發能力。獨立建置 <strong className="text-slate-900">OmniScript PRO</strong>{" "}
                跨界內容與知識轉譯系統，兼顧實務防呆、數據查核與低維運成本。
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/workspace"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0A2E5C] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#0A2E5C]/20 hover:bg-[#10B981] transition-colors"
                >
                  <span>體驗線上工作流 (/workspace)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#vocus-column"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-[#0A2E5C] border border-slate-200 font-bold text-sm sm:text-base shadow-sm hover:border-[#10B981] hover:text-[#10B981] transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#10B981]" />
                  <span>閱讀方格子技術專欄</span>
                </a>
              </div>
            </div>
