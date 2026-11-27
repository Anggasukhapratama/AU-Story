"use client";

import React, { useRef, useState } from "react";
import { Play, Pause, Mic } from "@/components/icons";
import type { VoiceMemoItem } from "@/types/story";

interface VoiceMemosAppProps {
  memos: VoiceMemoItem[];
}

export default function VoiceMemosApp({ memos }: VoiceMemosAppProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = (memo: VoiceMemoItem) => {
    if (playingId === memo.id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    if (memo.audioUrl) {
      const audio = new Audio(memo.audioUrl);
      audioRef.current = audio;
      audio.onended = () => setPlayingId(null);
      audio.play().catch(() => {});
    }
    setPlayingId(memo.id);
  };

  return (
    <div className="flex h-full flex-col bg-black text-white">
      <div className="border-b border-zinc-800 px-4 pt-12 pb-3">
        <h1 className="text-[26px] font-bold tracking-tight">All Recordings</h1>
      </div>

      <div className="ios-scroll flex-1 divide-y divide-zinc-800 overflow-y-auto px-4 pb-16">
        {memos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-500">
            <Mic className="h-8 w-8 opacity-40" />
            <p className="mt-2 text-xs">Belum ada rekaman suara.</p>
          </div>
        ) : (
          memos.map((memo) => {
            const isPlaying = playingId === memo.id;
            return (
              <div key={memo.id} className="py-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15px] font-semibold text-white">
                      {memo.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      {memo.dateLabel} · {memo.durationLabel}
                    </p>
                  </div>
                  <button
                    onClick={() => togglePlay(memo)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-500 text-white active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-white" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-0.5 fill-white" />
                    )}
                  </button>
                </div>

                {/* Animated waveform + transcript */}
                {isPlaying && (
                  <div className="mt-3 rounded-xl bg-zinc-900 p-3">
                    <div className="flex h-7 items-center justify-center gap-1">
                      {[14, 24, 18, 28, 12, 22, 26, 16, 24, 20, 14, 26, 18, 12, 22].map(
                        (h, i) => (
                          <span
                            key={i}
                            className="w-1 animate-pulse rounded-full bg-red-500"
                            style={{
                              height: `${h}px`,
                              animationDelay: `${i * 75}ms`,
                            }}
                          />
                        )
                      )}
                    </div>
                    {memo.transcript && (
                      <p className="mt-3 whitespace-pre-wrap text-xs italic leading-relaxed text-zinc-300">
                        &ldquo;{memo.transcript}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
