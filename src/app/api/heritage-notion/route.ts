import { Client } from "@notionhq/client";
import { NextResponse } from "next/server";
import { getWorkflowSteps } from "@/utils/promptConfigs";
import {
  createAdaptiveNotionPage,
  parseMarkdownToNotionBlocks,
  setCorsHeaders,
} from "@/utils/notionHelper";

export const maxDuration = 60;

const notion = new Client({ auth: process.env.NOTION_API_KEY });

export async function OPTIONS() {
  return setCorsHeaders(new NextResponse(null, { status: 200 }));
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, stepsData, audienceTheme } = body;

    // Maintain backwards compatibility if frontend hasn't updated yet or passes single content
    const content = body.content || (stepsData ? stepsData[1] : "");

    const targetDatabaseId = process.env.NOTION_heritage_ID || process.env.NOTION_DATABASE_ID;
    if (!targetDatabaseId) {
      return setCorsHeaders(
        NextResponse.json({ error: "Missing NOTION_heritage_ID / NOTION_DATABASE_ID" }, { status: 500 })
      );
    }

    if (!title) {
      return setCorsHeaders(NextResponse.json({ error: "Missing title" }, { status: 400 }));
    }

    // Parse category (主題分類)
    const categoryMatch = content?.match(/(?:主題分類)[：:]\s*(.*?)(?=\n|$)/);
    const category = categoryMatch ? categoryMatch[1].trim() : "未分類";

    // Parse reason (判斷原因)
    const reasonMatch = content?.match(/(?:判斷原因)[：:]\s*(.*?)(?=\n|$)/);
    const reason = reasonMatch ? reasonMatch[1].trim() : "";

    // Parse birthday (重要聖誕及所屬節氣與重要節慶)
    let birthday = "";
    const birthdayMatch = content?.match(/(?:重要聖誕及所屬節氣與重要節慶)[：:]\s*(.*?)(?=\n|$)/);
    if (birthdayMatch) {
      birthday = birthdayMatch[1].trim();
    } else {
      const altBirthdayMatch = content?.match(/聖誕(?:千秋)?[：:]\s*(.*?)(?=\n|$)/);
      if (altBirthdayMatch) {
        birthday = altBirthdayMatch[1].trim();
      }
    }

    // Parse Intro (導言)
    const introMatch = content?.match(/###\s*一、.*?導言.*?\n([\s\S]*?)(?=###|$)/);
    const intro = introMatch ? introMatch[1].trim() : "";

    // Parse Protection (職能守護與信仰群體)
    const protectionMatch = content?.match(/###\s*(?:六|五|四)、.*?職能守護.*?\n([\s\S]*?)(?=###|$)/);
    const protection = protectionMatch ? protectionMatch[1].trim() : "";

    const extraProperties: Record<string, string> = {};
    if (reason) extraProperties["判斷原因"] = reason;
    if (birthday) extraProperties["重要聖誕及所屬節氣與重要節慶"] = birthday;
    if (intro) extraProperties["導言"] = intro;
    if (protection) extraProperties["職能守護與信仰群體"] = protection;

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
      const WORKFLOW_STEPS = getWorkflowSteps(audienceTheme || "heritage");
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
    console.error("Heritage Notion API Error:", error);
    return setCorsHeaders(
      NextResponse.json({ error: error.message || "Failed to save to Notion" }, { status: 500 })
    );
  }
}
