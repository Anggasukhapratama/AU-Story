import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const scope = req.nextUrl.searchParams.get("scope");

  if (scope === "admin") {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const stories = await prisma.story.findMany({
      orderBy: { updatedAt: "desc" },
      include: {
        _count: {
          select: {
            chats: true,
            photos: true,
            notes: true,
            tweets: true,
            igPosts: true,
          },
        },
      },
    });
    return NextResponse.json({ stories });
  }

  const stories = await prisma.story.findMany({
    where: { isPublished: true },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      ownerName: true,
      lockWallpaper: true,
      statusTime: true,
      statusDate: true,
      passcodeEnabled: true,
      updatedAt: true,
    },
  });
  return NextResponse.json({ stories });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const ownerName = String(body.ownerName || "Karakter").trim();
    const rawSlug = String(body.slug || title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    if (!title || !rawSlug) {
      return NextResponse.json({ error: "Judul cerita wajib diisi." }, { status: 400 });
    }

    const exists = await prisma.story.findUnique({ where: { slug: rawSlug } });
    const slug = exists ? `${rawSlug}-${Date.now().toString().slice(-4)}` : rawSlug;

    const story = await prisma.story.create({
      data: {
        title,
        slug,
        ownerName,
        description: String(body.description || ""),
        isPublished: Boolean(body.isPublished ?? false),
        xDisplayName: ownerName,
        xHandle: `@${rawSlug.replace(/-/g, "")}`,
        igUsername: rawSlug.replace(/-/g, "."),
        igDisplayName: ownerName,
      },
    });

    return NextResponse.json({ story }, { status: 201 });
  } catch (err) {
    console.error("Create story error:", err);
    return NextResponse.json({ error: "Gagal membuat cerita." }, { status: 500 });
  }
}
