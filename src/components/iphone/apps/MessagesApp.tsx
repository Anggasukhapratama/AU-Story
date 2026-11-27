"use client";

import React, { useState } from "react";
import { ChevronLeft, Search, Video, Phone, Plus, ArrowUp } from "@/components/icons";
import type { ChatThreadItem } from "@/types/story";

interface MessagesAppProps {
  chats: ChatThreadItem[];
  ownerName: string;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function MessagesApp({ chats }: MessagesAppProps) {
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const activeThread = chats.find((c) => c.id === selectedThreadId) || null;

  if (activeThread) {
    return (
      <div className="flex h-full flex-col bg-white text-zinc-900">
        {/* iMessage Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/90 px-3 pt-12 pb-2.5 backdrop-blur-md">
          <button
            onClick={() => setSelectedThreadId(null)}
            className="flex items-center gap-0.5 text-[#007AFF] active:opacity-60"
          >
            <ChevronLeft className="h-6 w-6 -ml-1" />
            <span className="text-[15px]">Messages</span>
          </button>

          <div className="flex flex-col items-center">
            {activeThread.avatar ? (
              <img
                src={activeThread.avatar}
                alt={activeThread.name}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-zinc-400 to-zinc-600 text-xs font-semibold text-white">
                {getInitials(activeThread.name)}
              </div>
            )}
            <span className="mt-0.5 text-[11px] font-medium text-zinc-900">
              {activeThread.name}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[#007AFF]">
            <Video className="h-5 w-5 opacity-60" />
            <Phone className="h-4 w-4 opacity-60" />
          </div>
        </div>

        {/* Messages Body */}
        <div className="ios-scroll flex-1 space-y-2 overflow-y-auto px-3.5 py-3">
          {activeThread.messages.length === 0 && (
            <p className="py-12 text-center text-xs text-zinc-400">
              Belum ada pesan di obrolan ini.
            </p>
          )}
          {activeThread.messages.map((msg, idx) => {
            const isLastOwn =
              msg.isFromOwner && idx === activeThread.messages.length - 1;
            return (
              <div key={msg.id} className="space-y-1">
                {msg.dateDivider && (
                  <div className="py-2 text-center text-[11px] font-medium text-zinc-400">
                    {msg.dateDivider}
                  </div>
                )}
                <div
                  className={`flex flex-col ${
                    msg.isFromOwner ? "items-end" : "items-start"
                  }`}
                >
                  {activeThread.isGroup && !msg.isFromOwner && (
                    <span className="mb-0.5 ml-2 text-[10px] text-zinc-500">
                      {msg.senderName}
                    </span>
                  )}

                  {msg.imageUrl && (
                    <img
                      src={msg.imageUrl}
                      alt="attachment"
                      className="mb-1 max-w-[72%] rounded-2xl border border-zinc-200 object-cover"
                    />
                  )}

                  {msg.text && (
                    <div
                      className={`max-w-[78%] rounded-[18px] px-3.5 py-2 text-[14px] leading-snug ${
                        msg.isFromOwner
                          ? "rounded-br-[5px] bg-[#007AFF] text-white"
                          : "rounded-bl-[5px] bg-[#E9E9EB] text-zinc-900"
                      }`}
                    >
                      <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                    </div>
                  )}

                  <span className="mt-0.5 px-1 text-[10px] text-zinc-400">
                    {msg.timeLabel}
                    {isLastOwn ? " · Delivered" : ""}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Decorative iMessage Input Bar */}
        <div className="flex items-center gap-2 border-t border-zinc-200 bg-white px-3 pt-2 pb-7">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-200 text-zinc-500">
            <Plus className="h-4 w-4" />
          </div>
          <div className="flex flex-1 items-center justify-between rounded-full border border-zinc-300 px-3 py-1.5 text-xs text-zinc-400">
            <span>iMessage</span>
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#007AFF]/40 text-white">
              <ArrowUp className="h-3 w-3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filtered = chats.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex h-full flex-col bg-white text-zinc-900">
      <div className="px-4 pt-12 pb-2">
        <div className="flex items-center justify-between">
          <span className="text-[15px] text-[#007AFF]">Edit</span>
          <span className="text-[11px] font-medium text-zinc-400">iMessage</span>
        </div>
        <h1 className="mt-1 text-[28px] font-bold tracking-tight">Messages</h1>
        <div className="mt-2 flex items-center gap-2 rounded-xl bg-zinc-100 px-3 py-1.5 text-zinc-500">
          <Search className="h-4 w-4" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
          />
        </div>
      </div>

      <div className="ios-scroll flex-1 divide-y divide-zinc-100 overflow-y-auto px-4 pb-8">
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-zinc-400">
            Tidak ada percakapan.
          </p>
        )}
        {filtered.map((thread) => {
          const lastMsg = thread.messages[thread.messages.length - 1];
          return (
            <button
              key={thread.id}
              onClick={() => setSelectedThreadId(thread.id)}
              className="flex w-full items-center gap-3 py-3 text-left transition active:bg-zinc-50"
            >
              <div className="relative flex items-center">
                {thread.unreadCount > 0 && (
                  <span className="mr-1.5 h-2.5 w-2.5 rounded-full bg-[#007AFF]" />
                )}
                {thread.avatar ? (
                  <img
                    src={thread.avatar}
                    alt={thread.name}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-zinc-400 to-zinc-600 text-sm font-semibold text-white">
                    {getInitials(thread.name)}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[15px] font-semibold text-zinc-900">
                    {thread.name}
                  </span>
                  <span className="shrink-0 text-xs text-zinc-400">
                    {thread.lastTimeLabel}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-2 text-[13px] leading-tight text-zinc-500">
                  {lastMsg
                    ? lastMsg.text || "📷 Photo"
                    : "Belum ada pesan"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
