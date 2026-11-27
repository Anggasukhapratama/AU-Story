"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  LogOut,
  ExternalLink,
  Pencil,
  Trash2,
  Copy,
  Check,
  Smartphone,
  Globe,
  EyeOff,
} from "@/components/icons";

interface StorySummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  ownerName: string;
  isPublished: boolean;
  passcodeEnabled: boolean;
  passcode: string;
  updatedAt: string;
  _count: {
    chats: number;
    photos: number;
    notes: number;
    tweets: number;
    igPosts: number;
  };
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stories, setStories] = useState<StorySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const [newTitle, setNewTitle] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const loadStories = async () => {
    setLoading(true);
    const res = await fetch("/api/stories?scope=admin");
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    const data = await res.json();
    setStories(data.stories || []);
    setLoading(false);
  };

  useEffect(() => {
    loadStories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    const res = await fetch("/api/stories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTitle,
        ownerName: newOwner || "Karakter",
        description: newDesc,
        isPublished: false,
      }),
    });
    setCreating(false);
    if (res.ok) {
      const data = await res.json();
      setNewTitle("");
      setNewOwner("");
      setNewDesc("");
      setShowCreate(false);
      router.push(`/admin/stories/${data.story.id}`);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Hapus cerita "${title}" beserta seluruh isinya?`)) return;
    await fetch(`/api/stories/${id}`, { method: "DELETE" });
    loadStories();
  };

  const handleTogglePublish = async (story: StorySummary) => {
    await fetch(`/api/stories/${story.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !story.isPublished }),
    });
    loadStories();
  };

  const handleCopyLink = (slug: string) => {
    const url = `${window.location.origin}/story/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 1800);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold sm:text-base">Yuni AU Creator — Admin</h1>
              <p className="text-[11px] text-zinc-400">
                Kelola cerita AU & isi HP karakter
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-xl border border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lihat Sisi User</span>
              <span className="sm:hidden">User</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-xl border border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-400 hover:border-red-500/40 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Daftar Cerita AU</h2>
            <p className="mt-1 text-xs text-zinc-400">
              Setiap cerita memiliki tampilan iPhone, sandi, dan link unik sendiri.
            </p>
          </div>
          <button
            onClick={() => setShowCreate((s) => !s)}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
          >
            <Plus className="h-4 w-4" />
            Buat Cerita Baru
          </button>
        </div>

        {/* Create Form */}
        {showCreate && (
          <form
            onSubmit={handleCreate}
            className="mt-6 rounded-2xl border border-indigo-500/30 bg-zinc-900 p-5"
          >
            <h3 className="text-sm font-bold text-white">Cerita AU Baru</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-zinc-400">
                  Judul Cerita *
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: HP Raka — Rahasia di Balik Lembur"
                  required
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-zinc-400">
                  Nama Pemilik HP *
                </label>
                <input
                  type="text"
                  value={newOwner}
                  onChange={(e) => setNewOwner(e.target.value)}
                  placeholder="Contoh: Raka"
                  required
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-zinc-400">
                  Sinopsis Singkat
                </label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={2}
                  placeholder="Deskripsi singkat cerita untuk pembaca..."
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-xl px-4 py-2 text-xs text-zinc-400 hover:text-white"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={creating}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                {creating ? "Menyimpan..." : "Buat & Buka Editor"}
              </button>
            </div>
          </form>
        )}

        {/* Stories List */}
        <div className="mt-6 space-y-3">
          {loading ? (
            <p className="py-12 text-center text-sm text-zinc-500">Memuat cerita...</p>
          ) : stories.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-12 text-center text-sm text-zinc-400">
              Belum ada cerita. Klik &ldquo;Buat Cerita Baru&rdquo; untuk memulai.
            </div>
          ) : (
            stories.map((story) => (
              <div
                key={story.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-white">{story.title}</h3>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        story.isPublished
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      {story.isPublished ? (
                        <>
                          <Globe className="h-3 w-3" /> Published
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3 w-3" /> Draft
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Pemilik HP: <strong className="text-zinc-200">{story.ownerName}</strong> ·
                    Link: <code className="text-indigo-300">/story/{story.slug}</code> ·
                    Sandi:{" "}
                    <code className="text-amber-300">
                      {story.passcodeEnabled ? story.passcode : "Nonaktif"}
                    </code>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-zinc-500">
                    <span>{story._count.chats} Chat</span>
                    <span>{story._count.photos} Foto</span>
                    <span>{story._count.notes} Notes</span>
                    <span>{story._count.tweets} Tweet</span>
                    <span>{story._count.igPosts} IG Post</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
                  <button
                    onClick={() => handleTogglePublish(story)}
                    className="rounded-xl border border-zinc-700 px-3 py-2 text-center text-xs font-medium text-zinc-300 hover:bg-zinc-800"
                  >
                    {story.isPublished ? "Jadikan Draft" : "Publish"}
                  </button>
                  <button
                    onClick={() => handleCopyLink(story.slug)}
                    className="flex items-center justify-center gap-1 rounded-xl border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
                  >
                    {copiedSlug === story.slug ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" /> Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Salin Link
                      </>
                    )}
                  </button>
                  <Link
                    href={`/story/${story.slug}`}
                    target="_blank"
                    className="flex items-center justify-center gap-1 rounded-xl border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Buka
                  </Link>
                  <Link
                    href={`/admin/stories/${story.id}`}
                    className="flex items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Cerita
                  </Link>
                  <button
                    onClick={() => handleDelete(story.id, story.title)}
                    className="col-span-2 flex items-center justify-center gap-1 rounded-xl border border-zinc-800 p-2 text-xs text-zinc-500 hover:border-red-500/40 hover:text-red-400 sm:col-span-1"
                    title="Hapus"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sm:hidden">Hapus Cerita</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
