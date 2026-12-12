import { Client } from "@notionhq/client";
import { NextResponse } from "next/server";

export function setCorsHeaders(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  return res;
}

export function buildRichText(text: string) {
  if (!text) return [];
  const MAX_LENGTH = 2000;
  const richText: Array<{ text: { content: string } }> = [];
  let remaining = text.trim();
  while (remaining.length > 0) {
    richText.push({ text: { content: remaining.substring(0, MAX_LENGTH) } });
    remaining = remaining.substring(MAX_LENGTH);
  }
  return richText;
}

export function parseMarkdownToNotionBlocks(text: string): any[] {
  const MAX_LENGTH = 2000;
  const blocks: any[] = [];
  const lines = text.split("\n");

  let currentParagraph: string[] = [];

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const pText = currentParagraph.join("\n").trim();
      if (pText) {
        let remaining = pText;
        while (remaining.length > 0) {
          blocks.push({
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [{ type: "text", text: { content: remaining.substring(0, MAX_LENGTH) } }],
            },
          });
          remaining = remaining.substring(MAX_LENGTH);
        }
      }
      currentParagraph = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("### ")) {
      flushParagraph();
      blocks.push({
        object: "block",
        type: "heading_3",
        heading_3: { rich_text: [{ type: "text", text: { content: trimmed.substring(4).substring(0, MAX_LENGTH) } }] }
      });
    } else if (trimmed.startsWith("## ")) {
      flushParagraph();
      blocks.push({
        object: "block",
        type: "heading_2",
        heading_2: { rich_text: [{ type: "text", text: { content: trimmed.substring(3).substring(0, MAX_LENGTH) } }] }
      });
    } else if (trimmed.startsWith("# ")) {
      flushParagraph();
      blocks.push({
        object: "block",
        type: "heading_1",
        heading_1: { rich_text: [{ type: "text", text: { content: trimmed.substring(2).substring(0, MAX_LENGTH) } }] }
      });
    } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      flushParagraph();
      blocks.push({
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: { rich_text: [{ type: "text", text: { content: trimmed.substring(2).substring(0, MAX_LENGTH) } }] }
      });
    } else if (trimmed.startsWith("> ")) {
      flushParagraph();
      blocks.push({
        object: "block",
        type: "quote",
        quote: { rich_text: [{ type: "text", text: { content: trimmed.substring(2).substring(0, MAX_LENGTH) } }] }
      });
    } else if (trimmed === "") {
      flushParagraph();
    } else {
      currentParagraph.push(line);
    }
  }

  flushParagraph();

  return blocks;
}

export interface AdaptivePageOptions {
  notion: Client;
  databaseId: string;
  title: string;
  date?: string;
  category?: string;
  extraProperties?: Record<string, string>;
}

/**
 * 智慧建立 Notion 頁面：
 * 1. 自動檢測目標資料庫 Schema，自適應 title 欄位、date 欄位及「主題分類」欄位之實際型別（rich_text / select / multi_select）
 * 2. 避免將非資料庫欄位強行寫入導致 400 報錯
 * 3. 具備 Auto-Healing 自動容錯重試機制（捕獲 is expected to be rich_text / select / multi_select 等並立即修正重試）
 */
