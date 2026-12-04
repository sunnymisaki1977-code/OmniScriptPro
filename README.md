# OmniScript PRO 🚀
**企業級 AI 知識轉譯與自動化產製工作流 (Enterprise AI Knowledge Translation & Automation Workflow)**

> 本專案旨在解決企業內部龐雜的「非結構化知識（如：ERP 原廠手冊、MES 產線規範、法規規章、業務流程、財經研報與學術文獻）」難以傳遞的痛點。透過結合 **混合式 RAG（檢索增強生成）**、**即時搜尋事實驗證（Search Grounding）** 與 **多階段內容轉譯管線（Multi-Stage Pipeline）**，將生硬文件自動轉譯為產線、客服、決策層與行政端「秒懂」的防呆圖文、SOP、高保真商務簡報與自動化短影音腳本，大幅降低教育訓練成本與決策門檻。

---

## 💡 為什麼開發這個系統？（從 14 年營運痛點出發）
在過去 14 年的電商營運與跨部門管理經驗中，我深刻體認到企業數位轉型的最大阻力往往不是技術，而是**「知識傳遞的摩擦力」**。
傳統 IT 團隊或研究部門產出的系統手冊與數據報告往往缺乏商業直覺，導致第一線人員抗拒、決策週期拉長。**OmniScript PRO** 正是為此而生——它結合了「高階營運管理者的商業邏輯」與「現代化多模態 AI 轉譯技術」，扮演連接業務需求與技術底層的關鍵橋樑。

---

## 🛠 核心技術棧 (Tech Stack)
本專案採用現代化 Web 架構與多模型 AI API 進行端到端 (End-to-End) 開發：
*   **Frontend:** React, Next.js, TypeScript, Tailwind CSS
*   **Backend & Data Processing:** Python (用於進階資料清洗、PDF 空間解析、影音腳本後期處理與自動化腳本), Node.js
*   **Integration:** Notion API (千筆結構化知識庫雙向閉環), Google Search Grounding, RSS Feeds, RESTful APIs
*   **AI Models & Engines:** Claude (Anthropic), Gemini (Google Text & Image Generation), 多引擎自動備援路由 (Fallback Routing)
*   **Architecture:** 混合式 RAG (Hybrid RAG) ＋ 多階段內容轉譯管線 (Step 0 檢索選題 ➔ Step 1 事實驗證與圖表索引 ➔ Step 2 多模態轉譯輸出)
*   **Deployment:** Vercel

---

## 🤖 AI 協作開發實踐 (Vibe Coding)
本系統的開發過程高度重視 **AI 在實際軟體工程中的價值**。全端架構由我本人透過 **Cursor** 與 **Google Antigravity**，結合 **Claude** 與 **Gemini** 進行高強度的 AI 協作編程 (Vibe Coding) 打造。

在開發過程中，我的核心價值在於「架構決策」與「品質驗證」：
1.  **領域驅動設計 (DDD) 與 Prompt 封裝：** 由我制定商業邏輯與 API 規格，並透過精準的 System Prompt 指導 AI 快速產出高內聚、低耦合的前端組件與後端腳本。
2.  **嚴格的幻覺控管 (Hallucination Control)：** 針對 RAG 系統與即時數據分析，我透過寫入絕對時間定錨、強制事實查核清單與邊界限制，確保 AI 轉譯的企業知識與數據 100% 符合原始法規、SOP 與市場事實。
3.  **商業邏輯審查與現場防呆：** 絕不盲目複製貼上。我運用 14 年的營運底氣，親自審查 AI 產出的狀態管理與權限控管 (RBAC) 邏輯，確保防呆機制真正符合現場工作流。

---

## ✨ 核心功能模組 (Key Features)
1.  **混合式動態知識庫閉環 (Hybrid RAG & Notion Knowledge Sink):**
    *   系統已累積超過 **1,000 筆**結構化企劃與腳本沉澱於 Notion 知識庫。
    *   支援在啟動新任務前（Step 0）動態檢索歷史脈絡與既有設定，避免重複造輪子並確保跨系列內容的長期記憶連貫。
2.  **多模態長文解析與原生圖表精準掛載 (Native Figure Mounting):**
    *   突破傳統 AI 僅能純文字重繪圖表容易失真的限制，自動解析原始 PDF 文獻與商業報告中的關鍵圖表空間位置，精準對齊並掛載至簡報與分鏡時間軸中。
3.  **高保真視覺生圖與三層語意解耦引擎 (Semantic Decoupling Image Engine):**
    *   **三層語意隔離**：將「視覺場景美術」、「精簡字卡主標」與「長篇口語旁白」分層解耦，並於前端提供**動態語境設定（Human-in-the-Loop）**，大幅提升繁體中文與多語系標題在 AI 生圖中的字體精準度與筆畫穩定性。
    *   **多模型容錯備援**：內建多世代圖像模型優先序輪替與備援生成機制，確保高併發產圖時的服務高可用性（High Availability）。
4.  **即時搜尋事實驗證與雙軌選題引擎 (Search-Grounded & Dual-Track Pipeline):**
    *   整合 Google Search 即時檢索與動態數據定錨，支援「主流熱點」與「反常識黑馬」雙軌分析視角，涵蓋台美科技產業鏈、總經指標、商業模式拆解與量化風控決策。
5.  **多模態影音與社群自動化轉譯 (Multimodal Content Transduction):**
    *   一鍵將核心底稿轉化為 15～25 分鐘深度簡報腳本、影音分鏡、SEO 標題矩陣與社群懶人包，並整合 Python 腳本對接 CapCut (剪映) 實現影音產製自動化。
6.  **多主題可插拔架構 (Multi-Theme Extensible Framework):**
    *   核心管線高度解耦，支援企業內控 SOP、教育培訓 (EdTech)、科技金融研究與文化 IP 敘事等多場景模組熱插拔擴充。

---

## 🚀 未來展望 (Roadmap)
接下來的迭代計畫將對齊中大型企業的內部資安與系統治理規範：
*   [ ] 整合 LDAP / AD 企業身分驗證，落實部門與角色的存取權限控管 (RBAC)。
*   [ ] 深化千筆 Notion 知識庫的輕量向量檢索（Vector Indexing），實現跨領域概念自動關聯。
*   [ ] 對接企業核心系統 (ERP / MES / EasyFlow BPM) API 接口，實現跨系統知識即時同步與自動化回饋。
*   [ ] 建立自動化 CI/CD 測試與部署流程。
*   [ ] 開發專屬的內部 Agent 執行框架 (Harness)，進一步降低 AI 呼叫延遲與成本。

---

*Created by [Shi-Ming, Jiang (江世銘)]*  
*A Full-Stack Developer & AI Solutions Architect bridging the gap between Operations and Technology.*