"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  ExternalLink,
  Trash2,
  Plus,
  Upload,
  Smartphone,
  MessageCircle,
  Image as ImageIcon,
  FileText,
  Phone,
  Instagram,
  Mic,
  CheckCircle2,
  X,
  Cctv,
} from "@/components/icons";
import type { FullStory } from "@/types/story";
import { WALLPAPER_PRESETS } from "@/lib/wallpapers";
import IPhoneSimulator from "@/components/iphone/IPhoneSimulator";

type TabKey =
  | "device"
  | "chats"
  | "photos"
  | "notes"
  | "phone"
  | "x"
  | "instagram"
  | "voicememos"
  | "cctv";

export default function StoryEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [story, setStory] = useState<FullStory | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [tab, setTab] = useState<TabKey>("device");
  const [selectedChatId, setSelectedChatId] = useState<string>("");
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  // Quick form states
  const [notifForm, setNotifForm] = useState({ appName: "Messages", title: "", body: "", timeLabel: "2m ago" });
  const [chatForm, setChatForm] = useState({ name: "", isGroup: false, unreadCount: 1, lastTimeLabel: "21:45" });
  const [msgForm, setMsgForm] = useState({ senderName: "", isFromOwner: false, text: "", imageUrl: "", timeLabel: "21:40", dateDivider: "" });
  const [photoForm, setPhotoForm] = useState({ imageUrl: "", caption: "", dateLabel: "26 Nov 2026", album: "Recents" });
  const [noteForm, setNoteForm] = useState({ title: "", content: "", dateLabel: "26 Nov 2026", isLocked: false, lockPin: "" });
  const [callForm, setCallForm] = useState({ contactName: "", phoneLabel: "mobile", callType: "missed", timeLabel: "21:30", duration: "" });
  const [contactForm, setContactForm] = useState({ name: "", phone: "+62 812-", relationship: "", bio: "" });
  const [tweetForm, setTweetForm] = useState({ authorName: "", authorHandle: "", content: "", imageUrl: "", timeLabel: "1h", likesCount: 12, retweetsCount: 2, repliesCount: 1 });
  const [igForm, setIgForm] = useState({ imageUrl: "", caption: "", likesCount: 120, dateLabel: "2 jam yang lalu", commentUser: "", commentText: "" });
  const [memoForm, setMemoForm] = useState({ title: "", dateLabel: "26 Nov 2026", durationLabel: "00:35", audioUrl: "", transcript: "" });
  const [cctvForm, setCctvForm] = useState({
    cameraCode: "CAM-01",
    locationName: "",
    status: "REC",
    timestampLabel: "26/11/2026 21:08:14",
    mediaUrl: "",
    mediaType: "image",
    nightVision: true,
    caption: "",
    isLocked: false,
    lockPin: "",
  });

  const loadStory = async () => {
    const res = await fetch(`/api/stories/${id}`);
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    if (!res.ok) {
      router.push("/admin");
      return;
    }
    const data = await res.json();
    setStory(data.story);
    if (!selectedChatId && data.story.chats.length > 0) {
      setSelectedChatId(data.story.chats[0].id);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadStory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const flashSaved = (msg = "Tersimpan!") => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(""), 2000);
  };

  const saveStorySettings = async (patch?: Partial<FullStory>) => {
    if (!story) return;
    setSaving(true);
    const payload = patch || {
      title: story.title,
      slug: story.slug,
      description: story.description,
      ownerName: story.ownerName,
      isPublished: story.isPublished,
      lockWallpaper: story.lockWallpaper,
      homeWallpaper: story.homeWallpaper,
      statusTime: story.statusTime,
      statusDate: story.statusDate,
      batteryLevel: Number(story.batteryLevel),
      passcodeEnabled: story.passcodeEnabled,
      passcodeLength: Number(story.passcodeLength),
      passcode: story.passcode,
      passcodeClue: story.passcodeClue,
      hiddenAlbumPin: story.hiddenAlbumPin,
      xDisplayName: story.xDisplayName,
      xHandle: story.xHandle,
      xBio: story.xBio,
      xFollowers: story.xFollowers,
      xFollowing: story.xFollowing,
      igUsername: story.igUsername,
      igDisplayName: story.igDisplayName,
      igBio: story.igBio,
      igFollowers: story.igFollowers,
      igFollowing: story.igFollowing,
    };
    const res = await fetch(`/api/stories/${story.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      setStory(data.story);
      flashSaved("Pengaturan tersimpan!");
    }
    setSaving(false);
  };

  const addItem = async (resource: string, data: Record<string, unknown>) => {
    if (!story) return;
    const res = await fetch(`/api/stories/${story.id}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resource, data }),
    });
    if (res.ok) {
      await loadStory();
      flashSaved("Berhasil ditambahkan!");
    }
  };

  const deleteItem = async (resource: string, itemId: string) => {
    if (!story) return;
    const res = await fetch(`/api/stories/${story.id}/items`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resource, itemId }),
    });
    if (res.ok) {
      await loadStory();
      flashSaved("Item dihapus.");
    }
  };

  const uploadFile = async (file: File): Promise<string | null> => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (!res.ok) return null;
    const data = await res.json();
    return data.url as string;
  };

  if (loading || !story) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-sm text-zinc-400">
        Memuat editor cerita...
      </div>
    );
  }

  const activeChat = story.chats.find((c) => c.id === selectedChatId) || story.chats[0] || null;

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "device", label: "HP & Sandi", icon: <Smartphone className="h-3.5 w-3.5" /> },
    { key: "chats", label: "iMessage", icon: <MessageCircle className="h-3.5 w-3.5" /> },
    { key: "photos", label: "Photos", icon: <ImageIcon className="h-3.5 w-3.5" /> },
    { key: "notes", label: "Notes", icon: <FileText className="h-3.5 w-3.5" /> },
    { key: "phone", label: "Phone", icon: <Phone className="h-3.5 w-3.5" /> },
    { key: "x", label: "X", icon: <span className="text-xs font-black">𝕏</span> },
    { key: "instagram", label: "Instagram", icon: <Instagram className="h-3.5 w-3.5" /> },
    { key: "voicememos", label: "Voice", icon: <Mic className="h-3.5 w-3.5" /> },
    { key: "cctv", label: "CCTV", icon: <Cctv className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="text-sm font-bold text-white">{story.title}</h1>
              <p className="text-[11px] text-zinc-400">
                /story/{story.slug} · {story.isPublished ? "Published" : "Draft"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {savedMsg && (
              <span className="flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {savedMsg}
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowMobilePreview(true)}
              className="flex items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-300 hover:bg-indigo-500/20 lg:hidden"
            >
              <Smartphone className="h-3.5 w-3.5" />
              Preview HP
            </button>
            <Link
              href={`/story/${story.slug}`}
              target="_blank"
              className="flex items-center gap-1.5 rounded-xl border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Buka Sisi User</span>
              <span className="sm:hidden">User</span>
            </Link>
            <button
              onClick={() => saveStorySettings()}
              disabled={saving}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="ios-scroll mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 pb-3">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                tab === t.key
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Split: Editor (Left) + Live iPhone Preview (Right) */}
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[1fr_370px]">
        {/* Left Editor Panel */}
        <div className="space-y-6">
          {/* TAB 1: DEVICE & PASSCODE */}
          {tab === "device" && (
            <div className="space-y-6">
              <SectionCard title="Informasi Cerita & Publikasi">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Judul Cerita">
                    <input
                      className={inputCls}
                      value={story.title}
                      onChange={(e) => setStory({ ...story, title: e.target.value })}
                    />
                  </Field>
                  <Field label="Nama Pemilik HP">
                    <input
                      className={inputCls}
                      value={story.ownerName}
                      onChange={(e) => setStory({ ...story, ownerName: e.target.value })}
                    />
                  </Field>
                  <Field label="Slug URL (/story/...)">
                    <input
                      className={inputCls}
                      value={story.slug}
                      onChange={(e) => setStory({ ...story, slug: e.target.value })}
                    />
                  </Field>
                  <Field label="Status Publikasi">
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs">
                      <input
                        type="checkbox"
                        checked={story.isPublished}
                        onChange={(e) => setStory({ ...story, isPublished: e.target.checked })}
                      />
                      <span>Publikasikan cerita agar bisa dibuka User</span>
                    </label>
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Sinopsis Singkat">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={story.description}
                        onChange={(e) => setStory({ ...story, description: e.target.value })}
                      />
                    </Field>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Pengaturan Layar Kunci, Sandi & Wallpaper">
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Jam di Status Bar">
                    <input
                      className={inputCls}
                      value={story.statusTime}
                      onChange={(e) => setStory({ ...story, statusTime: e.target.value })}
                    />
                  </Field>
                  <Field label="Tanggal Fiktif">
                    <input
                      className={inputCls}
                      value={story.statusDate}
                      onChange={(e) => setStory({ ...story, statusDate: e.target.value })}
                    />
                  </Field>
                  <Field label="Baterai (%)">
                    <input
                      type="number"
                      min={1}
                      max={100}
                      className={inputCls}
                      value={story.batteryLevel}
                      onChange={(e) =>
                        setStory({ ...story, batteryLevel: Number(e.target.value) })
                      }
                    />
                  </Field>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Aktifkan Sandi (Passcode)">
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs">
                      <input
                        type="checkbox"
                        checked={story.passcodeEnabled}
                        onChange={(e) =>
                          setStory({ ...story, passcodeEnabled: e.target.checked })
                        }
                      />
                      <span>Kunci HP dengan PIN</span>
                    </label>
                  </Field>
                  <Field label="Panjang Digit Sandi">
                    <select
                      className={inputCls}
                      value={story.passcodeLength}
                      onChange={(e) =>
                        setStory({ ...story, passcodeLength: Number(e.target.value) })
                      }
                    >
                      <option value={4}>4 Digit</option>
                      <option value={6}>6 Digit</option>
                    </select>
                  </Field>
                  <Field label="Kode Sandi Lock Screen">
                    <input
                      className={inputCls}
                      value={story.passcode}
                      maxLength={story.passcodeLength}
                      onChange={(e) =>
                        setStory({
                          ...story,
                          passcode: e.target.value.replace(/\D/g, ""),
                        })
                      }
                      placeholder="Contoh: 2611"
                    />
                  </Field>
                  <Field label="PIN Album Hidden (Photos)">
                    <input
                      className={inputCls}
                      value={story.hiddenAlbumPin}
                      onChange={(e) =>
                        setStory({ ...story, hiddenAlbumPin: e.target.value })
                      }
                      placeholder="Kosongkan jika tidak dikunci"
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Teks Petunjuk / Clue Sandi">
                      <input
                        className={inputCls}
                        value={story.passcodeClue}
                        onChange={(e) =>
                          setStory({ ...story, passcodeClue: e.target.value })
                        }
                        placeholder="Petunjuk opsional untuk pembaca..."
                      />
                    </Field>
                  </div>
                </div>

                {/* Wallpapers */}
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Wallpaper Lock Screen">
                    <select
                      className={inputCls}
                      value={
                        WALLPAPER_PRESETS.some((p) => p.id === story.lockWallpaper)
                          ? story.lockWallpaper
                          : "custom"
                      }
                      onChange={(e) => {
                        if (e.target.value !== "custom") {
                          setStory({ ...story, lockWallpaper: e.target.value });
                        }
                      }}
                    >
                      {WALLPAPER_PRESETS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                      <option value="custom">Custom URL / Upload</option>
                    </select>
                    <UploadButton
                      label="Upload Gambar Lock Screen"
                      accept="image/*"
                      onUpload={async (file) => {
                        const url = await uploadFile(file);
                        if (url) setStory({ ...story, lockWallpaper: url });
                      }}
                    />
                  </Field>

                  <Field label="Wallpaper Home Screen">
                    <select
                      className={inputCls}
                      value={
                        WALLPAPER_PRESETS.some((p) => p.id === story.homeWallpaper)
                          ? story.homeWallpaper
                          : "custom"
                      }
                      onChange={(e) => {
                        if (e.target.value !== "custom") {
                          setStory({ ...story, homeWallpaper: e.target.value });
                        }
                      }}
                    >
                      {WALLPAPER_PRESETS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                      <option value="custom">Custom URL / Upload</option>
                    </select>
                    <UploadButton
                      label="Upload Gambar Home Screen"
                      accept="image/*"
                      onUpload={async (file) => {
                        const url = await uploadFile(file);
                        if (url) setStory({ ...story, homeWallpaper: url });
                      }}
                    />
                  </Field>
                </div>
              </SectionCard>

              <SectionCard title="Notifikasi di Layar Kunci (Lock Screen)">
                <div className="space-y-2">
                  {story.lockNotifications.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-indigo-300">[{n.appName}]</span>{" "}
                        <strong className="text-white">{n.title}</strong> — {n.body}{" "}
                        <span className="text-zinc-500">({n.timeLabel})</span>
                      </div>
                      <button
                        onClick={() => deleteItem("lockNotifications", n.id)}
                        className="text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-4">
                  <select
                    className={inputCls}
                    value={notifForm.appName}
                    onChange={(e) => setNotifForm({ ...notifForm, appName: e.target.value })}
                  >
                    <option value="Messages">Messages</option>
                    <option value="Phone">Phone</option>
                    <option value="Instagram">Instagram</option>
                    <option value="X">X</option>
                    <option value="Notes">Notes</option>
                  </select>
                  <input
                    className={inputCls}
                    placeholder="Judul (mis: Raka)"
                    value={notifForm.title}
                    onChange={(e) => setNotifForm({ ...notifForm, title: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="Isi notifikasi..."
                    value={notifForm.body}
                    onChange={(e) => setNotifForm({ ...notifForm, body: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!notifForm.title || !notifForm.body) return;
                      await addItem("lockNotifications", {
                        ...notifForm,
                        order: story.lockNotifications.length,
                      });
                      setNotifForm({ appName: "Messages", title: "", body: "", timeLabel: "2m ago" });
                    }}
                    className="flex items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                  >
                    <Plus className="h-3.5 w-3.5" /> Tambah
                  </button>
                </div>
              </SectionCard>
            </div>
          )}

          {/* TAB 2: IMESSAGE CHATS */}
          {tab === "chats" && (
            <div className="space-y-6">
              <SectionCard title="Daftar Percakapan (iMessage)">
                <div className="flex flex-wrap gap-2">
                  {story.chats.map((c) => (
                    <div
                      key={c.id}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
                        activeChat?.id === c.id
                          ? "border-indigo-500 bg-indigo-500/15 text-white"
                          : "border-zinc-800 bg-zinc-950 text-zinc-400"
                      }`}
                    >
                      <button onClick={() => setSelectedChatId(c.id)} className="font-semibold">
                        {c.name} ({c.messages.length})
                      </button>
                      <button
                        onClick={() => deleteItem("chats", c.id)}
                        className="text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-4">
                  <input
                    className={inputCls}
                    placeholder="Nama Kontak / Grup..."
                    value={chatForm.name}
                    onChange={(e) => setChatForm({ ...chatForm, name: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="Jam terakhir (21:45)"
                    value={chatForm.lastTimeLabel}
                    onChange={(e) => setChatForm({ ...chatForm, lastTimeLabel: e.target.value })}
                  />
                  <label className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs">
                    <input
                      type="checkbox"
                      checked={chatForm.isGroup}
                      onChange={(e) => setChatForm({ ...chatForm, isGroup: e.target.checked })}
                    />
                    Grup Chat
                  </label>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!chatForm.name) return;
                      await addItem("chats", { ...chatForm, order: story.chats.length });
                      setChatForm({ name: "", isGroup: false, unreadCount: 1, lastTimeLabel: "21:45" });
                    }}
                    className="flex items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Buat Chat
                  </button>
                </div>
              </SectionCard>

              {activeChat && (
                <SectionCard title={`Isi Chat: ${activeChat.name}`}>
                  <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                    {activeChat.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-xs ${
                          m.isFromOwner
                            ? "bg-blue-600/20 border border-blue-500/30"
                            : "bg-zinc-950 border border-zinc-800"
                        }`}
                      >
                        <div>
                          <span className="font-semibold text-white">
                            {m.isFromOwner ? `${story.ownerName} (Kanan / Biru)` : `${m.senderName} (Kiri / Abu)`}
                          </span>{" "}
                          <span className="text-zinc-500">· {m.timeLabel}</span>
                          <p className="mt-0.5 text-zinc-200">{m.text || "[Gambar]"}</p>
                        </div>
                        <button
                          onClick={() => deleteItem("chatMessages", m.id)}
                          className="text-zinc-500 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-3 border-t border-zinc-800 pt-4">
                    <div className="grid gap-2 sm:grid-cols-3">
                      <select
                        className={inputCls}
                        value={msgForm.isFromOwner ? "owner" : "other"}
                        onChange={(e) =>
                          setMsgForm({ ...msgForm, isFromOwner: e.target.value === "owner" })
                        }
                      >
                        <option value="other">Lawan Bicara (Bubble Abu Kiri)</option>
                        <option value="owner">Pemilik HP — {story.ownerName} (Bubble Biru Kanan)</option>
                      </select>
                      <input
                        className={inputCls}
                        placeholder="Jam (mis: 21:40)"
                        value={msgForm.timeLabel}
                        onChange={(e) => setMsgForm({ ...msgForm, timeLabel: e.target.value })}
                      />
                      <input
                        className={inputCls}
                        placeholder="Pembatas Tanggal (opsional, mis: Today)"
                        value={msgForm.dateDivider}
                        onChange={(e) => setMsgForm({ ...msgForm, dateDivider: e.target.value })}
                      />
                    </div>
                    {activeChat.isGroup && !msgForm.isFromOwner && (
                      <input
                        className={inputCls}
                        placeholder="Nama Pengirim di Grup..."
                        value={msgForm.senderName}
                        onChange={(e) => setMsgForm({ ...msgForm, senderName: e.target.value })}
                      />
                    )}
                    <textarea
                      rows={2}
                      className={inputCls}
                      placeholder="Tulis isi pesan..."
                      value={msgForm.text}
                      onChange={(e) => setMsgForm({ ...msgForm, text: e.target.value })}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <UploadButton
                        label={msgForm.imageUrl ? "Gambar Terpasang ✓" : "Lampirkan Gambar (Opsional)"}
                        accept="image/*"
                        onUpload={async (file) => {
                          const url = await uploadFile(file);
                          if (url) setMsgForm({ ...msgForm, imageUrl: url });
                        }}
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          if (!msgForm.text && !msgForm.imageUrl) return;
                          await addItem("chatMessages", {
                            threadId: activeChat.id,
                            senderName: msgForm.isFromOwner
                              ? story.ownerName
                              : msgForm.senderName || activeChat.name,
                            isFromOwner: msgForm.isFromOwner,
                            text: msgForm.text,
                            imageUrl: msgForm.imageUrl,
                            timeLabel: msgForm.timeLabel,
                            dateDivider: msgForm.dateDivider,
                            order: activeChat.messages.length,
                          });
                          setMsgForm({
                            ...msgForm,
                            text: "",
                            imageUrl: "",
                            dateDivider: "",
                          });
                        }}
                        className="flex items-center gap-1 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                      >
                        <Plus className="h-3.5 w-3.5" /> Kirim ke Cerita
                      </button>
                    </div>
                  </div>
                </SectionCard>
              )}
            </div>
          )}

          {/* TAB 3: PHOTOS */}
          {tab === "photos" && (
            <SectionCard title="Galeri Foto (Photos)">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {story.photos.map((p) => (
                  <div
                    key={p.id}
                    className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                  >
                    <img src={p.imageUrl} alt={p.caption} className="aspect-square w-full object-cover" />
                    <div className="p-2 text-[10px]">
                      <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-300">
                        {p.album}
                      </span>
                      <p className="mt-1 truncate text-zinc-400">{p.caption || "-"}</p>
                    </div>
                    <button
                      onClick={() => deleteItem("photos", p.id)}
                      className="absolute top-1.5 right-1.5 rounded-lg bg-black/70 p-1.5 text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-3 border-t border-zinc-800 pt-4 sm:grid-cols-2">
                <Field label="URL Gambar atau Upload">
                  <input
                    className={inputCls}
                    placeholder="https://... atau klik upload"
                    value={photoForm.imageUrl}
                    onChange={(e) => setPhotoForm({ ...photoForm, imageUrl: e.target.value })}
                  />
                  <UploadButton
                    label="Upload Foto"
                    accept="image/*"
                    onUpload={async (file) => {
                      const url = await uploadFile(file);
                      if (url) setPhotoForm({ ...photoForm, imageUrl: url });
                    }}
                  />
                </Field>
                <Field label="Album">
                  <select
                    className={inputCls}
                    value={photoForm.album}
                    onChange={(e) => setPhotoForm({ ...photoForm, album: e.target.value })}
                  >
                    <option value="Recents">Recents</option>
                    <option value="Favorites">Favorites</option>
                    <option value="Hidden">Hidden (Terkunci PIN)</option>
                  </select>
                </Field>
                <Field label="Caption Cerita">
                  <input
                    className={inputCls}
                    value={photoForm.caption}
                    onChange={(e) => setPhotoForm({ ...photoForm, caption: e.target.value })}
                  />
                </Field>
                <Field label="Tanggal Foto">
                  <input
                    className={inputCls}
                    value={photoForm.dateLabel}
                    onChange={(e) => setPhotoForm({ ...photoForm, dateLabel: e.target.value })}
                  />
                </Field>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!photoForm.imageUrl) return;
                  await addItem("photos", { ...photoForm, order: story.photos.length });
                  setPhotoForm({ imageUrl: "", caption: "", dateLabel: "26 Nov 2026", album: "Recents" });
                }}
                className="mt-3 flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-3.5 w-3.5" /> Tambah Foto
              </button>
            </SectionCard>
          )}

          {/* TAB 4: NOTES */}
          {tab === "notes" && (
            <SectionCard title="Catatan (Notes)">
              <div className="space-y-2">
                {story.notes.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-white">
                        {n.isLocked ? "🔒 " : ""}
                        {n.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-zinc-400">{n.content}</p>
                    </div>
                    <button
                      onClick={() => deleteItem("notes", n.id)}
                      className="text-zinc-500 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-3 border-t border-zinc-800 pt-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    className={inputCls}
                    placeholder="Judul Catatan..."
                    value={noteForm.title}
                    onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="Tanggal (26 Nov 2026, 21:20)"
                    value={noteForm.dateLabel}
                    onChange={(e) => setNoteForm({ ...noteForm, dateLabel: e.target.value })}
                  />
                </div>
                <textarea
                  rows={4}
                  className={inputCls}
                  placeholder="Isi catatan / diary / surat rahasia..."
                  value={noteForm.content}
                  onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })}
                />
                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-2 text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={noteForm.isLocked}
                      onChange={(e) => setNoteForm({ ...noteForm, isLocked: e.target.checked })}
                    />
                    Kunci Catatan dengan PIN
                  </label>
                  {noteForm.isLocked && (
                    <input
                      className="w-36 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white"
                      placeholder="PIN (mis: 1402)"
                      value={noteForm.lockPin}
                      onChange={(e) => setNoteForm({ ...noteForm, lockPin: e.target.value })}
                    />
                  )}
                  <button
                    type="button"
                    onClick={async () => {
                      if (!noteForm.title || !noteForm.content) return;
                      await addItem("notes", { ...noteForm, order: story.notes.length });
                      setNoteForm({ title: "", content: "", dateLabel: "26 Nov 2026", isLocked: false, lockPin: "" });
                    }}
                    className="ml-auto flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Tambah Catatan
                  </button>
                </div>
              </div>
            </SectionCard>
          )}

          {/* TAB 5: PHONE */}
          {tab === "phone" && (
            <div className="space-y-6">
              <SectionCard title="Riwayat Panggilan (Recents)">
                <div className="space-y-2">
                  {story.callLogs.map((l) => (
                    <div
                      key={l.id}
                      className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs"
                    >
                      <span>
                        <strong className={l.callType === "missed" ? "text-red-400" : "text-white"}>
                          {l.contactName}
                        </strong>{" "}
                        · {l.callType} · {l.timeLabel} {l.duration && `(${l.duration})`}
                      </span>
                      <button
                        onClick={() => deleteItem("callLogs", l.id)}
                        className="text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-4">
                  <input
                    className={inputCls}
                    placeholder="Nama Kontak"
                    value={callForm.contactName}
                    onChange={(e) => setCallForm({ ...callForm, contactName: e.target.value })}
                  />
                  <select
                    className={inputCls}
                    value={callForm.callType}
                    onChange={(e) => setCallForm({ ...callForm, callType: e.target.value })}
                  >
                    <option value="missed">Missed Call</option>
                    <option value="incoming">Incoming</option>
                    <option value="outgoing">Outgoing</option>
                  </select>
                  <input
                    className={inputCls}
                    placeholder="Waktu (21:42)"
                    value={callForm.timeLabel}
                    onChange={(e) => setCallForm({ ...callForm, timeLabel: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!callForm.contactName) return;
                      await addItem("callLogs", { ...callForm, order: story.callLogs.length });
                      setCallForm({ contactName: "", phoneLabel: "mobile", callType: "missed", timeLabel: "21:30", duration: "" });
                    }}
                    className="rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white"
                  >
                    + Tambah Log
                  </button>
                </div>
              </SectionCard>

              <SectionCard title="Daftar Kontak (Contacts)">
                <div className="space-y-2">
                  {story.contacts.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs"
                    >
                      <span>
                        <strong className="text-white">{c.name}</strong> ({c.relationship || "-"}) ·{" "}
                        <span className="text-zinc-400">{c.phone}</span>
                      </span>
                      <button
                        onClick={() => deleteItem("contacts", c.id)}
                        className="text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <input
                    className={inputCls}
                    placeholder="Nama Kontak"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="Nomor HP"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="Hubungan (mis: Pacar, Sahabat)"
                    value={contactForm.relationship}
                    onChange={(e) => setContactForm({ ...contactForm, relationship: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="Catatan singkat"
                    value={contactForm.bio}
                    onChange={(e) => setContactForm({ ...contactForm, bio: e.target.value })}
                  />
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    if (!contactForm.name) return;
                    await addItem("contacts", contactForm);
                    setContactForm({ name: "", phone: "+62 812-", relationship: "", bio: "" });
                  }}
                  className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  + Tambah Kontak
                </button>
              </SectionCard>
            </div>
          )}

          {/* TAB 6: X (TWITTER) */}
          {tab === "x" && (
            <div className="space-y-6">
              <SectionCard title="Profil X (Twitter) Karakter">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Display Name">
                    <input
                      className={inputCls}
                      value={story.xDisplayName}
                      onChange={(e) => setStory({ ...story, xDisplayName: e.target.value })}
                    />
                  </Field>
                  <Field label="Handle (@...)">
                    <input
                      className={inputCls}
                      value={story.xHandle}
                      onChange={(e) => setStory({ ...story, xHandle: e.target.value })}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Bio X">
                      <input
                        className={inputCls}
                        value={story.xBio}
                        onChange={(e) => setStory({ ...story, xBio: e.target.value })}
                      />
                    </Field>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Daftar Cuitan (Tweets)">
                <div className="space-y-2">
                  {story.tweets.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-white">
                          {t.authorName} <span className="text-zinc-500">{t.authorHandle} · {t.timeLabel}</span>
                        </p>
                        <p className="mt-1 text-zinc-300">{t.content}</p>
                      </div>
                      <button
                        onClick={() => deleteItem("tweets", t.id)}
                        className="text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-3 border-t border-zinc-800 pt-4">
                  <div className="grid gap-2 sm:grid-cols-3">
                    <input
                      className={inputCls}
                      placeholder={`Nama (default: ${story.xDisplayName})`}
                      value={tweetForm.authorName}
                      onChange={(e) => setTweetForm({ ...tweetForm, authorName: e.target.value })}
                    />
                    <input
                      className={inputCls}
                      placeholder={`Handle (default: ${story.xHandle})`}
                      value={tweetForm.authorHandle}
                      onChange={(e) => setTweetForm({ ...tweetForm, authorHandle: e.target.value })}
                    />
                    <input
                      className={inputCls}
                      placeholder="Waktu (mis: 20m)"
                      value={tweetForm.timeLabel}
                      onChange={(e) => setTweetForm({ ...tweetForm, timeLabel: e.target.value })}
                    />
                  </div>
                  <textarea
                    rows={2}
                    className={inputCls}
                    placeholder="Isi cuitan..."
                    value={tweetForm.content}
                    onChange={(e) => setTweetForm({ ...tweetForm, content: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!tweetForm.content) return;
                      await addItem("tweets", {
                        ...tweetForm,
                        authorName: tweetForm.authorName || story.xDisplayName,
                        authorHandle: tweetForm.authorHandle || story.xHandle,
                        order: story.tweets.length,
                      });
                      setTweetForm({ ...tweetForm, content: "" });
                    }}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    + Tambah Tweet
                  </button>
                </div>
              </SectionCard>
            </div>
          )}

          {/* TAB 7: INSTAGRAM */}
          {tab === "instagram" && (
            <div className="space-y-6">
              <SectionCard title="Profil Instagram Karakter">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Username">
                    <input
                      className={inputCls}
                      value={story.igUsername}
                      onChange={(e) => setStory({ ...story, igUsername: e.target.value })}
                    />
                  </Field>
                  <Field label="Display Name">
                    <input
                      className={inputCls}
                      value={story.igDisplayName}
                      onChange={(e) => setStory({ ...story, igDisplayName: e.target.value })}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Bio Instagram">
                      <input
                        className={inputCls}
                        value={story.igBio}
                        onChange={(e) => setStory({ ...story, igBio: e.target.value })}
                      />
                    </Field>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Postingan Instagram">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {story.igPosts.map((p) => (
                    <div
                      key={p.id}
                      className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                    >
                      <img src={p.imageUrl} alt={p.caption} className="aspect-square w-full object-cover" />
                      <p className="truncate p-2 text-[10px] text-zinc-400">{p.caption}</p>
                      <button
                        onClick={() => deleteItem("igPosts", p.id)}
                        className="absolute top-1.5 right-1.5 rounded-lg bg-black/70 p-1.5 text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-3 border-t border-zinc-800 pt-4">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Field label="URL Foto / Upload">
                      <input
                        className={inputCls}
                        placeholder="https://..."
                        value={igForm.imageUrl}
                        onChange={(e) => setIgForm({ ...igForm, imageUrl: e.target.value })}
                      />
                      <UploadButton
                        label="Upload Foto Post"
                        accept="image/*"
                        onUpload={async (file) => {
                          const url = await uploadFile(file);
                          if (url) setIgForm({ ...igForm, imageUrl: url });
                        }}
                      />
                    </Field>
                    <Field label="Jumlah Likes">
                      <input
                        type="number"
                        className={inputCls}
                        value={igForm.likesCount}
                        onChange={(e) =>
                          setIgForm({ ...igForm, likesCount: Number(e.target.value) })
                        }
                      />
                    </Field>
                  </div>
                  <input
                    className={inputCls}
                    placeholder="Caption..."
                    value={igForm.caption}
                    onChange={(e) => setIgForm({ ...igForm, caption: e.target.value })}
                  />
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      className={inputCls}
                      placeholder="Komentar pertama — username (opsional)"
                      value={igForm.commentUser}
                      onChange={(e) => setIgForm({ ...igForm, commentUser: e.target.value })}
                    />
                    <input
                      className={inputCls}
                      placeholder="Isi komentar (opsional)"
                      value={igForm.commentText}
                      onChange={(e) => setIgForm({ ...igForm, commentText: e.target.value })}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!igForm.imageUrl) return;
                      const comments =
                        igForm.commentUser && igForm.commentText
                          ? [{ username: igForm.commentUser, text: igForm.commentText }]
                          : [];
                      await addItem("igPosts", {
                        imageUrl: igForm.imageUrl,
                        caption: igForm.caption,
                        likesCount: igForm.likesCount,
                        dateLabel: igForm.dateLabel,
                        commentsJson: JSON.stringify(comments),
                        order: story.igPosts.length,
                      });
                      setIgForm({
                        imageUrl: "",
                        caption: "",
                        likesCount: 120,
                        dateLabel: "2 jam yang lalu",
                        commentUser: "",
                        commentText: "",
                      });
                    }}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    + Tambah Post Instagram
                  </button>
                </div>
              </SectionCard>
            </div>
          )}

          {/* TAB 8: VOICE MEMOS */}
          {tab === "voicememos" && (
            <SectionCard title="Voice Memos (Rekaman Suara)">
              <div className="space-y-2">
                {story.voiceMemos.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-white">
                        {m.title} · <span className="text-zinc-400">{m.durationLabel}</span>
                      </p>
                      <p className="mt-1 line-clamp-2 text-zinc-400">{m.transcript}</p>
                    </div>
                    <button
                      onClick={() => deleteItem("voiceMemos", m.id)}
                      className="text-zinc-500 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-3 border-t border-zinc-800 pt-4">
                <div className="grid gap-2 sm:grid-cols-3">
                  <input
                    className={inputCls}
                    placeholder="Judul Rekaman..."
                    value={memoForm.title}
                    onChange={(e) => setMemoForm({ ...memoForm, title: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="Tanggal"
                    value={memoForm.dateLabel}
                    onChange={(e) => setMemoForm({ ...memoForm, dateLabel: e.target.value })}
                  />
                  <input
                    className={inputCls}
                    placeholder="Durasi (00:38)"
                    value={memoForm.durationLabel}
                    onChange={(e) => setMemoForm({ ...memoForm, durationLabel: e.target.value })}
                  />
                </div>
                <textarea
                  rows={3}
                  className={inputCls}
                  placeholder="Transkrip suara (tampil saat user menekan Play)..."
                  value={memoForm.transcript}
                  onChange={(e) => setMemoForm({ ...memoForm, transcript: e.target.value })}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <UploadButton
                    label={memoForm.audioUrl ? "File Audio Terpasang ✓" : "Upload Audio MP3/WAV (Opsional)"}
                    accept="audio/*"
                    onUpload={async (file) => {
                      const url = await uploadFile(file);
                      if (url) setMemoForm({ ...memoForm, audioUrl: url });
                    }}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!memoForm.title) return;
                      await addItem("voiceMemos", { ...memoForm, order: story.voiceMemos.length });
                      setMemoForm({ title: "", dateLabel: "26 Nov 2026", durationLabel: "00:35", audioUrl: "", transcript: "" });
                    }}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    + Tambah Rekaman
                  </button>
                </div>
              </div>
            </SectionCard>
          )}

          {/* TAB 9: CCTV */}
          {tab === "cctv" && (
            <SectionCard title="Kamera CCTV (Monitor Keamanan)">
              <div className="space-y-2.5">
                {(story.cctvCameras || []).map((cam) => (
                  <div
                    key={cam.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                          {cam.cameraCode}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                            cam.status === "OFFLINE"
                              ? "bg-zinc-800 text-zinc-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {cam.status}
                        </span>
                        {cam.isLocked && (
                          <span className="text-[10px] text-amber-400">
                            🔒 PIN: {cam.lockPin}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-bold text-white">{cam.locationName}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-zinc-500">
                        {cam.timestampLabel} · {cam.mediaType.toUpperCase()}
                      </p>
                      {cam.caption && (
                        <p className="mt-1 line-clamp-2 text-zinc-400">{cam.caption}</p>
                      )}
                    </div>
                    <button
                      onClick={() => deleteItem("cctvCameras", cam.id)}
                      className="text-zinc-500 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3 border-t border-zinc-800 pt-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label="Kode Kamera">
                    <input
                      className={inputCls}
                      placeholder="CAM-01"
                      value={cctvForm.cameraCode}
                      onChange={(e) =>
                        setCctvForm({ ...cctvForm, cameraCode: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Status Kamera">
                    <select
                      className={inputCls}
                      value={cctvForm.status}
                      onChange={(e) =>
                        setCctvForm({ ...cctvForm, status: e.target.value })
                      }
                    >
                      <option value="REC">REC (Merekam)</option>
                      <option value="LIVE">LIVE (Langsung)</option>
                      <option value="OFFLINE">OFFLINE (No Signal)</option>
                    </select>
                  </Field>
                  <Field label="Timestamp di Layar CCTV">
                    <input
                      className={inputCls}
                      placeholder="26/11/2026 21:08:14"
                      value={cctvForm.timestampLabel}
                      onChange={(e) =>
                        setCctvForm({ ...cctvForm, timestampLabel: e.target.value })
                      }
                    />
                  </Field>
                </div>

                <Field label="Nama Lokasi Kamera *">
                  <input
                    className={inputCls}
                    placeholder="Contoh: Kopi Senja — Pintu Masuk / Lorong Kos Lt. 2"
                    value={cctvForm.locationName}
                    onChange={(e) =>
                      setCctvForm({ ...cctvForm, locationName: e.target.value })
                    }
                  />
                </Field>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Tipe Media">
                    <select
                      className={inputCls}
                      value={cctvForm.mediaType}
                      onChange={(e) =>
                        setCctvForm({ ...cctvForm, mediaType: e.target.value })
                      }
                    >
                      <option value="image">Foto / Tangkapan CCTV</option>
                      <option value="video">Video Rekaman (MP4/WebM)</option>
                    </select>
                  </Field>
                  <Field label="URL Foto/Video atau Upload">
                    <input
                      className={inputCls}
                      placeholder="https://... atau klik upload di bawah"
                      value={cctvForm.mediaUrl}
                      onChange={(e) =>
                        setCctvForm({ ...cctvForm, mediaUrl: e.target.value })
                      }
                    />
                    <UploadButton
                      label={
                        cctvForm.mediaUrl
                          ? "Media Terpasang ✓"
                          : "Upload Foto / Video (Maks 4MB)"
                      }
                      accept="image/*,video/*"
                      onUpload={async (file) => {
                        const url = await uploadFile(file);
                        if (url) {
                          const isVid = file.type.startsWith("video/");
                          setCctvForm({
                            ...cctvForm,
                            mediaUrl: url,
                            mediaType: isVid ? "video" : "image",
                          });
                        }
                      }}
                    />
                  </Field>
                </div>

                <Field label="Catatan Kejadian / Clue di Bawah Monitor">
                  <textarea
                    rows={2}
                    className={inputCls}
                    placeholder="Contoh: Terlihat seseorang keluar lewat pintu belakang jam 21:25..."
                    value={cctvForm.caption}
                    onChange={(e) =>
                      setCctvForm({ ...cctvForm, caption: e.target.value })
                    }
                  />
                </Field>

                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={cctvForm.nightVision}
                      onChange={(e) =>
                        setCctvForm({ ...cctvForm, nightVision: e.target.checked })
                      }
                    />
                    Aktifkan Efek Night Vision (Hijau CCTV)
                  </label>
                  <label className="flex items-center gap-2 text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={cctvForm.isLocked}
                      onChange={(e) =>
                        setCctvForm({ ...cctvForm, isLocked: e.target.checked })
                      }
                    />
                    Kunci Kamera dengan PIN
                  </label>
                  {cctvForm.isLocked && (
                    <input
                      className="w-32 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white"
                      placeholder="PIN (mis: 2611)"
                      value={cctvForm.lockPin}
                      onChange={(e) =>
                        setCctvForm({ ...cctvForm, lockPin: e.target.value })
                      }
                    />
                  )}
                  <button
                    type="button"
                    onClick={async () => {
                      if (!cctvForm.locationName) return;
                      const nextNum = (story.cctvCameras?.length || 0) + 1;
                      await addItem("cctvCameras", {
                        ...cctvForm,
                        order: story.cctvCameras?.length || 0,
                      });
                      setCctvForm({
                        cameraCode: `CAM-0${nextNum + 1}`,
                        locationName: "",
                        status: "REC",
                        timestampLabel: "26/11/2026 21:15:00",
                        mediaUrl: "",
                        mediaType: "image",
                        nightVision: true,
                        caption: "",
                        isLocked: false,
                        lockPin: "",
                      });
                    }}
                    className="ml-auto rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    + Tambah Kamera CCTV
                  </button>
                </div>
              </div>
            </SectionCard>
          )}
        </div>

        {/* Right Live Preview Column (Desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 flex flex-col items-center">
            <span className="mb-2.5 rounded-full bg-zinc-900 px-3 py-1 text-[11px] font-medium text-zinc-400 ring-1 ring-zinc-800">
              Live Preview iPhone
            </span>
            <IPhoneSimulator story={story} compact />
          </div>
        </aside>
      </div>

      {/* Mobile & Tablet Live Preview Modal */}
      {showMobilePreview && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-md lg:hidden">
          <div className="mb-3 flex w-full max-w-[340px] items-center justify-between">
            <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300 ring-1 ring-zinc-700">
              Live Preview iPhone
            </span>
            <button
              type="button"
              onClick={() => setShowMobilePreview(false)}
              className="flex items-center gap-1 rounded-full bg-zinc-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-700"
            >
              <X className="h-3.5 w-3.5" />
              Tutup
            </button>
          </div>
          <IPhoneSimulator story={story} compact />
        </div>
      )}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white outline-none focus:border-indigo-500";

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
      <h2 className="mb-4 text-sm font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-medium text-zinc-400">{label}</label>
      {children}
    </div>
  );
}

function UploadButton({
  label,
  accept,
  onUpload,
}: {
  label: string;
  accept: string;
  onUpload: (file: File) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <label className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-zinc-300 hover:bg-zinc-800">
      <Upload className="h-3.5 w-3.5" />
      {busy ? "Mengunggah..." : label}
      <input
        type="file"
        accept={accept}
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setBusy(true);
          await onUpload(file);
          setBusy(false);
        }}
      />
    </label>
  );
}
