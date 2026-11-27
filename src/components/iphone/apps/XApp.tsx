"use client";

import React from "react";
import { Heart, MessageCircle, Repeat2, Share } from "@/components/icons";
import type { FullStory } from "@/types/story";

interface XAppProps {
  story: FullStory;
}

export default function XApp({ story }: XAppProps) {
  return (
    <div className="flex h-full flex-col bg-black text-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 pt-12 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-800 text-xs font-bold">
            {story.xDisplayName.slice(0, 1).toUpperCase()}
          </div>
          <span className="text-sm font-bold">{story.xDisplayName}</span>
        </div>
        <span className="text-lg font-black tracking-tighter">𝕏</span>
      </div>

      <div className="ios-scroll flex-1 overflow-y-auto pb-10">
        {/* Profile Header */}
        <div className="border-b border-zinc-800">
          <div className="h-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-zinc-900" />
          <div className="px-4 pb-4">
            <div className="-mt-8 flex items-end justify-between">
              {story.xAvatar ? (
                <img
                  src={story.xAvatar}
                  alt={story.xDisplayName}
                  className="h-16 w-16 rounded-full border-4 border-black object-cover"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-black bg-zinc-800 text-xl font-bold">
                  {story.xDisplayName.slice(0, 2).toUpperCase()}
                </div>
              )}
              <span className="rounded-full border border-zinc-700 px-3 py-1 text-xs font-semibold text-zinc-200">
                Profile
              </span>
            </div>
            <h2 className="mt-2 text-base font-bold">{story.xDisplayName}</h2>
            <p className="text-xs text-zinc-500">{story.xHandle}</p>
            {story.xBio && (
              <p className="mt-2 text-xs leading-relaxed text-zinc-200">
                {story.xBio}
              </p>
            )}
            <div className="mt-2.5 flex gap-4 text-xs">
              <span>
                <strong className="text-white">{story.xFollowing}</strong>{" "}
                <span className="text-zinc-500">Following</span>
              </span>
              <span>
                <strong className="text-white">{story.xFollowers}</strong>{" "}
                <span className="text-zinc-500">Followers</span>
              </span>
            </div>
          </div>
        </div>

        {/* Tweets */}
        <div className="divide-y divide-zinc-800">
          {story.tweets.length === 0 ? (
            <p className="py-12 text-center text-xs text-zinc-500">
              Belum ada cuitan.
            </p>
          ) : (
            story.tweets.map((tweet) => (
              <div key={tweet.id} className="flex gap-3 px-4 py-3.5">
                {tweet.authorAvatar ? (
                  <img
                    src={tweet.authorAvatar}
                    alt={tweet.authorName}
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs font-bold">
                    {tweet.authorName.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="truncate font-bold text-white">
                      {tweet.authorName}
                    </span>
                    <span className="truncate text-zinc-500">
                      {tweet.authorHandle}
                    </span>
                    <span className="text-zinc-500">· {tweet.timeLabel}</span>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-[13px] leading-snug text-zinc-100">
                    {tweet.content}
                  </p>
                  {tweet.imageUrl && (
                    <img
                      src={tweet.imageUrl}
                      alt="tweet media"
                      className="mt-2 max-h-48 w-full rounded-xl border border-zinc-800 object-cover"
                    />
                  )}
                  <div className="mt-2.5 flex items-center justify-between pr-4 text-zinc-500">
                    <span className="flex items-center gap-1 text-[11px]">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {tweet.repliesCount}
                    </span>
                    <span className="flex items-center gap-1 text-[11px]">
                      <Repeat2 className="h-3.5 w-3.5" />
                      {tweet.retweetsCount}
                    </span>
                    <span className="flex items-center gap-1 text-[11px]">
                      <Heart className="h-3.5 w-3.5" />
                      {tweet.likesCount}
                    </span>
                    <Share className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
