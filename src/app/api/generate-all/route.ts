import { GoogleGenAI, Type } from "@google/genai";
import { getWorkflowSteps } from "@/utils/promptConfigs";
import { NextResponse } from "next/server";

// 💡 優化 1：長影音腳本生成極易超過 60 秒，若您使用 Vercel Pro，建議拉長至 120-300 秒。
// 若為免費版 (Hobby)，最高只能設為 60 秒，此時模型需選擇生成速度更快的 flash-lite。
export const maxDuration = 120; 

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { theme, customDocText, currentStepId, existingData = {}, audienceTheme, apiKey, returnPromptOnly } = body;

    if (!theme || !currentStepId) {
      return NextResponse.json({ error: "缺少必要參數：theme 或 currentStepId" }, { status: 400 });
    }

    const apiKeyRaw = req.headers.get("x-gemini-api-key") || apiKey || process.env.GEMINI_API_KEY;
    if (!apiKeyRaw) {
      return NextResponse.json({ error: "未設定 Gemini API 金鑰。" }, { status: 500 });
    }
    
    const apiKeys = apiKeyRaw.split(",").map((k: string) => k.trim()).filter((k: string) => k.length > 0);
    let currentKeyIndex = Math.floor(Math.random() * apiKeys.length);
    let ai = new GoogleGenAI({ apiKey: apiKeys[currentKeyIndex] });

    // 💡 優化 2：將速度最快的 flash-lite 放在首位，或確保長文案優先使用 2.5-flash
    const MODELS = ["gemini-2.5-flash",  "gemini-2.5-flash-lite"];
    const WORKFLOW_STEPS = getWorkflowSteps(audienceTheme || 'heritage');
    
    let step: any = WORKFLOW_STEPS.find(s => String(s.id) === String(currentStepId) || s.id === Number(currentStepId));
    if (!step) {
      for (const s of WORKFLOW_STEPS) {
        if ((s as any).subParts) {
          const sub = (s as any).subParts.find((sp: any) => String(sp.id) === String(currentStepId));
          if (sub) {
            step = {
              ...sub,
              type: s.type,
              dependsOn: sub.dependsOn || s.dependsOn
            };
            break;
          }
        }
      }
    }
    if (!step) {
      return NextResponse.json({ error: `找不到步驟編號 ${currentStepId}` }, { status: 400 });
    }

    let verifiedContext = customDocText 
      || existingData.step1 
      || existingData['1'] 
      || existingData.customContext 
      || "";

    // 寬容抽取：若依然為空，嘗試從 existingData 中搜尋長度大於 30 字的長文字作為背景
    if (!verifiedContext && typeof existingData === 'object' && existingData !== null) {
      for (const val of Object.values(existingData)) {
        if (typeof val === 'string' && val.length > 50 && !val.includes('等待從 Vercel')) {
          verifiedContext = val;
          break;
        }
      }
    }

    const invalidPlaceholders = ["等待從 Vercel 伺服器獲取資料", "Loading", "載入中"];
    if (invalidPlaceholders.some(text => verifiedContext.includes(text))) {
      verifiedContext = ""; 
    }

    // 只有在真正缺乏任何背景文字時才阻擋，且若為 2.1 或 2.2 時更寬容
    if (Number(currentStepId) !== 1 && !String(currentStepId).startsWith('0') && !verifiedContext && !existingData.step2Part1) {
      return NextResponse.json(
        { error: "Step 1 基礎資料尚未載入完成 (或格式未正確傳遞)，請確認 Step 1 內容後再執行此步驟。" }, 
        { status: 400 }
      );
    }
    const stepContext = {
      ...existingData,
      theme: theme,
      step1: verifiedContext || "【缺乏 Step 1 背景資料】",
      step1Part1: existingData.step1Part1 || existingData.step1_1 || "",
      step1Part2: existingData.step1Part2 || existingData.step1_2 || "",
      step2Part1: existingData.step2Part1 || "",
      step2: existingData.step2 || existingData['2'] || "【缺乏 Step 2 資料】",
      step3: existingData.step3 || existingData['3'] || "【缺乏 Step 3 資料】",
      step4: existingData.step4 || existingData['4'] || "【缺乏 Step 4 資料】",
      step5: existingData.step5 || existingData['5'] || "【缺乏 Step 5 資料】",
      customContext: existingData.customContext || customDocText || verifiedContext || "",
    };

    // 尊重 promptConfigs.ts 的專屬角色與規格設計，以 step.prompt(stepContext) 為核心
    let finalPrompt = step.prompt(stepContext);
    const isSubStep = String(step.id).includes('.');
    if (!isSubStep && Number(step.id) > 1 && verifiedContext && !finalPrompt.includes(verifiedContext.slice(0, 30))) {
      finalPrompt = `【⚠️ 絕對真實性指令】：以下是前置步驟已查核之「基礎背景文獻」，後續產出請以此為基準：\n---\n${verifiedContext}\n---\n\n${finalPrompt}`;
    }

    if (returnPromptOnly) {
      return NextResponse.json({
        success: true,
        stepId: step.id,
        prompt: finalPrompt,
        // 恢復原搜尋設計：Step 1 或 Step 0 步驟一律啟用 Google Search，掌握最新市場動態
        isSearchEnabled: Number(step.id) === 1 || String(step.id).startsWith("0")
      });
    }

    const MAX_RETRIES = 3;
    let lastError: any = null;
    let disableSearch = false;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      const wantsSearch = (step.id === 1 || (typeof (step.id as any) === 'string' && (step.id as any).startsWith('0_'))) && !verifiedContext;
      const isSearchEnabled = (wantsSearch && attempt < 3 && !disableSearch);
      const isFintech = audienceTheme === 'fintech';
      const isProposal = audienceTheme === 'proposal';
      const isThesis = audienceTheme === 'thesis';
      
      const currentDate = new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false });
      
      const systemPromptText = isFintech
          ? `【絕對時間定錨與強制搜尋指令】：\n系統當前時間：${currentDate}。請務必強制調用 Google 搜尋工具，檢索最新市場情報進行深度分析。`
          : (isProposal
              ? `你是一位兼具世界級科研敏銳度與專業學術轉化能力的「頂尖科學文獻架構師」與「影音視覺導演」。現在參考時間是 ${currentDate}。請客觀、精準、結構化地解讀使用者提供的文獻資料，完整錨定原論文真實圖表與數據，嚴禁憑空幻想無根據的裝飾特效。`
              : (isThesis
                  ? `你是一位頂尖學術轉化專家與內容策展人。現在參考時間是 ${currentDate}。請將學術文獻轉化為深入淺出、具啟發性的企劃底稿。`
                  : `你是一位專業的文史與企劃分析師。現在參考時間是 ${currentDate}。請嚴格以目標主題【${theme}】為唯一核心進行客觀史實文獻查核與內容撰寫，切勿偏離主題！`));

      const isTopicStep = String(step.id).startsWith('0');
      const useThinking = isFintech && !isTopicStep;
      const geminiPayload: any = {
          systemInstruction: {
              parts: [{ text: systemPromptText }]
          },
          contents: [{ parts: [{ text: finalPrompt }] }], // finalPrompt 已經在前面加過 timeInjected 邏輯
          generationConfig: {
              maxOutputTokens: useThinking ? 32768 : (String(step.id).startsWith('2') ? 16384 : 8192),
              ...(useThinking ? { thinkingConfig: { thinkingBudget: 16384 } } : {})
          }
      };

      if (isSearchEnabled) {
          console.log(`[Google Search] 🌐 Step ${step.id} 已強制啟動 Google 搜尋功能！`);
          geminiPayload.tools = [{ "googleSearch": {} }];
      }
      
      const targetModel = useThinking ? (attempt === 1 ? 'gemini-3-flash-thinking' : 'gemini-2.5-flash') : (isSearchEnabled ? 'gemini-2.5-flash' : (String(step.id).startsWith('2') ? 'gemini-2.5-flash' : 'gemini-2.5-flash-lite'));
      const finalApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${apiKeys[currentKeyIndex]}`;

      try {
        console.log(`[後端日誌] 正在使用 ${targetModel} 生成步驟 ${step.id}...`);
        
        const aiResponse = await fetch(finalApiUrl, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKeys[currentKeyIndex]
            },
            body: JSON.stringify(geminiPayload)
        });

        if (!aiResponse.ok) {
            const errData = await aiResponse.json().catch(() => ({}));
            throw new Error(`Google API 錯誤: ${aiResponse.status} - ${errData.error?.message || JSON.stringify(errData)}`);
        }
        
        const data = await aiResponse.json();
        const parts = data.candidates?.[0]?.content?.parts || [];
        let outputText = parts.find((p: any) => p.text && !p.thought)?.text
            || parts[parts.length - 1]?.text
            || parts[0]?.text
            || data.candidates?.[0]?.text
            || "";

        // 💡 優化 5：防呆機制，若模型還是手癢輸出了 JSON (Markdown 程式碼區塊)，則將其剝除
        outputText = outputText.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/i, "").trim();

        // 如果模型自作聰明還是輸出了純 JSON 格式的字串，嘗試解析它提取內容
        if (outputText.startsWith("{") && outputText.endsWith("}")) {
          try {
            const parsedData = JSON.parse(outputText);
            if (parsedData && parsedData[step.id.toString()]) {
              outputText = parsedData[step.id.toString()];
            }
          } catch (e) {
            // 解析失敗代表這只是剛好用大括號包住的普通文本，不予理會
          }
        }

        // 💡 優化 6：由後端 API 直接在回傳時將文字包裝成您前端需要的乾淨 JSON 結構
        return NextResponse.json({ 
          success: true,
          stepId: step.id,
          output: outputText, // 這裡已經是乾淨的 Markdown 換行字串，不會再有滿坑滿谷的 \n
          modelUsed: targetModel
        });

      } catch (err) {
        lastError = err;
        const errorMessage = (err as any).message || String(err);
        console.warn(`[API 警告] 步驟 ${step.id} 使用 ${targetModel} 失敗。進行重試... 錯誤: ${errorMessage}`);
        
        if (errorMessage.includes("403") || errorMessage.includes("400") || errorMessage.includes("Tool")) {
            console.warn(`[API 警告] 偵測到搜尋權限錯誤，下次重試將關閉 Google Search 工具`);
            disableSearch = true;
        }

        if (apiKeys.length > 1) {
          currentKeyIndex = (currentKeyIndex + 1) % apiKeys.length;
          ai = new GoogleGenAI({ apiKey: apiKeys[currentKeyIndex] });
        }
        await new Promise(resolve => setTimeout(resolve, 2000 * attempt));
      }
    }

    throw lastError || new Error("未知生成錯誤");

  } catch (error) {
    const errObj = error as any;
    console.error(`後端步驟生成致命錯誤:`, errObj);
    return NextResponse.json({ error: errObj.message || "單步生成失敗" }, { status: 500 });
  }
}
