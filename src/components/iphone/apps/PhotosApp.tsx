"use client";

import React, { useState } from "react";
import { Lock, X, Heart, EyeOff } from "@/components/icons";
import type { PhotoItem } from "@/types/story";

interface PhotosAppProps {
  photos: PhotoItem[];
  hiddenAlbumPin: string;
}

export default function PhotosApp({ photos, hiddenAlbumPin }: PhotosAppProps) {
  const [album, setAlbum] = useState<"Recents" | "Favorites" | "Hidden">("Recents");
  const [hiddenUnlocked, setHiddenUnlocked] = useState(!hiddenAlbumPin);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  const visiblePhotos = photos.filter((p) => {
    if (album === "Recents") return p.album !== "Hidden";
    return p.album === album;
  });

  const handleUnlockHidden = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === hiddenAlbumPin) {
      setHiddenUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPinInput("");
    }
  };

  return (
    <div className="relative flex h-full flex-col bg-white text-zinc-900">
      {/* Header */}
      <div className="border-b border-zinc-200 px-4 pt-12 pb-3">
        <h1 className="text-[26px] font-bold tracking-tight">Photos</h1>
        <div className="mt-2.5 flex gap-2">
          {(["Recents", "Favorites", "Hidden"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setAlbum(tab)}
              className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition ${
                album === tab
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              {tab === "Favorites" && <Heart className="h-3 w-3" />}
              {tab === "Hidden" && <EyeOff className="h-3 w-3" />}
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="ios-scroll flex-1 overflow-y-auto p-1 pb-10">
        {album === "Hidden" && !hiddenUnlocked ? (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-700">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-3 text-base font-semibold">Album Hidden Terkunci</h2>
            <p className="mt-1 text-xs text-zinc-500">
              Masukkan PIN untuk melihat foto tersembunyi.
            </p>
            <form onSubmit={handleUnlockHidden} className="mt-4 w-full max-w-[200px] space-y-2">
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                placeholder="Masukkan PIN..."
                className={`w-full rounded-xl border px-3 py-2 text-center text-sm tracking-widest outline-none ${
                  pinError ? "border-red-500 bg-red-50" : "border-zinc-300"
                }`}
              />
              {pinError && (
                <p className="text-[11px] text-red-500">PIN salah, coba cek clue di chat!</p>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#007AFF] py-2 text-xs font-semibold text-white"
              >
                Buka Album
              </button>
            </form>
          </div>
        ) : visiblePhotos.length === 0 ? (
          <p className="py-16 text-center text-sm text-zinc-400">
            Belum ada foto di album {album}.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-0.5">
            {visiblePhotos.map((photo) => (
              <button
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="aspect-square overflow-hidden bg-zinc-100"
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.caption || "Photo"}
                  className="h-full w-full object-cover transition hover:scale-105"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div className="absolute inset-0 z-30 flex flex-col bg-black text-white">
          <div className="flex items-center justify-between px-4 pt-12 pb-3">
            <span className="text-xs text-zinc-300">{selectedPhoto.dateLabel}</span>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="rounded-full bg-white/15 p-1.5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-hidden px-2">
            <img
              src={selectedPhoto.imageUrl}
              alt={selectedPhoto.caption}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
          </div>
          {selectedPhoto.caption && (
            <div className="bg-zinc-900/90 px-4 pt-3 pb-9 text-center text-xs leading-relaxed text-zinc-200">
              {selectedPhoto.caption}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
