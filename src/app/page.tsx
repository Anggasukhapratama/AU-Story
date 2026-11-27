import Link from "next/link";
import { Lock, Smartphone, Sparkles, Shield } from "@/components/icons";
import { prisma } from "@/lib/prisma";
import { ensureBootstrapped } from "@/lib/bootstrap";
import { getWallpaperStyle } from "@/lib/wallpapers";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await ensureBootstrapped();
  const stories = await prisma.story.findMany({
    where: { isPublished: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Navbar */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 text-white shadow-lg">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">Yuni AU Creator</h1>
              <p className="text-[11px] text-zinc-400">Interactive iPhone AU Platform</p>
            </div>
          </div>

          <Link
            href="/admin"
            className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
          >
            <Shield className="h-3.5 w-3.5 text-indigo-400" />
            Panel Admin
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-5 pt-12 pb-8">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          Cerita AU Interaktif Bergaya iPhone
        </div>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Buka sandinya, intip isi HP karakter, dan temukan rahasia di balik ceritanya.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
          Pilih cerita di bawah ini untuk langsung masuk ke simulator iPhone milik karakter—lengkap dengan iMessage, Galeri, Notes rahasia, X, Instagram, hingga Voice Memos.
        </p>
      </section>

      {/* Story Grid */}
      <section className="mx-auto max-w-5xl px-5 pb-20">
        {stories.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-12 text-center">
            <p className="text-sm text-zinc-400">
              Belum ada cerita yang dipublikasikan. Masuk ke{" "}
              <Link href="/admin" className="text-indigo-400 underline">
                Panel Admin
              </Link>{" "}
              untuk membuat cerita pertamamu.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <Link
                key={story.id}
                href={`/story/${story.slug}`}
                className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70 transition hover:border-indigo-500/50 hover:bg-zinc-900"
              >
                {/* Mini Lock Screen Preview */}
                <div
                  style={getWallpaperStyle(story.lockWallpaper)}
                  className="relative flex h-48 flex-col items-center justify-center p-4 text-center text-white"
                >
                  <div className="absolute inset-0 bg-black/25 transition group-hover:bg-black/15" />
                  <div className="relative z-10 flex flex-col items-center">
                    {story.passcodeEnabled && (
                      <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] font-medium backdrop-blur-md">
                        <Lock className="h-3 w-3" /> Terkunci Sandi
                      </span>
                    )}
                    <p className="text-xs text-white/85">{story.statusDate}</p>
                    <p className="text-4xl font-bold tracking-tight drop-shadow">
                      {story.statusTime}
                    </p>
                    <p className="mt-2 rounded-full bg-white/15 px-3 py-0.5 text-[11px] backdrop-blur-md">
                      HP milik {story.ownerName}
                    </p>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-300">
                    {story.title}
                  </h3>
                  {story.description && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {story.description}
                    </p>
                  )}
                  <div className="mt-4 flex items-center justify-between text-xs font-medium text-indigo-400">
                    <span>Buka HP Karakter →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
