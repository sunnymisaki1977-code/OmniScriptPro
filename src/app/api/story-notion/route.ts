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
    
    const content = body.content || (stepsData ? stepsData[1] : "");

    const targetDatabaseId = process.env.NOTION_story_ID || process.env.NOTION_DATABASE_ID;
    if (!targetDatabaseId) {
      return setCorsHeaders(NextResponse.json({ error: "Missing NOTION_story_ID" }, { status: 500 }));
    }

    if (!title) {
      return setCorsHeaders(NextResponse.json({ error: "Missing title" }, { status: 400 }));
    }

    // Parse category
    const categoryMatch = content?.match(/(?:主題分類)[：:]\s*(.*?)(?=\n|$)/);
    const categoryRaw = categoryMatch ? categoryMatch[1].trim() : "";
    
    let category = categoryRaw || "未分類";
    const catClean = categoryRaw.replace(/^\d+\.\s*/, "").trim();

    if (catClean.includes("神佛/歷史人物")) {
      category = "1. 神佛/歷史人物";
    } else if (catClean.includes("民俗/節氣/宮廟")) {
      category = "2. 民俗/節氣/宮廟";
    }

    // Parse reason
    const reasonMatch = content?.match(/(?:判斷原因)[：:]\s*(.*?)(?=\n|$)/);
    const reason = reasonMatch ? reasonMatch[1].trim() : "";

    // Parse book source
    const bookMatch = content?.match(/(?:故事取材經典著作)[：:]\s*(.*?)(?=\n|$)/);
    const book = bookMatch ? bookMatch[1].trim() : "";

    const extraProperties: Record<string, string> = {};
    if (reason) extraProperties["判斷原因"] = reason;
    if (book) extraProperties["故事取材經典著作"] = book;

    // 自適應寫入 Notion 頁面（自動比對目標資料庫 Schema 與型別，並具備自我修復重試）
    const response = await createAdaptiveNotionPage({
      notion,
      databaseId: targetDatabaseId,
      title: title || "",
      category,
      extraProperties,
    });

    const pageId = response.id;
    let childrenBlocks: any[] = [];

    if (stepsData && audienceTheme) {
      const WORKFLOW_STEPS = getWorkflowSteps(audienceTheme || 'story');
      for (const step of WORKFLOW_STEPS) {
        const stepContent = stepsData[step.id];
        if (stepContent && stepContent.trim() !== "") {
          childrenBlocks.push({
            object: "block",
            type: "heading_1",
            heading_1: {
              rich_text: [{ type: "text", text: { content: step.title.substring(0, 2000) } }]
            }
          });
          childrenBlocks.push(...parseMarkdownToNotionBlocks(stepContent));
        }
      }
    } else {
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
    console.error("Story Notion API Error:", error);
    return setCorsHeaders(NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 }));
  }
}
