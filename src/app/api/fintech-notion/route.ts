import { Client } from "@notionhq/client";
import { NextResponse } from "next/server";
import { getWorkflowSteps } from "@/utils/promptConfigs";
import {
  createAdaptiveNotionPage,
  parseMarkdownToNotionBlocks,
  setCorsHeaders,
} from "@/utils/notionHelper";

export const maxDuration = 60;

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

export async function OPTIONS() {
  return setCorsHeaders(new NextResponse(null, { status: 200 }));
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, stepsData, audienceTheme } = body;
    
    // Maintain backwards compatibility if frontend hasn't updated yet or passes single content
    const content = body.content || (stepsData ? stepsData[1] : "");

    const targetDatabaseId = process.env.NOTION_fintech_ID || process.env.NOTION_DATABASE_ID;
    if (!targetDatabaseId) {
      return setCorsHeaders(NextResponse.json({ error: "Missing NOTION_fintech_ID" }, { status: 500 }));
    }

    if (!title) {
      return setCorsHeaders(NextResponse.json({ error: "Missing title" }, { status: 400 }));
    }

    // Parse category
    const categoryMatch = content?.match(/(?:主題分類)[：:]\s*(.*?)(?=\n|$)/);
    const categoryRaw = categoryMatch ? categoryMatch[1].trim() : "";
    
    // 智慧對應到 Notion 資料庫中設定好的精確 Select 選項
    let category = categoryRaw || "未分類";
    const catClean = categoryRaw.replace(/^\d+\.\s*/, "").trim();

    if (catClean.includes("盤前觀戰與全球市場極速晨報")) {
      category = "1.盤前觀戰與全球市場極速晨報";
    } else if (catClean.includes("盤後籌碼與強勢族群解析日報")) {
      category = "2.盤後籌碼與強勢族群解析日報";
    } else if (catClean.includes("企業拜訪與法說會深度提問訪綱")) {
      category = "3.企業拜訪與法說會深度提問訪綱";
    } else if (catClean.includes("總經指標與數據發布")) {
      category = "1. 總經指標與數據發布";
    } else if (catClean.includes("重大財經事件與央行政策")) {
      category = "2. 重大財經事件與央行政策";
    } else if (catClean.includes("市場籌碼與交易結構")) {
      category = "3. 市場籌碼與交易結構";
    } else if (catClean.includes("商業模式與產業拆解")) {
      category = "4. 商業模式與產業拆解";
    }

    // Parse reason
    const reasonMatch = content?.match(/(?:判斷原因)[：:]\s*(.*?)(?=\n|$)/);
    const reason = reasonMatch ? reasonMatch[1].trim() : "";

    // Parse executive summary
    const execSummaryRegex = /(?:一、\s*執行摘要\s*\(TL;DR\))([^]*?)(?:### 二、|$)/;
    const summaryMatch = content?.match(execSummaryRegex);
    let summary = "";
    if (summaryMatch) {
      summary = summaryMatch[1].replace(/市場痛點破題：|當前數據\/政策現況：/g, '').trim().substring(0, 1500);
    } else {
      const altMatch = content?.match(/執行摘要(?:.*)\n([^]*?)(?=\n\n|\n#|$)/);
      if (altMatch) summary = altMatch[1].trim();
    }

    const extraProperties: Record<string, string> = {};
    if (reason) extraProperties["判斷原因"] = reason;
    if (summary) extraProperties["執行摘要"] = summary;

    // 自適應寫入 Notion 頁面（自動比對目標資料庫 Schema 與型別，並具備自我修復重試）
    const response = await createAdaptiveNotionPage({
      notion,
      databaseId: targetDatabaseId,
      title: title || "",
      category,
      extraProperties,
    });

    const pageId = response.id;
    const childrenBlocks: any[] = [];
    
    if (stepsData && audienceTheme) {
      // Loop over all steps and append their content
      const WORKFLOW_STEPS = getWorkflowSteps(audienceTheme || 'fintech');
      for (const step of WORKFLOW_STEPS) {
        const stepContent = stepsData[step.id];
        if (!stepContent) continue;
        
        childrenBlocks.push({
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{ type: "text", text: { content: `Step ${step.id}: ${step.title}` } }],
          },
        });
        
        childrenBlocks.push(...parseMarkdownToNotionBlocks(stepContent));
      }
    } else {
      // Fallback for single content string
      childrenBlocks.push(...parseMarkdownToNotionBlocks(content));
    }

    // Append blocks to the created page in batches of 100 (Notion limit)
    const CHUNK_SIZE = 100;
    for (let i = 0; i < childrenBlocks.length; i += CHUNK_SIZE) {
      const chunk = childrenBlocks.slice(i, i + CHUNK_SIZE);
      await notion.blocks.children.append({
        block_id: pageId,
        children: chunk,
      });
    }

    return setCorsHeaders(NextResponse.json({ success: true, id: pageId, url: (response as any).url }));
  } catch (error: any) {
    console.error("Error creating Notion page:", error.body || error);
    return setCorsHeaders(
      NextResponse.json(
        { error: error.message || "Failed to create Notion page", details: error.message },
        { status: 500 }
      )
    );
  }
}
