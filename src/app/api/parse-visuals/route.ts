import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { content, visualStep } = body;

    if (!content) {
      return NextResponse.json({ parsedGroups: [] });
    }

    const lines = content.split(/\r?\n/);
    let groups: { title: string; content: string }[] = [];
    let currentGroup: { title: string; content: string } | null = null;
    let cardCount = 1;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      let titleMatch: string | null = null;
      let shouldIncludeLine = false;

      if (line.match(/###\s*(第[一二三四五六七八九十\d]+組.*)/)) {
        titleMatch = line.match(/###\s*(第[一二三四五六七八九十\d]+組.*)/)![1].trim();
      } else if (line.match(/\d+\.\s*(畫格\s*\d+.*)/)) {
        titleMatch = line.match(/\d+\.\s*(畫格\s*\d+.*)/)![1].trim();
      } else if (line.match(/16:9\s*動態分割構圖/) || (line.match(/AI Prompt/i) && line.includes('16:9'))) {
        titleMatch = '16:9 動態分割構圖';
        shouldIncludeLine = true;
      } else if (line.match(/9:16\s*動態分割構圖/) || (line.match(/AI Prompt/i) && line.includes('9:16'))) {
        titleMatch = '9:16 動態分割構圖';
        shouldIncludeLine = true;
      } else if (line.match(/(?:\d+\.\s*)?###\s*圖卡標籤/)) {
        titleMatch = `圖卡 ${cardCount}`;
        cardCount++;
      } else if (line.match(/^#{2,3}\s+/)) {
        // 遇到其他無關的 ## 或 ### 大段落標題時，結束當前圖卡收集（避免後續社群正文混入最後一張圖的 Prompt）
        if (currentGroup) {
          groups.push(currentGroup);
          currentGroup = null;
        }
        continue;
      }

      if (titleMatch) {
        if (currentGroup) {
          groups.push(currentGroup);
        }
        currentGroup = { title: titleMatch, content: shouldIncludeLine ? line + '\n' : '' };
      } else if (currentGroup) {
        currentGroup.content += line + '\n';
      }
    }

    if (currentGroup) {
      groups.push(currentGroup);
    }

    const parsedGroups = groups.map((g, index) => {
      const groupContent = g.content;

      // 標題底下的整段內容（去除尾端分隔線與多餘空白）全部直接進 prompt
      const promptText = groupContent
        .replace(/(?:\r?\n\s*---\s*)+$/, '')
        .trim() || '無法自動擷取提示詞，請手動確認';

      const mainTitleMatch = groupContent.match(/(?:\*\*)?(?:主標|高點擊文案|高轉化文案|主標題|核心文案)(?:\*\*)?\s*[：:]\s*(.*?)(?=\n|$)/);
      const subTitleMatch = groupContent.match(/(?:\*\*)?(?:副標|副標題|促銷副標(?:（.*?）)?)(?:\*\*)?\s*[：:]\s*(.*?)(?=\n|$)/);
      const poetryMatch = groupContent.match(/(?:\*\*)?詩詞(?:（.*?）)?(?:\*\*)?\s*[：:]\s*([\s\S]*?)(?=\n(?:(?:\*\*)?(?:中文|視覺|主標|副標|核心文案|促銷副標|高點擊文案|高轉化文案|主標題|副標題|AI Prompt)(?:\*\*)?\s*[：:]|###|$)|$)/);

      return {
        id: `group-${visualStep}-${index}`,
        title: g.title,
        prompt: promptText,
        mainTitle: mainTitleMatch ? mainTitleMatch[1].trim() : '',
        subTitle: subTitleMatch ? subTitleMatch[1].trim() : '',
        poetry: poetryMatch ? poetryMatch[1].trim() : ''
      };
    });

    if (parsedGroups.length > 0) {
      return NextResponse.json({ parsedGroups });
    }

    const fullText = content.trim();
    if (fullText.length > 10) {
      return NextResponse.json({
        parsedGroups: [
          {
            id: `group-${visualStep}-fallback`,
            title: '未分類圖卡',
            prompt: fullText,
            mainTitle: '',
            subTitle: '',
            poetry: ''
          }
        ]
      });
    }

    return NextResponse.json({ parsedGroups: [] });
  } catch (error) {
    console.error('Parse visuals API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
