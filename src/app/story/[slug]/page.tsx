import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@/components/icons";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import IPhoneSimulator from "@/components/iphone/IPhoneSimulator";
import type { FullStory } from "@/types/story";

export const dynamic = "force-dynamic";

export default async function StoryViewerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await getAdminSession();

  const story = await prisma.story.findUnique({
    where: { slug },
    include: {
      lockNotifications: { orderBy: { order: "asc" } },
      contacts: { orderBy: { name: "asc" } },
      chats: {
        orderBy: { order: "asc" },
        include: { messages: { orderBy: { order: "asc" } } },
      },
      photos: { orderBy: { order: "asc" } },
      notes: { orderBy: { order: "asc" } },
      callLogs: { orderBy: { order: "asc" } },
      tweets: { orderBy: { order: "asc" } },
      igPosts: { orderBy: { order: "asc" } },
      voiceMemos: { orderBy: { order: "asc" } },
      cctvCameras: { orderBy: { order: "asc" } },
    },
  });

  if (!story || (!story.isPublished && !session)) {
    notFound();
  }

  return (
    <main className="fixed inset-0 flex h-[100dvh] w-screen flex-col items-center justify-center overflow-hidden overscroll-none bg-zinc-950 p-3 sm:p-5">
      {/* Subtle Background Glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-1/4 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[110px]" />
      </div>

      {/* Desktop Top Bar */}
      <div className="relative z-10 mb-3 hidden w-full max-w-[385px] shrink-0 items-center justify-between px-1 sm:flex">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Daftar Cerita
        </Link>
        <span className="max-w-[220px] truncate text-xs font-medium text-zinc-400">
          {story.title}
        </span>
      </div>

      {/* iPhone Simulator — Fixed inside viewport, never scrolls */}
      <div className="relative z-10 flex min-h-0 w-full flex-1 items-center justify-center">
        <IPhoneSimulator story={story as unknown as FullStory} />
      </div>

      {/* Desktop Hint */}
      <p className="relative z-10 mt-3 hidden shrink-0 text-center text-[11px] text-zinc-500 sm:block">
        Ketuk garis putih di bagian bawah layar HP untuk kembali ke Home Screen.
      </p>
    </main>
  );
}
