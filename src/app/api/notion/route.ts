import { Client } from "@notionhq/client";
import { NextResponse } from "next/server";
import { getWorkflowSteps } from "@/utils/promptConfigs";
import { AUDIENCE_THEMES } from "@/utils/themeConfig";
import {
  createAdaptiveNotionPage,
  parseMarkdownToNotionBlocks,
  setCorsHeaders,
} from "@/utils/notionHelper";

export const maxDuration = 60;

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const DATABASE_ID = process.env.NOTION_DATABASE_ID || "";

export async function OPTIONS() {
  return setCorsHeaders(new NextResponse(null, { status: 200 }));
}

export async function POST(req: Request) {
  try {
    const { theme, stepsData, audienceTheme } = await req.json();

    if (!DATABASE_ID) {
      return setCorsHeaders(NextResponse.json({ error: "Notion Database ID is missing" }, { status: 500 }));
    }

    // 取得受眾名稱
    const audienceThemeData = (AUDIENCE_THEMES as any)[audienceTheme];
    const prefix = audienceThemeData ? audienceThemeData.title : "世代銘印";

    const title = `【${prefix}】${theme} - ${new Date().toLocaleDateString()}`;

    // 1. Create the page in the database
    const pageResponse = await createAdaptiveNotionPage({
      notion,
      databaseId: DATABASE_ID,
      title,
    });

    const pageId = pageResponse.id;
    const children: any[] = [];

    // 0. Add AudienceTheme metadata
    children.push({
      object: "block",
      type: "paragraph",
      paragraph: {
        rich_text: [{ type: "text", text: { content: `[AudienceTheme: ${audienceTheme}]` } }],
      },
    });

    // 2. Format each step's content into blocks
    const WORKFLOW_STEPS = getWorkflowSteps(audienceTheme || 'heritage');
    for (const step of WORKFLOW_STEPS) {
      const content = stepsData[step.id];
      if (!content) continue;

      // Add Step Title
      children.push({
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [{ type: "text", text: { content: `Step ${step.id}: ${step.title}` } }],
        },
      });

      // Parse content into Notion blocks using universal Markdown parser
      const parsedBlocks = parseMarkdownToNotionBlocks(content);
      children.push(...parsedBlocks);
    }

    // 3. Append blocks to the created page in batches of 100 (Notion limit)
    const CHUNK_SIZE = 100;
    for (let i = 0; i < children.length; i += CHUNK_SIZE) {
      const chunk = children.slice(i, i + CHUNK_SIZE);
      await notion.blocks.children.append({
        block_id: pageId,
        children: chunk,
      });
    }

    return setCorsHeaders(NextResponse.json({ success: true, id: pageId, url: (pageResponse as any).url }));
  } catch (error: any) {
    console.error("Notion API Error:", error);
    return setCorsHeaders(NextResponse.json({ error: error.message || "Failed to archive to Notion" }, { status: 500 }));
  }
}
