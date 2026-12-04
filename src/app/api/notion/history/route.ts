import { Client } from "@notionhq/client";
import { NextResponse } from "next/server";
import { THEME_STEPS } from "@/utils/themeConfig";

export const dynamic = 'force-dynamic';

const notion = new Client({ auth: process.env.NOTION_API_KEY });
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const theme = searchParams.get("theme") || "";
    
    let targetDatabaseId = process.env.NOTION_DATABASE_ID || "";
    if (theme === 'fintech') targetDatabaseId = process.env.NOTION_fintech_ID || targetDatabaseId;
    else if (theme === 'heritage') targetDatabaseId = process.env.NOTION_heritage_ID || targetDatabaseId;
    else if (theme === 'story') targetDatabaseId = process.env.NOTION_story_ID || targetDatabaseId;
    else if (theme === 'competition') targetDatabaseId = process.env.NOTION_competition_ID || targetDatabaseId;

    const pageId = searchParams.get("id");

    // 若有傳入 ID，代表要讀取該筆頁面的詳細內容 (還原 stepsData)
    if (pageId) {
      let allBlocks: any[] = [];
      let cursor: string | undefined = undefined;
      
      do {
        const blocksResponse = await notion.blocks.children.list({ 
          block_id: pageId,
          start_cursor: cursor,
          page_size: 100
        });
        allBlocks.push(...blocksResponse.results);
        cursor = blocksResponse.next_cursor || undefined;
      } while (cursor);
      
      const stepsData: Record<number, string> = {};
      const extractedFigures: Array<{ id: string; page: number; title: string; url: string }> = [];
      let currentStepId = 0;
      let firstStepTitle = "";
      let audienceThemeFromNotion = null;
      let lastHeading3 = "";

      for (const block of allBlocks) {
        if (block.type === "heading_3" && block.heading_3?.rich_text) {
          lastHeading3 = block.heading_3.rich_text.map((rt: any) => rt.plain_text).join("").trim();
        }

        if (block.type === "image") {
          const imgUrl = block.image?.file?.url || block.image?.external?.url || "";
          if (imgUrl && lastHeading3) {
            const figMetaMatch = lastHeading3.match(/\[論文圖表\]\s*(.+?)\s*\|\s*P\.(\d+)\s*\|\s*(.*)/);
            if (figMetaMatch) {
              extractedFigures.push({
                id: figMetaMatch[1].trim(),
                page: parseInt(figMetaMatch[2], 10) || 1,
                title: (figMetaMatch[3] || figMetaMatch[1]).trim(),
                url: imgUrl
              });
            } else if (/^(?:Figure|Table|Fig\.?|Algorithm)\s*\d+/i.test(lastHeading3)) {
              extractedFigures.push({
                id: lastHeading3,
                page: 1,
                title: lastHeading3,
                url: imgUrl
              });
            }
          }
          continue;
        }

        if (block.type === "paragraph") {
           const text = block.paragraph.rich_text.map((rt: any) => rt.plain_text).join("");
           const themeMatch = text.match(/\[AudienceTheme:\s*([a-zA-Z0-9_]+)\]/);
           if (themeMatch) {
             audienceThemeFromNotion = themeMatch[1];
           }
        }
        
        let isStepHeading = false;
        if (block.type === "heading_1" || block.type === "heading_2") {
          const headingData = block[block.type];
          if (headingData && headingData.rich_text) {
            const text = headingData.rich_text.map((rt: any) => rt.plain_text).join("");
            
            // 1. Try legacy matching: "Step X: title"
            const match = text.match(/Step (\d+):\s*(.*)/i);
            if (match) {
              currentStepId = parseInt(match[1]);
              if (currentStepId === 1) firstStepTitle = match[2].trim();
              isStepHeading = true;
            } else {
              // 2. Try matching exact step names from THEME_STEPS
              for (const [key, steps] of Object.entries(THEME_STEPS)) {
                 const foundStep = (steps as any[]).find((s) => text.includes(s.name) || s.name.includes(text));
                 if (foundStep) {
                   currentStepId = foundStep.id;
                   if (currentStepId === 1) {
                     firstStepTitle = foundStep.name;
                     audienceThemeFromNotion = key;
                   }
                   isStepHeading = true;
                   break;
                 }
              }
            }
          }
        }
        
        if (!isStepHeading && currentStepId > 0) {
          const typeData = block[block.type];
          if (typeData && typeData.rich_text) {
            const text = typeData.rich_text.map((rt: any) => rt.plain_text).join("");
            
            let prefix = "";
            if (block.type === "bulleted_list_item") prefix = "- ";
            else if (block.type === "numbered_list_item") prefix = "1. ";
            else if (block.type === "heading_1") prefix = "# ";
            else if (block.type === "heading_2") prefix = "## ";
            else if (block.type === "heading_3") prefix = "### ";
            
            const contentToAdd = prefix + text;
            
            if (block.type === "quote") {
              stepsData[currentStepId] = stepsData[currentStepId] ? stepsData[currentStepId] + contentToAdd : contentToAdd;
            } else {
              stepsData[currentStepId] = stepsData[currentStepId] ? stepsData[currentStepId] + "\n\n" + contentToAdd : contentToAdd;
            }
          }
        }
      }
      
      // 反向工程：從 Step 1 的標題推斷 audienceTheme (為了相容舊的 Notion 存檔)
      if (!audienceThemeFromNotion && firstStepTitle) {
          for (const [key, steps] of Object.entries(THEME_STEPS)) {
              if (steps[0] && steps[0].name === firstStepTitle) {
                  audienceThemeFromNotion = key;
                  break;
              }
          }
      }
      
      return NextResponse.json({ id: pageId, stepsData, audienceTheme: audienceThemeFromNotion, extractedFigures });
    }

    if (!targetDatabaseId) {
      return NextResponse.json({ error: "Notion Database ID is missing" }, { status: 500 });
    }

    // 否則，讀取最近 10 筆清單
    const response = await notion.databases.query({
      database_id: targetDatabaseId,
      sorts: [
        {
          timestamp: "created_time",
          direction: "descending",
        },
      ],
      page_size: 10,
    });

    const history = response.results.map((page: any) => {
      // 動態找出 type 為 title 的屬性，不受使用者自訂名稱影響
      const titleProp = Object.values(page.properties).find((prop: any) => prop.type === 'title') as any;
      
      let title = "未命名";
      if (titleProp && titleProp.title && titleProp.title.length > 0) {
        title = titleProp.title[0].plain_text;
      }
      
      return {
        id: page.id,
        title: title,
        createdTime: new Date(page.created_time).toLocaleString('zh-TW', {
          month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
        }),
      };
    });

    return NextResponse.json({ history });
  } catch (error: any) {
    console.error("Notion API Error:", error);
    return NextResponse.json({ error: error.message || "讀取 Notion 失敗" }, { status: 500 });
  }
}
