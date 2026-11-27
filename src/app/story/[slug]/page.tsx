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
    },
  });

  if (!story || (!story.isPublished && !session)) {
    notFound();
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-zinc-950 sm:py-6">
      {/* Subtle Desktop Background Glow */}
      <div className="pointer-events-none fixed inset-0 hidden sm:block">
        <div className="absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[120px]" />
      </div>

      {/* Desktop Top Bar */}
      <div className="relative z-10 mb-4 hidden w-full max-w-[375px] items-center justify-between px-1 sm:flex">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Daftar Cerita
        </Link>
        <span className="truncate max-w-[220px] text-xs font-medium text-zinc-400">
          {story.title}
        </span>
      </div>

      {/* iPhone Simulator */}
      <div className="relative z-10 w-full sm:w-auto">
        <IPhoneSimulator story={story as unknown as FullStory} />
      </div>

      {/* Desktop Hint */}
      <p className="relative z-10 mt-4 hidden text-center text-[11px] text-zinc-500 sm:block">
        Ketuk garis putih di bagian bawah layar HP untuk kembali ke Home Screen.
      </p>
    </main>
  );
}
