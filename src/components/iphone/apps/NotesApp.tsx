"use client";

import React, { useState } from "react";
import { ChevronLeft, Lock } from "@/components/icons";
import type { NoteItem } from "@/types/story";

interface NotesAppProps {
  notes: NoteItem[];
}

export default function NotesApp({ notes }: NotesAppProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>({});
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);

  const activeNote = notes.find((n) => n.id === selectedId) || null;

  if (activeNote) {
    const isLockedNow =
      activeNote.isLocked && activeNote.lockPin && !unlockedIds[activeNote.id];

    return (
      <div className="flex h-full flex-col bg-[#FBFBF9] text-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-200/80 px-3 pt-12 pb-2.5">
          <button
            onClick={() => {
              setSelectedId(null);
              setPinInput("");
              setPinError(false);
            }}
            className="flex items-center gap-0.5 text-[#E5A000]"
          >
            <ChevronLeft className="h-5 w-5 -ml-1" />
            <span className="text-[15px] font-medium">Notes</span>
          </button>
          <span className="text-[11px] text-zinc-400">{activeNote.dateLabel}</span>
        </div>

        {isLockedNow ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-3 text-base font-semibold">Catatan Terkunci</h2>
            <p className="mt-1 text-xs text-zinc-500">
              Masukkan PIN untuk membuka catatan ini.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (pinInput === activeNote.lockPin) {
                  setUnlockedIds((prev) => ({ ...prev, [activeNote.id]: true }));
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
                placeholder="PIN..."
                className={`w-full rounded-xl border px-3 py-2 text-center text-sm tracking-widest outline-none ${
                  pinError ? "border-red-500 bg-red-50" : "border-zinc-300 bg-white"
                }`}
              />
              {pinError && (
                <p className="text-[11px] text-red-500">PIN salah!</p>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#E5A000] py-2 text-xs font-semibold text-white"
              >
                Buka Catatan
              </button>
            </form>
          </div>
        ) : (
          <div className="ios-scroll flex-1 overflow-y-auto px-5 py-4 pb-10">
            <h2 className="text-xl font-bold text-zinc-900">{activeNote.title}</h2>
            <p className="mt-3 whitespace-pre-wrap text-[14px] leading-relaxed text-zinc-700">
              {activeNote.content}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-[#F2F2F7] text-zinc-900">
      <div className="px-4 pt-12 pb-3">
        <span className="text-xs font-medium text-[#E5A000]">Folders</span>
        <h1 className="mt-0.5 text-[28px] font-bold tracking-tight">Notes</h1>
      </div>

      <div className="ios-scroll flex-1 overflow-y-auto px-4 pb-10">
        {notes.length === 0 ? (
          <p className="py-12 text-center text-sm text-zinc-400">Belum ada catatan.</p>
        ) : (
          <div className="overflow-hidden rounded-2xl bg-white shadow-xs divide-y divide-zinc-100">
            {notes.map((note) => (
              <button
                key={note.id}
                onClick={() => setSelectedId(note.id)}
                className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left active:bg-zinc-50"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    {note.isLocked && <Lock className="h-3.5 w-3.5 text-amber-500" />}
                    <h3 className="truncate text-[15px] font-semibold text-zinc-900">
                      {note.title}
                    </h3>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-zinc-500">
                    {note.isLocked && note.lockPin && !unlockedIds[note.id]
                      ? "Terkunci · Ketuk untuk membuka"
                      : note.content}
                  </p>
                  <span className="mt-1 block text-[10px] text-zinc-400">
                    {note.dateLabel}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
