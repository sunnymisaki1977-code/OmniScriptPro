 travelpreneur: [
  {
    id: 1,
    title: "核心企劃知識",
    description: "蒐集目的地歷史、文化、景點、美食、交通與旅遊資訊，建立可信基礎資料並萃取實景圖庫檢索清單。",
    type: "text",
    dependsOn: ["theme"],
    tools: ["google_search"],
    prompt: (ctx: any) => {
      const currentDate = new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' });
      const today = new Date().toISOString().split('T')[0];      
      return `【絕對時間定錨與強制搜尋指令】：
今天是 ${currentDate}（標準格式：${today}）。
請務必強制調用 Google 搜尋工具。
你是一位資深旅遊玩家、旅遊規劃師與內容生成專家，請務必優先使用 Google 搜尋查證最新最準確的資訊再回答。絕對禁止 AI 自行腦補！

請針對旅遊主題「${ctx.theme}」撰寫 3000 字的「為什麼這樣走」「讀完就想出發」的旅遊部落格文章：
主題名稱：
玩家推薦（為什麼這樣走）：
最佳季節與天氣條件：

* 第一幕（喚醒站／約600字）：[地點名稱] — 感官關鍵字（味覺/聽覺）：
* 第二幕（高潮站／約800字）：[地點名稱] — 背後的故事/歷史反差：
* 第三幕（沉澱站／約500字）：[地點名稱] — 黃昏/夜晚的光影與情緒收尾：
1～2個私房細節：
零阻力出發方案（具體車次/時間表/雨備）：

【強制景點實景圖片檢索清單輸出】：
請從你上述文章介紹的真實景點與地標中，挑選出最具代表性的 5～8 個核心景點，並在文章最末尾輸出下方嚴格合法的 JSON 格式（不可包含註解或多餘逗號，供系統自動下載實景圖）：
[ATTRACTION_CATALOG_START]
[
  {
    "id": "Spot_1",
    "name": "景點中文正式名稱",
    "english_name": "Official English Name of the Landmark",
    "location": "國家/城市/區域",
    "wikimedia_query": "用於維基共享資源搜尋的精準英文關鍵字",
    "places_query": "用於 Google 地圖搜尋的完整地標名稱與地址",
    "caption": "該景點在文章中的畫面重點與建議圖說"
  }
]
[ATTRACTION_CATALOG_END]
- 注意：
  - "wikimedia_query" 請務必填寫該景點最通用的國際英文正式名稱（例如 "Senso-ji Temple Tokyo" 或 "Jiufen Old Street"），以提高真實照片命中率。
  - 嚴禁編造不存在的圖片網址，僅提供經 Google 搜尋確認真實存在的地標名稱與檢索關鍵字。`;
    }
  },
    

    {
      id: 2,      title: "主軸腳本文案",
      description: "核心企劃知識產出完整 30 分鐘YouTube旅遊攻略 。",
      type: "text",
      dependsOn: ["theme", "step1"],
      prompt: (ctx: any) => `根據以下旅遊背景資料：

${ctx.step1}

化身為台灣超人氣旅遊玩家，撰寫「${ctx.theme}」30 分鐘YouTube旅遊攻略。

【⚠️ 「文字圖像化 (Typography Art)」指令】：
1. **字卡即畫面**：中日文字卡【絕對禁止】死板的並列排版。請運用（Typography Art / Calligram）。
2. **排版底蘊**：由 AI 自由發揮極致的視覺創意。

【格式絕對鎖定指令】：
你現在是一個自動化資料轉換 API。禁止任何開場白、問候語、解釋或結語。
請【完全且嚴格】拷貝下方的 Markdown 模板進行填寫，不可新增任何標籤、不可改變欄位名稱、不可隨意加上粗體符號（  ），不準省略。
**旁白配音 (VO)**：化身為台灣超人氣旅遊玩家，接地氣「旅遊風格」。

【輸出模板】

### 💡
 (時間規劃：00:00 - 30:00，共 30 個節點)
請依序產出 [00:00 - 01:00] 到 [29:00 - 30:00]：
- [00:00 - 01:00]
- 視覺畫面建議：[描述搭配畫面，運用（Typography Art / Calligram）技巧設計【中日雙語】編排變化]
- 畫面字卡: [10 個字以內的【中日雙語】金句，(最後一張圖像『AI 生成內容不一定正確，出發前請務必再次核對官方公告』)]
- 旁白配音 (VO)：[依據核心主題撰寫旅遊風格中文旁白，至少 250 字。] `    },

    {
      id: 3,
      title: "影音 SEO 標題優化",
      description: "產生YouTube SEO內容。",
      type: "text",
      dependsOn: ["theme", "step2"],
      prompt: (ctx: any) => `依據影片腳本：

${ctx.step2}

請提供：

1. 五個高CTR標題
2. 十個熱門Hashtags
3. 約200字影片介紹
4. YouTube Timestamp
5. SEO關鍵字20組`
    },

    {
      id: 4,
      title: "擴散式影音文案",
      description: "生成60秒旅遊Shorts腳本。",
      type: "text",
      dependsOn: ["theme", "step1"],
      prompt: (ctx: any) => `根據背景資料：

${ctx.step1}

請撰寫60秒Shorts腳本。

需求：

• 前3秒Hook
• 景點快速介紹
• 美食亮點
• 必玩特色
• CTA

節奏快速，適合TikTok與YouTube Shorts。`
    },

    {
      id: 5,
      title: "擴散式 SEO 標籤優化",
      description: "生成Shorts SEO。",
      type: "text",
      dependsOn: ["theme", "step4"],
      prompt: (ctx: any) => `根據以下Shorts：

${ctx.step4}

請提供：

- 三個爆款標題
- 五個熱門Hashtags
- 一段Shorts說明。`
    },

    {
      id: 6,
      title: "影音點擊率 (CTR) 圖像",
      description: "生成16:9縮圖Prompt。",
      type: "code",
      language: "markdown",
      dependsOn: ["theme", "step2"],
      prompt: (ctx: any) => `請針對「${ctx.theme}」生成三組YouTube縮圖。

格式：

### 第一組
主標：
副標：
中文Prompt：,大而醒目藝術文字設計`
    },

    {
      id: 7,
      title: "擴散式影音吸睛圖像",
      description: "生成9:16 Shorts封面。",
      type: "code",
      language: "markdown",
      dependsOn: ["theme", "step4"],
      prompt: (ctx: any) => `請生成三組 Shorts封面。

格式：

### 第一組
標題：
中文Prompt：
大而醒目藝術文字設計


`
    },

    {
      id: 8,
      title: "風格化情境視覺",
      description: "生成高質感旅遊宣傳海報。",
      type: "code",
      language: "markdown",
      dependsOn: ["theme", "step1"],
      prompt: (ctx: any) => `請設計三組旅遊品牌海報。

參考背景：${ctx.step1}

請針對主題「${ctx.theme}」，設計三組不同切角的【高質感旅宿與旅遊品牌宣傳海報】：
- 第一組定位：【旅宿空間與窗景美學】（強調建築光影、客房質感與窗外真實景致）
- 第二組定位：【在地風土與地標漫遊】（強調目的地代表性地標、街區氛圍與深度探索）
- 第三組定位：【度假療癒與慢活儀式】（強調溫泉湯屋、露台晨光、在地美饌等沉浸式款待體驗）

【視覺與文案設計規範】：
1. 文案需兼具現代旅遊雜誌（如 Casa BRUTUS、Kinfolk）的簡約美感與訂房吸引力，嚴禁使用古詩或八股口號。
2. 「中文：」與「中国語：」欄位為 AI 繪圖引擎讀取的畫面指令，必須具體描寫建築材質、自然光影（如晨霧、黃金時刻）、構圖視角，並明確要求「畫面頂部或側邊預留 30% 純淨留白區供標題排版、商業建築與旅遊攝影質感、無亂碼文字」。

【格式絕對鎖定指令】：
你現在是一個自動化資料轉換 API。禁止任何開場白、問候語、解釋或結語。
請【完全且嚴格】拷貝下方的 Markdown 模板進行填寫，不可新增任何標籤、不可改變欄位名稱、不可隨意加上粗體符號（  ）。

請直接輸出以下格式，依序產出第一組、第二組、第三組：
【中文輸出模板】：
### 第一組：[請填入海報主題名稱]
主標：[請填入10字以內高質感旅宿品牌主標]
副標：[請填入18字以內行程或住宿亮點副標]
中文：[請填入詳細中文畫面描述，包含真實地標/空間光影、色彩氛圍與30%海報排版留白設計]

### 第二組：[請填入海報主題名稱]
主標：[請填入10字以內高質感旅宿品牌主標]
副標：[請填入18字以內行程或住宿亮點副標]
中文：[請填入詳細中文畫面描述，包含真實地標/空間光影、色彩氛圍與30%海報排版留白設計]

### 第三組：[請填入海報主題名稱]
主標：[請填入10字以內高質感旅宿品牌主標]
副標：[請填入18字以內行程或住宿亮點副標]
中文：[請填入詳細中文畫面描述，包含真實地標/空間光影、色彩氛圍與30%海報排版留白設計]

請直接輸出以下格式，依序產出第1セット、第2セット、第3セット：
【日文輸出模板】：
第1セット：[ポスターのテーマ名を記入]
メインコピー：[12文字以内の洗練された旅と宿のキャッチコピーを記入]
サブコピー：[22文字以内の宿泊・旅の魅力を伝えるサブコピーを記入]
中国語：[中国語で画面の描写を記入（建築・空間の光影、現地の風景、ポスター用余白レイアウトを含む）]

第2セット：[ポスターのテーマ名を記入]
メインコピー：[12文字以内の洗練された旅と宿のキャッチコピーを記入]
サブコピー：[22文字以内の宿泊・旅の魅力を伝えるサブコピーを記入]
中国語：[中国語で画面の描写を記入（建築・空間の光影、現地の風景、ポスター用余白レイアウトを含む）]

第3セット：[ポスターのテーマ名を記入]
メインコピー：[12文字以内の洗練された旅と宿のキャッチコピーを記入]
サブコピー：[22文字以内の宿泊・旅の魅力を伝えるサブコピーを記入]
中国語：[中国語で画面の描写を記入（建築・空間の光影、現地の風景、ポスター用余白レイアウトを含む）]`
    },

    {
      id: 9,
      title: "Suno AI 情緒配樂",
      description: "生成旅遊影片背景音樂。",
      type: "code",
      language: "markdown",
      dependsOn: ["theme", "step1"],
      prompt: (ctx: any) => `請設計三組旅遊影片背景音樂。

第一組：
史詩旅行

第二組：
咖啡廳Vlog

第三組：
Road Trip

格式：

### 第一組
適用場景：
Suno AI Prompt：

Prompt包含：

Music Style
Mood
Instruments
Tempo`
    },

    {
      id: 10,
      title: "全平台社群推播文案",
      description: "生成IG、Facebook、Threads、小紅書旅遊貼文。",
      type: "social",
      language: "markdown",
      dependsOn: ["theme", "step1"],
      prompt: (ctx: any) => `你是一位旅遊雜誌總編輯與旅遊品牌社群行銷專家。

根據：

${ctx.step1}


請嚴格遵循以下二大任務與格式要求：

---
### 任務一：生成動態視覺 Prompt (Midjourney / Imagen)
請從${ctx.step1}萃取五個【亮點資訊】。
  視覺公式（必須包含）  ：
畫面必須融合【動態分割構圖（Dynamic Segmented Layout）】、【漫畫跨頁插圖（Comic Book Splash Page with Insets）】與【蒙太奇資訊圖表（Montage Infographic）】三種視覺語言。

### 任務二：撰寫社群發布正文
使用生動、能引起現代人共鳴的語氣。

---

### 🎨 視覺 Prompt
現在，請嚴格依照以下格式直接輸出：

#### 16:9 動態分割構圖提示詞
**AI Prompt (中文):**
運用【動態分割構圖（Dynamic Segmented Layout）】以及【跨頁插圖（Comic Book Splash Page with Insets）】組合併接成一張【蒙太奇資訊圖表（Montage Infographic）】。

**主標題：** 《[請填入主標題]》

1. **亮點 1：**[名稱]
   視覺描述： [亮點描述]。
2. **亮點 2：**[名稱]
   視覺描述：[亮點描述]。
3. **亮點 3：**[名稱]
   視覺描述：[亮點描述]。
4. **亮點 4：**[名稱]
   視覺描述：[亮點描述]。
5. **亮點 5：**[名稱]
   視覺描述：[亮點描述]。

--ar 16:9 --v 6.0

### 📱 社群發布正文


內容包含：

📍吸睛Hook

✨ 3~5個旅遊亮點

📸 最美拍照景點

🍜 必吃美食

🚆 交通小技巧

💰 預算建議

💬 留言互動

📌 收藏CTA


#${ctx.theme}

以及5~10個熱門旅遊Hashtags。`
    }
