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

    const targetDatabaseId = process.env.NOTION_competition_ID || process.env.NOTION_DATABASE_ID;
    if (!targetDatabaseId) {
      return setCorsHeaders(NextResponse.json({ error: "Missing NOTION_competition_ID" }, { status: 500 }));
    }

    if (!title) {
      return setCorsHeaders(NextResponse.json({ error: "Missing title" }, { status: 400 }));
    }

    // 自適應寫入 Notion 頁面（自動比對目標資料庫 Schema 與型別，並具備自我修復重試）
    const response = await createAdaptiveNotionPage({
      notion,
      databaseId: targetDatabaseId,
      title: title || "",
    });

    let childrenBlocks: any[] = [];

    if (stepsData && audienceTheme) {
      const WORKFLOW_STEPS = getWorkflowSteps(audienceTheme || 'competition');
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

    const pageId = response.id;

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
    console.error("Competition Notion API Error:", error);
    return setCorsHeaders(NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 }));
  }
}
