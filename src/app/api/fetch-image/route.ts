import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

function withCors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  return res;
}

export async function OPTIONS() {
  return withCors(new NextResponse(null, { status: 200 }));
}

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url) {
      return withCors(NextResponse.json({ error: "Missing url" }, { status: 400 }));
    }

    const response = await fetch(url);
    if (!response.ok) {
      return withCors(NextResponse.json({ error: "Failed to fetch image" }, { status: response.status }));
    }

    const buffer = await response.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    const contentType = response.headers.get('content-type') || 'image/jpeg';

    return withCors(NextResponse.json({ mimeType: contentType, data: base64 }));
  } catch (error: any) {
    console.error("Fetch Image API Error:", error);
    return withCors(NextResponse.json({ error: error.message || "Failed to fetch image" }, { status: 500 }));
  }
}
