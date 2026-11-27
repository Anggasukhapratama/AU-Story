import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getAdminSession } from "@/lib/auth";

const MAX_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB limit for Vercel serverless compatibility

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "File tidak ditemukan." }, { status: 400 });
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 4 MB." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // On Vercel (read-only filesystem), return a base64 Data URL stored cleanly in DB
    if (process.env.VERCEL) {
      const mime = file.type || "application/octet-stream";
      const dataUrl = `data:${mime};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl });
    }

    // Locally, try saving to public/uploads; fallback to Data URL if filesystem is read-only
    try {
      const ext = path.extname(file.name) || ".png";
      const safeBase =
        path
          .basename(file.name, ext)
          .replace(/[^a-zA-Z0-9_-]/g, "")
          .slice(0, 32) || "file";
      const filename = `${Date.now()}-${safeBase}${ext}`;

      const uploadDir = path.join(process.cwd(), "public", "uploads");
      await mkdir(uploadDir, { recursive: true });
      await writeFile(path.join(uploadDir, filename), buffer);

      return NextResponse.json({ url: `/uploads/${filename}` });
    } catch {
      const mime = file.type || "application/octet-stream";
      const dataUrl = `data:${mime};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl });
    }
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Gagal mengunggah file." }, { status: 500 });
  }
}
