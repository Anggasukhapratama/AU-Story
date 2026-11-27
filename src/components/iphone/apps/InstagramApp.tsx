"use client";

import React, { useState } from "react";
import { ChevronLeft, Heart, MessageCircle, Send, Bookmark, Grid3X3 } from "@/components/icons";
import type { FullStory, IgComment, IgPostItem } from "@/types/story";

interface InstagramAppProps {
  story: FullStory;
}

function parseComments(json: string): IgComment[] {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function InstagramApp({ story }: InstagramAppProps) {
  const [selectedPost, setSelectedPost] = useState<IgPostItem | null>(null);

  if (selectedPost) {
    const comments = parseComments(selectedPost.commentsJson);
    return (
      <div className="flex h-full flex-col bg-white text-zinc-900">
        <div className="flex items-center gap-3 border-b border-zinc-200 px-3 pt-12 pb-2.5">
          <button onClick={() => setSelectedPost(null)} className="p-1">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              {story.igUsername}
            </p>
            <p className="text-sm font-bold leading-tight">Posts</p>
          </div>
        </div>

        <div className="ios-scroll flex-1 overflow-y-auto pb-10">
          <div className="flex items-center gap-2.5 px-3 py-2.5">
            {story.igAvatar ? (
              <img
                src={story.igAvatar}
                alt={story.igUsername}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-[10px] font-bold">
                  {story.igUsername.slice(0, 2).toUpperCase()}
                </div>
              </div>
            )}
            <span className="text-xs font-semibold">{story.igUsername}</span>
          </div>

          <img
            src={selectedPost.imageUrl}
            alt={selectedPost.caption}
            className="aspect-square w-full object-cover bg-zinc-100"
          />

          <div className="px-3.5 pt-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                <MessageCircle className="h-5 w-5" />
                <Send className="h-5 w-5" />
              </div>
              <Bookmark className="h-5 w-5" />
            </div>

            <p className="mt-2 text-xs font-semibold">
              {selectedPost.likesCount.toLocaleString("id-ID")} likes
            </p>
            {selectedPost.caption && (
              <p className="mt-1 text-xs leading-relaxed">
                <span className="font-semibold">{story.igUsername}</span>{" "}
                {selectedPost.caption}
              </p>
            )}

            {comments.length > 0 && (
              <div className="mt-3 space-y-1.5 border-t border-zinc-100 pt-2.5">
                {comments.map((c, idx) => (
                  <p key={idx} className="text-xs">
                    <span className="font-semibold">{c.username}</span> {c.text}
                  </p>
                ))}
              </div>
            )}

            <p className="mt-2 text-[10px] uppercase text-zinc-400">
              {selectedPost.dateLabel}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-white text-zinc-900">
      <div className="border-b border-zinc-200 px-4 pt-12 pb-3">
        <h1 className="text-base font-bold">{story.igUsername}</h1>
      </div>

      <div className="ios-scroll flex-1 overflow-y-auto pb-10">
        {/* Profile Header */}
        <div className="px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {story.igAvatar ? (
              <img
                src={story.igAvatar}
                alt={story.igUsername}
                className="h-18 w-18 rounded-full border-2 border-pink-500 object-cover p-0.5"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-[2.5px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-lg font-bold text-zinc-800">
                  {story.igDisplayName.slice(0, 2).toUpperCase()}
                </div>
              </div>
            )}
            <div className="grid flex-1 grid-cols-3 text-center">
              <div>
                <p className="text-sm font-bold">{story.igPosts.length}</p>
                <p className="text-[11px] text-zinc-500">Posts</p>
              </div>
              <div>
                <p className="text-sm font-bold">{story.igFollowers}</p>
                <p className="text-[11px] text-zinc-500">Followers</p>
              </div>
              <div>
                <p className="text-sm font-bold">{story.igFollowing}</p>
                <p className="text-[11px] text-zinc-500">Following</p>
              </div>
            </div>
          </div>

          <div className="mt-3">
            <p className="text-xs font-bold">{story.igDisplayName}</p>
            {story.igBio && (
              <p className="mt-0.5 whitespace-pre-wrap text-xs text-zinc-700">
                {story.igBio}
              </p>
            )}
          </div>
        </div>

        {/* Grid Divider */}
        <div className="flex justify-center border-y border-zinc-200 py-2">
          <Grid3X3 className="h-4 w-4 text-zinc-900" />
        </div>

        {/* Posts Grid */}
        {story.igPosts.length === 0 ? (
          <p className="py-12 text-center text-xs text-zinc-400">
            Belum ada postingan.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-0.5">
            {story.igPosts.map((post) => (
              <button
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="aspect-square overflow-hidden bg-zinc-100"
              >
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
