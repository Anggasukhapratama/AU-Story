"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, Lock, Cctv as CctvIcon, EyeOff } from "@/components/icons";
import type { CctvCameraItem } from "@/types/story";

interface CctvAppProps {
  cameras: CctvCameraItem[];
}

export default function CctvApp({ cameras }: CctvAppProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>({});
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [filterMode, setFilterMode] = useState<"night" | "bw" | "normal">("night");
  const [tick, setTick] = useState(0);

  const activeCam = cameras.find((c) => c.id === selectedId) || null;

  useEffect(() => {
    if (!activeCam) return;
    setFilterMode(activeCam.nightVision ? "night" : "normal");
    const timer = setInterval(() => setTick((t) => (t + 1) % 60), 1000);
    return () => clearInterval(timer);
  }, [activeCam]);

  const getFilterClass = (mode: "night" | "bw" | "normal") => {
    if (mode === "night") {
      return "grayscale contrast-125 brightness-90 sepia hue-rotate-[70deg] saturate-150";
    }
    if (mode === "bw") {
      return "grayscale contrast-125 brightness-95";
    }
    return "";
  };

  if (activeCam) {
    const isLockedNow =
      activeCam.isLocked && activeCam.lockPin && !unlockedIds[activeCam.id];
    const isOffline = activeCam.status === "OFFLINE";

    return (
      <div className="flex h-full flex-col bg-[#06080B] text-zinc-100">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-zinc-800/80 px-3 pt-12 pb-2.5">
          <button
            onClick={() => {
              setSelectedId(null);
              setPinInput("");
              setPinError(false);
            }}
            className="flex items-center gap-0.5 text-emerald-400 active:opacity-60"
          >
            <ChevronLeft className="h-5 w-5 -ml-1" />
            <span className="text-xs font-semibold">Cameras</span>
          </button>

          <span className="font-mono text-[11px] font-bold tracking-wider text-zinc-200">
            {activeCam.cameraCode}
          </span>

          <span
            className={`flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
              isOffline
                ? "bg-zinc-800 text-zinc-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {!isOffline && (
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
            )}
            {activeCam.status}
          </span>
        </div>

        {isLockedNow ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-3 text-sm font-bold text-white">
              Akses Kamera Terkunci
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Masukkan PIN keamanan untuk melihat rekaman {activeCam.cameraCode}.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (pinInput === activeCam.lockPin) {
                  setUnlockedIds((prev) => ({ ...prev, [activeCam.id]: true }));
                  setPinError(false);
                } else {
                  setPinError(true);
                  setPinInput("");
                }
              }}
              className="mt-4 w-full max-w-[200px] space-y-2"
            >
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                placeholder="PIN Kamera..."
                className={`w-full rounded-xl border bg-zinc-900 px-3 py-2 text-center font-mono text-sm tracking-widest text-white outline-none ${
                  pinError ? "border-red-500" : "border-zinc-700"
                }`}
              />
              {pinError && (
                <p className="text-[11px] text-red-400">PIN salah! Akses ditolak.</p>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-600 py-2 text-xs font-semibold text-white"
              >
                Buka Kamera
              </button>
            </form>
          </div>
        ) : (
          <div className="ios-scroll flex-1 overflow-y-auto px-3 py-3 pb-12">
            {/* CCTV Monitor Feed */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-800 bg-black shadow-lg">
              {isOffline || !activeCam.mediaUrl ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle,#18181b_0%,#050507_100%)] text-center">
                  <EyeOff className="h-8 w-8 text-zinc-600" />
                  <p className="mt-2 font-mono text-xs font-bold tracking-[0.2em] text-zinc-400">
                    NO SIGNAL
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-zinc-600">
                    CONNECTION LOST · {activeCam.cameraCode}
                  </p>
                </div>
              ) : activeCam.mediaType === "video" ? (
                <video
                  src={activeCam.mediaUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className={`h-full w-full object-cover ${getFilterClass(filterMode)}`}
                />
              ) : (
                <img
                  src={activeCam.mediaUrl}
                  alt={activeCam.locationName}
                  className={`h-full w-full object-cover ${getFilterClass(filterMode)}`}
                />
              )}

              {/* Scanline Overlay */}
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 1px, transparent 1px, transparent 3px)",
                }}
              />

              {/* Corner Brackets */}
              <div className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-white/60" />
              <div className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-white/60" />
              <div className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-white/60" />
              <div className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-2 border-r-2 border-white/60" />

              {/* HUD Top Left */}
              <div className="pointer-events-none absolute top-3.5 left-4 flex items-center gap-1.5 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                {!isOffline && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-red-500 ${
                      tick % 2 === 0 ? "opacity-100" : "opacity-25"
                    }`}
                  />
                )}
                <span>{activeCam.cameraCode}</span>
              </div>

              {/* HUD Bottom Timestamp */}
              <div className="pointer-events-none absolute right-4 bottom-3.5 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-emerald-300">
                {activeCam.timestampLabel}
              </div>
            </div>

            {/* Filter Mode Switcher */}
            {!isOffline && activeCam.mediaUrl && (
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Mode Lensa:
                </span>
                <div className="flex gap-1.5">
                  {(
                    [
                      { id: "night", label: "Night Vision" },
                      { id: "bw", label: "B&W" },
                      { id: "normal", label: "Normal" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setFilterMode(m.id)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
                        filterMode === m.id
                          ? "bg-emerald-600 text-white"
                          : "bg-zinc-900 text-zinc-400"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Location & Incident Log */}
            <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                Lokasi Kamera
              </p>
              <h3 className="mt-0.5 text-sm font-bold text-white">
                {activeCam.locationName}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-zinc-400">
                Waktu Rekaman: {activeCam.timestampLabel}
              </p>

              {activeCam.caption && (
                <div className="mt-3 border-t border-zinc-800 pt-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Catatan Kejadian
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-zinc-200">
                    {activeCam.caption}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-[#06080B] text-zinc-100">
      {/* Header */}
      <div className="border-b border-zinc-800/80 px-4 pt-12 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CctvIcon className="h-5 w-5 text-emerald-400" />
            <h1 className="text-xl font-bold tracking-tight text-white">
              CCTV Monitor
            </h1>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            ONLINE
          </span>
        </div>
        <p className="mt-1 font-mono text-[11px] text-zinc-500">
          {cameras.length} kamera terhubung · Ketuk untuk memantau
        </p>
      </div>

      {/* Camera List */}
      <div className="ios-scroll flex-1 space-y-3 overflow-y-auto p-3.5 pb-12">
        {cameras.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-500">
            <CctvIcon className="h-8 w-8 opacity-40" />
            <p className="mt-2 text-xs">Belum ada kamera CCTV terhubung.</p>
          </div>
        ) : (
          cameras.map((cam) => {
            const isOffline = cam.status === "OFFLINE";
            const isLocked = cam.isLocked && Boolean(cam.lockPin) && !unlockedIds[cam.id];
            return (
              <button
                key={cam.id}
                onClick={() => setSelectedId(cam.id)}
                className="group w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 text-left transition active:scale-[0.98]"
              >
                <div className="relative h-32 w-full bg-black">
                  {isLocked ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-950 text-zinc-400">
                      <Lock className="h-5 w-5 text-emerald-400" />
                      <span className="mt-1 font-mono text-[10px] uppercase tracking-widest">
                        TERKUNCI · PIN
                      </span>
                    </div>
                  ) : isOffline || !cam.mediaUrl ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-950 text-zinc-500">
                      <EyeOff className="h-5 w-5" />
                      <span className="mt-1 font-mono text-[10px] tracking-widest">
                        NO SIGNAL
                      </span>
                    </div>
                  ) : cam.mediaType === "video" ? (
                    <video
                      src={cam.mediaUrl}
                      muted
                      playsInline
                      className={`h-full w-full object-cover ${
                        cam.nightVision ? getFilterClass("night") : ""
                      }`}
                    />
                  ) : (
                    <img
                      src={cam.mediaUrl}
                      alt={cam.locationName}
                      className={`h-full w-full object-cover ${
                        cam.nightVision ? getFilterClass("night") : ""
                      }`}
                    />
                  )}

                  {/* Badges */}
                  <div className="absolute top-2 left-2 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    {cam.cameraCode}
                  </div>
                  <div
                    className={`absolute top-2 right-2 flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      isOffline
                        ? "bg-zinc-900/90 text-zinc-400"
                        : "bg-red-600/85 text-white"
                    }`}
                  >
                    {!isOffline && (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    )}
                    {cam.status}
                  </div>
                  <div className="absolute right-2 bottom-2 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
                    {cam.timestampLabel}
                  </div>
                </div>

                <div className="px-3 py-2.5">
                  <h3 className="truncate text-xs font-bold text-white">
                    {cam.locationName}
                  </h3>
                  {cam.caption && (
                    <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                      {cam.caption}
                    </p>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
