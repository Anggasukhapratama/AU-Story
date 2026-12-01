import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: storyId } = await context.params;
  try {
    const { resource, data } = await req.json();

    switch (resource) {
      case "lockNotifications": {
        const item = await prisma.lockNotification.create({
          data: {
            storyId,
            appName: String(data.appName || "Messages"),
            title: String(data.title || ""),
            body: String(data.body || ""),
            timeLabel: String(data.timeLabel || "now"),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "contacts": {
        const item = await prisma.contact.create({
          data: {
            storyId,
            name: String(data.name || ""),
            phone: String(data.phone || ""),
            avatar: String(data.avatar || ""),
            relationship: String(data.relationship || ""),
            bio: String(data.bio || ""),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "chats": {
        const item = await prisma.chatThread.create({
          data: {
            storyId,
            name: String(data.name || ""),
            avatar: String(data.avatar || ""),
            isGroup: Boolean(data.isGroup ?? false),
            unreadCount: Number(data.unreadCount ?? 0),
            lastTimeLabel: String(data.lastTimeLabel || "21:00"),
            order: Number(data.order ?? 0),
          },
          include: { messages: true },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "chatMessages": {
        const item = await prisma.chatMessage.create({
          data: {
            threadId: String(data.threadId),
            senderName: String(data.senderName || ""),
            isFromOwner: Boolean(data.isFromOwner ?? false),
            text: String(data.text || ""),
            imageUrl: String(data.imageUrl || ""),
            timeLabel: String(data.timeLabel || "21:00"),
            dateDivider: String(data.dateDivider || ""),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "photos": {
        const item = await prisma.photo.create({
          data: {
            storyId,
            imageUrl: String(data.imageUrl || ""),
            caption: String(data.caption || ""),
            dateLabel: String(data.dateLabel || "26 Nov 2026"),
            album: String(data.album || "Recents"),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "notes": {
        const item = await prisma.note.create({
          data: {
            storyId,
            title: String(data.title || ""),
            content: String(data.content || ""),
            dateLabel: String(data.dateLabel || "26 Nov 2026"),
            isLocked: Boolean(data.isLocked ?? false),
            lockPin: String(data.lockPin || ""),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "callLogs": {
        const item = await prisma.callLog.create({
          data: {
            storyId,
            contactName: String(data.contactName || ""),
            phoneLabel: String(data.phoneLabel || "mobile"),
            callType: String(data.callType || "missed"),
            timeLabel: String(data.timeLabel || "21:30"),
            duration: String(data.duration || ""),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "tweets": {
        const item = await prisma.tweet.create({
          data: {
            storyId,
            authorName: String(data.authorName || ""),
            authorHandle: String(data.authorHandle || "@user"),
            authorAvatar: String(data.authorAvatar || ""),
            content: String(data.content || ""),
            imageUrl: String(data.imageUrl || ""),
            timeLabel: String(data.timeLabel || "1h"),
            likesCount: Number(data.likesCount ?? 0),
            retweetsCount: Number(data.retweetsCount ?? 0),
            repliesCount: Number(data.repliesCount ?? 0),
            isOwner: Boolean(data.isOwner ?? true),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "igPosts": {
        const item = await prisma.igPost.create({
          data: {
            storyId,
            imageUrl: String(data.imageUrl || ""),
            caption: String(data.caption || ""),
            likesCount: Number(data.likesCount ?? 0),
            dateLabel: String(data.dateLabel || "1 hari yang lalu"),
            commentsJson: String(data.commentsJson || "[]"),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "voiceMemos": {
        const item = await prisma.voiceMemo.create({
          data: {
            storyId,
            title: String(data.title || "Rekaman Baru"),
            dateLabel: String(data.dateLabel || "26 Nov 2026"),
            durationLabel: String(data.durationLabel || "00:30"),
            audioUrl: String(data.audioUrl || ""),
            transcript: String(data.transcript || ""),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      case "cctvCameras": {
        const item = await prisma.cctvCamera.create({
          data: {
            storyId,
            cameraCode: String(data.cameraCode || "CAM-01"),
            locationName: String(data.locationName || "Lokasi Kamera"),
            status: String(data.status || "REC"),
            timestampLabel: String(data.timestampLabel || "26/11/2026 21:08:14"),
            mediaUrl: String(data.mediaUrl || ""),
            mediaType: String(data.mediaType || "image"),
            nightVision: Boolean(data.nightVision ?? true),
            caption: String(data.caption || ""),
            isLocked: Boolean(data.isLocked ?? false),
            lockPin: String(data.lockPin || ""),
            order: Number(data.order ?? 0),
          },
        });
        return NextResponse.json({ item }, { status: 201 });
      }
      default:
        return NextResponse.json({ error: "Resource tidak dikenal." }, { status: 400 });
    }
  } catch (err) {
    console.error("Create item error:", err);
    return NextResponse.json({ error: "Gagal menambahkan item." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { resource, itemId } = await req.json();
    if (!itemId) {
      return NextResponse.json({ error: "itemId wajib diisi." }, { status: 400 });
    }

    switch (resource) {
      case "lockNotifications":
        await prisma.lockNotification.delete({ where: { id: itemId } });
        break;
      case "contacts":
        await prisma.contact.delete({ where: { id: itemId } });
        break;
      case "chats":
        await prisma.chatThread.delete({ where: { id: itemId } });
        break;
      case "chatMessages":
        await prisma.chatMessage.delete({ where: { id: itemId } });
        break;
      case "photos":
        await prisma.photo.delete({ where: { id: itemId } });
        break;
      case "notes":
        await prisma.note.delete({ where: { id: itemId } });
        break;
      case "callLogs":
        await prisma.callLog.delete({ where: { id: itemId } });
        break;
      case "tweets":
        await prisma.tweet.delete({ where: { id: itemId } });
        break;
      case "igPosts":
        await prisma.igPost.delete({ where: { id: itemId } });
        break;
      case "voiceMemos":
        await prisma.voiceMemo.delete({ where: { id: itemId } });
        break;
      case "cctvCameras":
        await prisma.cctvCamera.delete({ where: { id: itemId } });
        break;
      default:
        return NextResponse.json({ error: "Resource tidak dikenal." }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete item error:", err);
    return NextResponse.json({ error: "Gagal menghapus item." }, { status: 500 });
  }
}