export async function createAdaptiveNotionPage({
  notion,
  databaseId,
  title,
  date = new Date().toISOString().split("T")[0],
  category,
  extraProperties = {},
}: AdaptivePageOptions) {
  // 1. 檢索目標資料庫 Schema
  let dbProperties: Record<string, any> | null = null;
  try {
    const db = await notion.databases.retrieve({ database_id: databaseId });
    dbProperties = (db as any).properties || null;
  } catch (err: any) {
    console.warn(`[Notion Adaptive] Could not retrieve database ${databaseId} schema:`, err?.message);
  }

  // 2. Title 欄位動態綁定
  let titleKey = "名稱";
  if (dbProperties) {
    const foundTitle = Object.keys(dbProperties).find(
      (k) => dbProperties![k].type === "title"
    );
    if (foundTitle) titleKey = foundTitle;
  }

  const properties: Record<string, any> = {
    [titleKey]: {
      title: [{ text: { content: title || "" } }],
    },
  };

  // 3. Date 欄位動態綁定
  if (date) {
    let dateKey: string | null = "日期";
    if (dbProperties) {
      if (dbProperties["日期"] && dbProperties["日期"].type === "date") {
        dateKey = "日期";
      } else {
        const foundDate = Object.keys(dbProperties).find(
          (k) => dbProperties![k].type === "date"
        );
        dateKey = foundDate || null;
      }
    }
    if (dateKey) {
      properties[dateKey] = {
        date: { start: date },
      };
    }
  }

  // 4. 動態處理「主題分類」
  if (category) {
    if (dbProperties) {
      const catProp = dbProperties["主題分類"];
      if (catProp) {
        if (catProp.type === "rich_text") {
          properties["主題分類"] = { rich_text: buildRichText(category) };
        } else if (catProp.type === "select") {
          properties["主題分類"] = { select: { name: category } };
        } else if (catProp.type === "multi_select") {
          properties["主題分類"] = { multi_select: [{ name: category }] };
        }
      }
    } else {
      // 若無法檢索 Schema，預設優先使用 rich_text（通用文字型別）
      properties["主題分類"] = { rich_text: buildRichText(category) };
    }
  }

  // 5. 處理額外文字欄位
  for (const [key, val] of Object.entries(extraProperties)) {
    if (!val) continue;
    if (dbProperties) {
      const propDef = dbProperties[key];
      if (!propDef) continue; // 資料庫若無此欄位則略過，避免 400 報錯
      if (propDef.type === "rich_text") {
        properties[key] = { rich_text: buildRichText(val) };
      } else if (propDef.type === "select") {
        properties[key] = { select: { name: val.substring(0, 100) } };
      } else if (propDef.type === "multi_select") {
        properties[key] = { multi_select: [{ name: val.substring(0, 100) }] };
      }
    } else {
      properties[key] = { rich_text: buildRichText(val) };
    }
  }

  // 6. 執行 notion.pages.create 並搭配 Auto-Healing 自我修復重試
  let activeProps = { ...properties };
  let retries = 4;

  while (retries > 0) {
    try {
      const response = await notion.pages.create({
        parent: { database_id: databaseId },
        properties: activeProps,
      });
      return response;
    } catch (err: any) {
      retries--;
      const msg: string = err?.message || "";
      console.warn(`[Notion AutoHealing] pages.create error (retries left: ${retries}): ${msg}`);

      // 狀況 1: 預期為 rich_text，例如 "X is expected to be rich_text."
      const richTextMatch = msg.match(/(.*?) is expected to be rich_text/);
      if (richTextMatch && retries > 0) {
        const propName = richTextMatch[1].trim();
        if (activeProps[propName]) {
          const rawVal =
            activeProps[propName]?.select?.name ||
            activeProps[propName]?.multi_select?.[0]?.name ||
            category ||
            "";
          activeProps[propName] = { rich_text: buildRichText(rawVal) };
          continue;
        }
      }

      // 狀況 2: 預期為 select，例如 "X is expected to be select."
      const selectMatch = msg.match(/(.*?) is expected to be select/);
      if (selectMatch && retries > 0) {
        const propName = selectMatch[1].trim();
        if (activeProps[propName]) {
          const rawVal =
            activeProps[propName]?.rich_text?.[0]?.text?.content ||
            category ||
            "未分類";
          activeProps[propName] = { select: { name: rawVal.substring(0, 100) } };
          continue;
        }
      }

      // 狀況 3: 預期為 multi_select，例如 "X is expected to be multi_select."
      const multiSelectMatch = msg.match(/(.*?) is expected to be multi_select/);
      if (multiSelectMatch && retries > 0) {
        const propName = multiSelectMatch[1].trim();
        if (activeProps[propName]) {
          const rawVal =
            activeProps[propName]?.rich_text?.[0]?.text?.content ||
            activeProps[propName]?.select?.name ||
            category ||
            "未分類";
          activeProps[propName] = { multi_select: [{ name: rawVal.substring(0, 100) }] };
          continue;
        }
      }

      // 狀況 4: 欄位不存在，例如 "X is not a property that exists"
      const notExistMatch = msg.match(/(.*?) is not a property that exists/);
      if (notExistMatch && retries > 0) {
        const propName = notExistMatch[1].trim();
        delete activeProps[propName];
        continue;
      }

      // 無法修復則拋出原始例外
      throw err;
    }
  }

  throw new Error("Failed to create Notion page after auto-healing attempts.");
}
