import { NextResponse } from 'next/server';

const ALLOWED_RATIOS = ['16:9', '9:16', '3:4', '4:3', '1:1'] as const;

function stripMidjourneyFlags(text: string): string {
  return text
    .replace(/--ar\s+[\d:]+/gi, '')
    .replace(/--v\s+[\d.]+/gi, '')
    .replace(/--style\s+\S+/gi, '')
    .replace(/--q\s+[\d.]+/gi, '')
    .replace(/--s\s+\d+/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function detectAspectRatio(heading: string, blockContent: string, theme?: string, visualStep?: number): string {
  const arFlagMatch = blockContent.match(/--ar\s*(16:9|9:16|3:4|4:3|1:1)/i);
  if (arFlagMatch) return arFlagMatch[1];

  const inlineMatch = `${heading}\n${blockContent}`.match(/(?:比例|構圖|寬螢幕|螢幕|直式|橫式|方形|3:4|4:3|16:9|9:16|1:1)[^\n]{0,20}?(16:9|9:16|3:4|4:3|1:1)|(16:9|9:16|3:4|4:3|1:1)/i);
  if (inlineMatch) {
    const candidate = inlineMatch[1] || inlineMatch[2];
    if (candidate && (ALLOWED_RATIOS as readonly string[]).includes(candidate)) {
      return candidate;
    }
  }

  if (theme === 'brandVisual') {
    if (visualStep === 6) return '3:4';
    if (visualStep === 8) return '1:1';
    return '16:9';
  }
  if (theme === 'spatialAesthetics') {
    if (visualStep === 6) return '3:4';
    return '16:9';
  }
  if (theme === 'eventVisual') {
    if (visualStep === 3 || visualStep === 5 || visualStep === 7) return '3:4';
    return '16:9';
  }

  return '16:9';
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { content, visualStep, theme } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json({ parsedGroups: [] });
    }

    const lines = content.split(/\r?\n/);
    const sections: { title: string; content: string }[] = [];
    let currentSection: { title: string; content: string } | null = null;

    for (const line of lines) {
      const headingMatch = line.match(/^#{2,4}\s+(.+)/);
      if (headingMatch) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          title: headingMatch[1].replace(/\*\*/g, '').trim(),
          content: ''
        };
      } else if (currentSection) {
        currentSection.content += line + '\n';
      }
    }
    if (currentSection) {
      sections.push(currentSection);
    }

    const parsedGroups: any[] = [];

    sections.forEach((sec, index) => {
      // Skip social copywriting / text-only sections (e.g., "### 📱 官方粉專發布正文")
      if (sec.title.includes('📱') || /發布正文|宣傳正文|社群正文|佈局規劃/.test(sec.title)) {
        const hasPromptInSection = /(?:中文\s*Prompt|AI\s*Prompt|Prompt)\s*(?:\(中文\)|（中文）)?\s*[：:]/i.test(sec.content);
        if (!hasPromptInSection) return;
        if (sec.title.includes('📱')) return;
      }

      // Clean trailing/standalone markdown horizontal rules
      const cleanSectionBody = sec.content.replace(/(?:^|\n)---\s*(?=\n|$)/g, '').trim();

      // Extract prompt block (handles **AI Prompt (中文):** and 中文Prompt：)
      const promptMatch = cleanSectionBody.match(
        /(?:\*\*)?(?:中文\s*Prompt|AI\s*Prompt\s*(?:\(中文\)|（中文）)?|Prompt)\s*(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*([\s\S]*)$/i
      );

      if (!promptMatch || !promptMatch[1] || !promptMatch[1].trim()) {
        return;
      }

      const rawPrompt = promptMatch[1].trim();
      const suggestedRatio = detectAspectRatio(sec.title, cleanSectionBody, theme, Number(visualStep));
      const cleanPrompt = stripMidjourneyFlags(rawPrompt);

      const mainTitleMatch = cleanSectionBody.match(
        /(?:\*\*)?(?:主標文案|窗貼主標文案(?:（.*?）)?|主標|主標題)(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*(.+)/
      );
      const subTitleMatch = cleanSectionBody.match(
        /(?:\*\*)?(?:副標文案|窗貼副標文案(?:（.*?）)?|副標|副標題)(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*(.+)/
      );
      const designNotesMatch = cleanSectionBody.match(
        /(?:\*\*)?(?:構圖與留白說明|陳列結構說明|設計概念|畫面重點|左側文字安全區規劃|右側視覺焦點規劃|視覺焦點規劃|材質與造型說明|造型與文案設計|設計重點|活動主標字設計概念|舞台結構與分區說明|動線與分區說明|資訊層級規劃|互動機制與拍照構圖設計|手冊內容架構|材質工藝說明|視覺排版重點)(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*(.+)/
      );

      parsedGroups.push({
        id: `design-${theme || 'custom'}-${visualStep}-${index}`,
        title: sec.title,
        prompt: cleanPrompt,
        mainTitle: mainTitleMatch ? mainTitleMatch[1].trim() : '',
        subTitle: subTitleMatch ? subTitleMatch[1].trim() : '',
        designNotes: designNotesMatch ? designNotesMatch[1].trim() : '',
        aspectRatio: suggestedRatio,
        poetry: ''
      });
    });

    if (parsedGroups.length > 0) {
      return NextResponse.json({ parsedGroups });
    }

    // Fallback if AI deviated from ### headings
    const fullText = content.trim();
    if (fullText.length > 10) {
      const fallbackRatio = detectAspectRatio('', fullText, theme, Number(visualStep));
      return NextResponse.json({
        parsedGroups: [
          {
            id: `design-${theme || 'custom'}-${visualStep}-fallback`,
            title: '設計視覺主圖（自訂解析）',
            prompt: stripMidjourneyFlags(fullText).substring(0, 800),
            mainTitle: '',
            subTitle: '',
            designNotes: '',
            aspectRatio: fallbackRatio,
            poetry: ''
          }
        ]
      });
    }

    return NextResponse.json({ parsedGroups: [] });
  } catch (error) {
    console.error('Parse visual design API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
