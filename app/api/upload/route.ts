import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// Upload API is for local development only.
// On Vercel (production), the filesystem is read-only — this route is disabled.
export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Upload not available in production." },
      { status: 403 }
    );
  }
  try {
    const formData = await req.formData();
    const slot = formData.get("slot") as string;
    const file = formData.get("file") as File;

    if (!slot || !file) {
      return NextResponse.json({ error: "Missing slot or file" }, { status: 400 });
    }

    const allowedSlots: Record<string, string> = {
      "hackathon-01": "public/images/journey/hackathon-01.jpg",
      "hackathon-02": "public/images/journey/hackathon-02.jpg",
      "hackathon-03": "public/images/journey/hackathon-03.jpg",
      "hackathon-04": "public/images/journey/hackathon-04.jpg",
      "team-01":      "public/images/journey/team-01.jpg",
      "winning-01":   "public/images/journey/winning-01.jpg",
      "product-01":   "public/images/journey/product-01.jpg",
      "launch-01":    "public/images/journey/launch-01.jpg",
      "hero":         "public/images/hero-template-preview.png",
      "notion":       "public/images/product/hacked-notion-preview.png",
    };

    const relPath = allowedSlots[slot];
    if (!relPath) {
      return NextResponse.json({ error: "Invalid slot" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const absPath = path.join(/*turbopackIgnore: true*/ process.cwd(), relPath);

    // ensure directory exists
    await mkdir(path.dirname(absPath), { recursive: true });
    await writeFile(absPath, buffer);

    return NextResponse.json({ ok: true, path: "/" + relPath.replace("public/", "") });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
