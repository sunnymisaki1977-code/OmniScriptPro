import { NextResponse } from "next/server";

// ============================================================================
// --- 授權金鑰讀取 (從環境變數載入，避免硬編碼) ---
// AUTH_ACCESS_CODES: JSON 字串，例如 {"CULTURE2026":"heritage","FINTECH2026":"fintech"}
// AUTH_MASTER_CODES: 逗號分隔的管理員代碼，例如 ADMIN_CODE_1,ADMIN_CODE_2
// ============================================================================
function loadAccessCodes(): Record<string, string> {
  const raw = process.env.AUTH_ACCESS_CODES;
  if (!raw) return {};

  let cleaned = raw.trim();
  // 容錯：移除在 Vercel UI 貼上時可能誤帶的外層單引號或雙引號
  if (
    (cleaned.startsWith("'") && cleaned.endsWith("'")) ||
    (cleaned.startsWith('"') && cleaned.endsWith('"'))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  // 容錯：若帶有跳脫雙引號 (例如 {\"A\":\"b\"})，先還原
  if (cleaned.includes('\\"')) {
    cleaned = cleaned.replace(/\\"/g, '"');
  }

  try {
    const parsed = JSON.parse(cleaned);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const normalized: Record<string, string> = {};
      for (const [key, value] of Object.entries(parsed)) {
        if (typeof value === 'string') {
          normalized[key.trim().toUpperCase()] = value.trim();
        }
      }
      return normalized;
    }
  } catch {
    // 若非 JSON，嘗試相容 KEY:theme,KEY2:theme2 格式
    const fallback: Record<string, string> = {};
    for (const pair of cleaned.split(',')) {
      const idx = pair.indexOf(':');
      if (idx > 0) {
        const k = pair.slice(0, idx).trim().replace(/^["']|["']$/g, '').toUpperCase();
        const v = pair.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
        if (k && v) fallback[k] = v;
      }
    }
    if (Object.keys(fallback).length > 0) {
      return fallback;
    }
    console.error(`Invalid AUTH_ACCESS_CODES format (length=${raw.length})`);
  }

  return {};
}

function loadMasterCodes(): string[] {
  const raw = process.env.AUTH_MASTER_CODES || '';
  return raw
    .split(',')
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
}

// ============================================================================
// --- CORS 處理函數 ---
// ============================================================================
function setCorsHeaders(res: NextResponse) {
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

export async function OPTIONS() {
  return setCorsHeaders(new NextResponse(null, { status: 200 }));
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const passcode = body.passcode;

    if (!passcode) {
      return setCorsHeaders(NextResponse.json({ error: "請輸入通行碼" }, { status: 400 }));
    }

    const code = passcode.trim().toUpperCase();
    const accessCodes = loadAccessCodes();
    const masterCodes = loadMasterCodes();
    const isMasterCode = masterCodes.includes(code);

    if (Object.keys(accessCodes).length === 0 && masterCodes.length === 0) {
      return setCorsHeaders(
        NextResponse.json({ error: "系統尚未設定授權環境變數 (AUTH_ACCESS_CODES / AUTH_MASTER_CODES)" }, { status: 500 })
      );
    }

    if (accessCodes[code] || isMasterCode) {
      const isMaster = isMasterCode;
      const theme = accessCodes[code] || 'heritage';
      const allThemes = isMasterCode;
      
      const apiEndpoints = {
        'fintech': 'https://omni-script-pro.vercel.app/api/fintech-notion',
        'heritage': 'https://omni-script-pro.vercel.app/api/heritage-notion',
        'story': 'https://omni-script-pro.vercel.app/api/story-notion',
        'competition': 'https://omni-script-pro.vercel.app/api/competition-notion',
        'default': 'https://omni-script-pro.vercel.app/api/heritage-notion'
      };
      
      return setCorsHeaders(NextResponse.json({
        success: true,
        theme: theme,
        isMaster: isMaster,
        allThemes: allThemes,
        apiEndpoints: apiEndpoints
      }));
    } else {
      return setCorsHeaders(NextResponse.json({ error: "通行碼無效或已過期" }, { status: 401 }));
    }
  } catch (error) {
    return setCorsHeaders(NextResponse.json({ error: "伺服器錯誤" }, { status: 500 }));
  }
}
