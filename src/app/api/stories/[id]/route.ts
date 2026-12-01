import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

const fullStoryInclude = {
  lockNotifications: { orderBy: { order: "asc" as const } },
  contacts: { orderBy: { name: "asc" as const } },
  chats: {
    orderBy: { order: "asc" as const },
    include: {
      messages: { orderBy: { order: "asc" as const } },
    },
  },
  photos: { orderBy: { order: "asc" as const } },
  notes: { orderBy: { order: "asc" as const } },
  callLogs: { orderBy: { order: "asc" as const } },
  tweets: { orderBy: { order: "asc" as const } },
  igPosts: { orderBy: { order: "asc" as const } },
  voiceMemos: { orderBy: { order: "asc" as const } },
  cctvCameras: { orderBy: { order: "asc" as const } },
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const session = await getAdminSession();

  const story = await prisma.story.findFirst({
    where: {
      OR: [{ id }, { slug: id }],
    },
    include: fullStoryInclude,
  });

  if (!story) {
    return NextResponse.json({ error: "Cerita tidak ditemukan." }, { status: 404 });
  }

  if (!story.isPublished && !session) {
    return NextResponse.json({ error: "Cerita belum dipublikasikan." }, { status: 403 });
  }

  return NextResponse.json({ story });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = await req.json();
    const allowedFields = [
      "slug",
      "title",
      "description",
      "ownerName",
      "isPublished",
      "lockWallpaper",
      "homeWallpaper",
      "statusTime",
      "statusDate",
      "batteryLevel",
      "carrierName",
      "passcodeEnabled",
      "passcodeLength",
      "passcode",
      "passcodeClue",
      "hiddenAlbumPin",
      "xDisplayName",
      "xHandle",
      "xBio",
      "xAvatar",
      "xFollowers",
      "xFollowing",
      "igUsername",
      "igDisplayName",
      "igBio",
      "igAvatar",
      "igFollowers",
      "igFollowing",
    ] as const;

    const data: Record<string, unknown> = {};
    for (const key of allowedFields) {
      if (key in body) {
        data[key] = body[key];
      }
    }

    const updated = await prisma.story.update({
      where: { id },
      data,
      include: fullStoryInclude,
    });

    return NextResponse.json({ story: updated });
  } catch (err) {
    console.error("Update story error:", err);
    return NextResponse.json({ error: "Gagal memperbarui cerita." }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    await prisma.story.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete story error:", err);
    return NextResponse.json({ error: "Gagal menghapus cerita." }, { status: 500 });
  }
}
