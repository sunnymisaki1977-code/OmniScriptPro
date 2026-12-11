import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { getWorkflowSteps } from "@/utils/promptConfigs";
import { trackGeminiUsage } from "@/utils/tokenTracker";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const maxDuration = 60;

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}

export async function POST(req: Request) {
  try {
    const { stepId, context, audienceTheme } = await req.json();

    const WORKFLOW_STEPS = getWorkflowSteps(audienceTheme || 'heritage');
    const step = WORKFLOW_STEPS.find((s) => s.id === stepId);
    if (!step) {
      return NextResponse.json({ error: "Invalid step ID" }, { status: 400 });
    }

    const MODELS = [
      "gemini-2.5-flash",
      "gemini-2.5-flash-lite",
      "gemini-2.5-pro"
    ];

    // 取得原始 prompt
    let prompt = step.prompt(context);

    // 加入當前台灣時間，讓財經/時事主題可以正確判斷當下時空
    const nowTw = new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: false });
    prompt += `\n\n【系統即時資訊】：當前台灣時間為 ${nowTw}。請以此時間點作為基準，確保所有數據、時事或情境描述皆符合當下最新時空。`;

    // ✅ 修正 1：移除全域強制 JSON 的指令。
    // 改為提醒模型直接輸出結果，不要有廢話，以符合各步驟的格式要求（純文字或 Markdown）。
    prompt += `\n\n【系統最終指令】：請直接輸出生成的內容，嚴禁任何開場白、問候語或自我介紹。`;

    const MAX_RETRIES = 5;
    let disableSearch = false;
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      const modelName = MODELS[attempt - 1] || MODELS[0];
      
      // 🛠️ 1. 初始化模型參數物件
      const modelParams: any = { model: modelName };

      // 🛠️ 2. 動態判斷是否為步驟 1 (資料搜集員) 
      const isStep1 = stepId === "step1" || stepId === 1 || String(stepId).toLowerCase().includes("step1");
      
      if (isStep1 && !disableSearch) {
        modelParams.tools = [{ googleSearch: {} }];
        // Step 1 使用 Pro 模型確保查核品質
        modelParams.model = "gemini-2.5-pro"; 
      }
      
      const model = genAI.getGenerativeModel(modelParams);

      try {
        const startMs = Date.now();
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();

        // ✅ 修正 2：不需要清理 JSON 標籤了，但可以保留 trim() 確保字串乾淨
        text = text.trim();

        // 📊 記錄真實 usageMetadata
        trackGeminiUsage({
          model: modelParams.model,
          endpoint: "generate",
          usage: response.usageMetadata,
          durationMs: Date.now() - startMs,
          tags: [String(stepId), audienceTheme || "heritage"].filter(Boolean),
        });

        // Next.js 會負責把這個字串包裝成標準的 JSON 回傳給前端
        return NextResponse.json({ text, modelUsed: modelParams.model });
      } catch (err: any) {
        const errorMsg = err.message || "";
        const isSearchError = isStep1 && !disableSearch && (errorMsg.includes("403") || errorMsg.includes("400") || errorMsg.includes("Tool"));
        const shouldRetry = errorMsg.includes("503") || errorMsg.includes("429") || errorMsg.includes("quota") || errorMsg.includes("not found") || isSearchError;
        
        console.warn(`[Generate API] 嘗試 ${attempt} (${modelName}) 失敗: ${errorMsg}`);
        
        if (isSearchError) {
          console.warn("[Generate API] 偵測到搜尋權限錯誤，下次重試將關閉 Google Search 工具");
          disableSearch = true;
        }

        if (shouldRetry && attempt < MAX_RETRIES) {
          console.warn(`[Gemini API] Error (${errorMsg}) on single generate with model ${modelName}. Retrying attempt ${attempt + 1}...`);
          const delay = Math.pow(2, attempt) * 1500;
          await new Promise(res => setTimeout(res, delay));
          continue;
        }
        throw err;
      }
    }
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    const errorMsg = error.message || "";
    if (errorMsg.includes("429") || errorMsg.includes("quota")) {
      return NextResponse.json({ error: "Google API 免費額度已達上限 (429 Too Many Requests)。請等待約 1 分鐘後再重新嘗試！" }, { status: 429 });
    }
    return NextResponse.json({ error: errorMsg || "AI Generation failed" }, { status: 500 });
  }
}