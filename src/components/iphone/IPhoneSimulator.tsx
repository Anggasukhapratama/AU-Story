"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Wifi,
  Signal,
  Flashlight,
  Camera,
  Delete,
  HelpCircle,
  MessageCircle,
  Phone,
  Image as ImageIcon,
  FileText,
  Mic,
  Instagram,
  Power,
  Cctv,
} from "@/components/icons";
import type { FullStory } from "@/types/story";
import { getWallpaperStyle } from "@/lib/wallpapers";
import MessagesApp from "./apps/MessagesApp";
import PhotosApp from "./apps/PhotosApp";
import NotesApp from "./apps/NotesApp";
import PhoneApp from "./apps/PhoneApp";
import XApp from "./apps/XApp";
import InstagramApp from "./apps/InstagramApp";
import VoiceMemosApp from "./apps/VoiceMemosApp";
import CctvApp from "./apps/CctvApp";

type ScreenMode = "locked" | "passcode" | "home";
type AppId = "messages" | "photos" | "notes" | "phone" | "x" | "instagram" | "voicememos" | "cctv";

interface IPhoneSimulatorProps {
  story: FullStory;
  compact?: boolean;
}

const KEYPAD_LETTERS: Record<string, string> = {
  "1": "",
  "2": "ABC",
  "3": "DEF",
  "4": "GHI",
  "5": "JKL",
  "6": "MNO",
  "7": "PQRS",
  "8": "TUV",
  "9": "WXYZ",
  "0": "",
};

export default function IPhoneSimulator({ story, compact = false }: IPhoneSimulatorProps) {
  const [screen, setScreen] = useState<ScreenMode>("locked");
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [pin, setPin] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [showClue, setShowClue] = useState(false);

  const pinLen = story.passcodeLength === 6 ? 6 : 4;
  const totalUnreadMessages = story.chats.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
  const missedCalls = story.callLogs.filter((c) => c.callType === "missed").length;

  const isLightStatus =
    activeApp === "messages" ||
    activeApp === "photos" ||
    activeApp === "notes" ||
    activeApp === "phone" ||
    activeApp === "instagram";

  const handleUnlockTrigger = () => {
    if (!story.passcodeEnabled || !story.passcode) {
      setScreen("home");
    } else {
      setPin("");
      setScreen("passcode");
    }
  };

  const handleDigit = (digit: string) => {
    if (pin.length >= pinLen) return;
    const nextPin = pin + digit;
    setPin(nextPin);

    if (nextPin.length === pinLen) {
      if (nextPin === story.passcode) {
        setTimeout(() => {
          setPin("");
          setShowClue(false);
          setScreen("home");
        }, 160);
      } else {
        setShakeKey((k) => k + 1);
        setTimeout(() => setPin(""), 420);
      }
    }
  };

  const handleLockPhone = () => {
    setActiveApp(null);
    setPin("");
    setShowClue(false);
    setScreen("locked");
  };

  const renderNotifIcon = (appName: string) => {
    switch (appName) {
      case "Phone":
        return (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white">
            <Phone className="h-3.5 w-3.5" />
          </div>
        );
      case "Instagram":
        return (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 text-white">
            <Instagram className="h-3.5 w-3.5" />
          </div>
        );
      case "X":
        return (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-black text-xs font-black text-white">
            𝕏
          </div>
        );
      case "Notes":
        return (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400 text-white">
            <FileText className="h-3.5 w-3.5" />
          </div>
        );
      default:
        return (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-green-500 text-white">
            <MessageCircle className="h-3.5 w-3.5 fill-white" />
          </div>
        );
    }
  };

  const phoneContainerClass = compact
    ? "relative mx-auto h-[620px] w-[310px] max-w-full sm:h-[700px] sm:w-[340px] overflow-hidden rounded-[44px] sm:rounded-[48px] border-[7px] sm:border-[8px] border-zinc-800 bg-black shadow-2xl ring-1 ring-white/15 select-none"
    : "relative mx-auto h-full max-h-[820px] w-full max-w-[385px] overflow-hidden rounded-[46px] sm:rounded-[52px] border-[8px] sm:border-[9px] border-zinc-800 bg-black shadow-[0_20px_70px_rgba(0,0,0,0.8)] ring-2 ring-zinc-600/40 select-none";

  return (
    <div className={compact ? "relative mx-auto w-fit" : "relative mx-auto flex h-full w-full max-w-[385px] items-center justify-center"}>
      {/* Realistic Side Hardware Buttons */}
      <div className="pointer-events-none absolute -left-[3px] top-24 z-0 h-7 w-[3px] rounded-l-sm bg-zinc-600" />
      <div className="pointer-events-none absolute -left-[3px] top-36 z-0 h-12 w-[3px] rounded-l-sm bg-zinc-600" />
      <div className="pointer-events-none absolute -left-[3px] top-52 z-0 h-12 w-[3px] rounded-l-sm bg-zinc-600" />
      <div className="pointer-events-none absolute -right-[3px] top-36 z-0 h-16 w-[3px] rounded-r-sm bg-zinc-600" />

      <div className={phoneContainerClass}>
      {/* Status Bar & Dynamic Island */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 pt-3 text-[12px] font-semibold ${
          isLightStatus ? "text-zinc-900" : "text-white"
        }`}
      >
        <span className="w-12">{story.statusTime}</span>
        <div className="h-[24px] w-[92px] rounded-full bg-black shadow-inner" />
        <div className="flex w-16 items-center justify-end gap-1.5">
          <Signal className="h-3.5 w-3.5" />
          <Wifi className="h-3.5 w-3.5" />
          <div className="flex items-center gap-0.5">
            <div
              className={`relative flex h-3 w-5 items-center rounded-[3px] border p-[1px] ${
                isLightStatus ? "border-zinc-900/60" : "border-white/70"
              }`}
            >
              <div
                className={`h-full rounded-[1.5px] ${
                  story.batteryLevel <= 20
                    ? "bg-red-500"
                    : isLightStatus
                    ? "bg-zinc-900"
                    : "bg-white"
                }`}
                style={{ width: `${Math.max(10, Math.min(100, story.batteryLevel))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* LOCK SCREEN */}
      <AnimatePresence mode="wait">
        {screen === "locked" && (
          <motion.div
            key="locked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.25 }}
            style={getWallpaperStyle(story.lockWallpaper)}
            className="relative flex h-full flex-col justify-between px-5 pt-16 pb-7 text-white"
          >
            <div className="pointer-events-none absolute inset-0 bg-black/20" />

            {/* Clock & Date */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <Lock className="mb-1.5 h-4 w-4 text-white/85" />
              <p className="text-[15px] font-medium tracking-wide text-white/90 drop-shadow">
                {story.statusDate}
              </p>
              <h1 className="mt-0.5 text-[58px] sm:text-[72px] font-bold leading-none tracking-tight text-white drop-shadow-md">
                {story.statusTime}
              </h1>
            </div>

            {/* Lock Screen Notifications */}
            <div className="ios-scroll relative z-10 my-4 flex-1 space-y-2.5 overflow-y-auto pt-4">
              {story.lockNotifications.map((n) => (
                <button
                  key={n.id}
                  onClick={handleUnlockTrigger}
                  className="flex w-full items-start gap-3 rounded-2xl bg-white/18 p-3 text-left backdrop-blur-xl ring-1 ring-white/15 transition active:scale-[0.98]"
                >
                  {renderNotifIcon(n.appName)}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[13px] font-semibold text-white">
                        {n.title}
                      </span>
                      <span className="shrink-0 text-[10px] text-white/70">
                        {n.timeLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-white/90">
                      {n.body}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom Controls */}
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between px-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black/35 backdrop-blur-md">
                  <Flashlight className="h-5 w-5 text-white" />
                </div>
                <button
                  onClick={handleUnlockTrigger}
                  className="rounded-full bg-white/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md ring-1 ring-white/25 transition hover:bg-white/30 active:scale-95"
                >
                  Ketuk untuk Membuka
                </button>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black/35 backdrop-blur-md">
                  <Camera className="h-5 w-5 text-white" />
                </div>
              </div>
              <button
                onClick={handleUnlockTrigger}
                className="mx-auto block h-1.5 w-32 rounded-full bg-white/80"
                aria-label="Unlock"
              />
            </div>
          </motion.div>
        )}

        {/* PASSCODE SCREEN */}
        {screen === "passcode" && (
          <motion.div
            key="passcode"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            style={getWallpaperStyle(story.lockWallpaper)}
            className="relative flex h-full flex-col items-center justify-between px-7 pt-20 pb-8 text-white"
          >
            <div className="pointer-events-none absolute inset-0 bg-black/50 backdrop-blur-2xl" />

            <div className="relative z-10 flex flex-col items-center">
              <Lock className="mb-3 h-5 w-5 text-white/80" />
              <p className="text-[17px] font-medium tracking-wide">Enter Passcode</p>

              {/* Dots */}
              <motion.div
                key={shakeKey}
                animate={shakeKey > 0 ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
                transition={{ duration: 0.35 }}
                className="mt-5 flex items-center gap-4"
              >
                {Array.from({ length: pinLen }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-3.5 w-3.5 rounded-full border border-white transition-all ${
                      i < pin.length ? "bg-white scale-110" : "bg-transparent"
                    }`}
                  />
                ))}
              </motion.div>

              {/* Optional Clue */}
              {story.passcodeClue && (
                <div className="mt-4 flex flex-col items-center">
                  <button
                    onClick={() => setShowClue((s) => !s)}
                    className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white/90 hover:bg-white/25"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    {showClue ? "Sembunyikan Petunjuk" : "Lihat Petunjuk"}
                  </button>
                  {showClue && (
                    <p className="mt-2 max-w-[260px] rounded-xl bg-black/40 px-3 py-2 text-center text-[11px] leading-relaxed text-amber-200 ring-1 ring-white/10">
                      {story.passcodeClue}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Keypad */}
            <div className="relative z-10 grid grid-cols-3 gap-x-5 gap-y-2.5 sm:gap-x-6 sm:gap-y-3.5">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
                <button
                  key={num}
                  onClick={() => handleDigit(num)}
                  className="flex h-[58px] w-[58px] sm:h-[68px] sm:w-[68px] flex-col items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition active:bg-white/40"
                >
                  <span className="text-[24px] sm:text-[28px] font-light leading-none">{num}</span>
                  {KEYPAD_LETTERS[num] && (
                    <span className="mt-0.5 text-[8px] sm:text-[9px] font-semibold tracking-[0.18em] text-white/75">
                      {KEYPAD_LETTERS[num]}
                    </span>
                  )}
                </button>
              ))}
              <div />
              <button
                onClick={() => handleDigit("0")}
                className="flex h-[58px] w-[58px] sm:h-[68px] sm:w-[68px] items-center justify-center rounded-full bg-white/15 text-[24px] sm:text-[28px] font-light backdrop-blur-md transition active:bg-white/40"
              >
                0
              </button>
              <button
                onClick={() => setPin((p) => p.slice(0, -1))}
                className="flex h-[58px] w-[58px] sm:h-[68px] sm:w-[68px] items-center justify-center rounded-full text-white/80 transition active:scale-90"
                aria-label="Backspace"
              >
                <Delete className="h-6 w-6" />
              </button>
            </div>

            {/* Bottom Row */}
            <div className="relative z-10 flex w-full items-center justify-between px-3 text-sm font-medium text-white/85">
              <span className="opacity-60">Emergency</span>
              <button onClick={() => setScreen("locked")}>Cancel</button>
            </div>
          </motion.div>
        )}

        {/* HOME SCREEN */}
        {screen === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            style={getWallpaperStyle(story.homeWallpaper)}
            className="relative flex h-full flex-col justify-between px-5 pt-16 pb-5 text-white"
          >
            <div className="pointer-events-none absolute inset-0 bg-black/15" />

            {/* Top Widget + App Icons */}
            <div className="relative z-10 space-y-6">
              {/* Story Owner Widget */}
              <div className="flex items-center justify-between rounded-3xl bg-white/15 p-4 backdrop-blur-xl ring-1 ring-white/20">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                    iPhone milik
                  </p>
                  <h2 className="text-lg font-bold text-white">{story.ownerName}</h2>
                  <p className="mt-0.5 text-[11px] text-white/80">{story.statusDate}</p>
                </div>
                <button
                  onClick={handleLockPhone}
                  title="Kunci HP"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/30 text-white/90 hover:bg-black/45"
                >
                  <Power className="h-4 w-4" />
                </button>
              </div>

              {/* App Grid */}
              <div className="grid grid-cols-4 gap-x-4 gap-y-5">
                {/* Photos */}
                <AppIcon
                  label="Photos"
                  onClick={() => setActiveApp("photos")}
                  bgClass="bg-white text-pink-500"
                  icon={<ImageIcon className="h-7 w-7" />}
                />
                {/* Notes */}
                <AppIcon
                  label="Notes"
                  onClick={() => setActiveApp("notes")}
                  bgClass="bg-gradient-to-b from-amber-400 to-amber-500 text-white"
                  icon={<FileText className="h-7 w-7" />}
                />
                {/* X */}
                <AppIcon
                  label="X"
                  onClick={() => setActiveApp("x")}
                  bgClass="bg-black text-white ring-1 ring-white/20"
                  icon={<span className="text-2xl font-black">𝕏</span>}
                />
                {/* Instagram */}
                <AppIcon
                  label="Instagram"
                  onClick={() => setActiveApp("instagram")}
                  bgClass="bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 text-white"
                  icon={<Instagram className="h-7 w-7" />}
                />
                {/* Voice Memos */}
                <AppIcon
                  label="Voice Memos"
                  onClick={() => setActiveApp("voicememos")}
                  bgClass="bg-zinc-900 text-red-500 ring-1 ring-white/15"
                  icon={<Mic className="h-7 w-7" />}
                />
                {/* CCTV */}
                <AppIcon
                  label="CCTV"
                  badge={story.cctvCameras?.filter((c) => c.status !== "OFFLINE").length || 0}
                  onClick={() => setActiveApp("cctv")}
                  bgClass="bg-gradient-to-b from-slate-800 to-zinc-950 text-emerald-400 ring-1 ring-emerald-500/30"
                  icon={<Cctv className="h-7 w-7" />}
                />
              </div>
            </div>

            {/* Bottom iOS Dock */}
            <div className="relative z-10">
              <div className="flex items-center justify-around rounded-[30px] bg-white/20 px-3 py-3 backdrop-blur-2xl ring-1 ring-white/20">
                <AppIcon
                  label=""
                  badge={missedCalls}
                  onClick={() => setActiveApp("phone")}
                  bgClass="bg-gradient-to-b from-emerald-400 to-emerald-600 text-white"
                  icon={<Phone className="h-7 w-7 fill-white" />}
                />
                <AppIcon
                  label=""
                  badge={totalUnreadMessages}
                  onClick={() => setActiveApp("messages")}
                  bgClass="bg-gradient-to-b from-green-400 to-green-600 text-white"
                  icon={<MessageCircle className="h-7 w-7 fill-white" />}
                />
                <AppIcon
                  label=""
                  onClick={() => setActiveApp("photos")}
                  bgClass="bg-white text-pink-500"
                  icon={<ImageIcon className="h-7 w-7" />}
                />
                <AppIcon
                  label=""
                  onClick={() => setActiveApp("notes")}
                  bgClass="bg-gradient-to-b from-amber-400 to-amber-500 text-white"
                  icon={<FileText className="h-7 w-7" />}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACTIVE APP OVERLAY */}
      <AnimatePresence>
        {screen === "home" && activeApp && (
          <motion.div
            key={activeApp}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="absolute inset-0 z-30 overflow-hidden"
          >
            {activeApp === "messages" && (
              <MessagesApp chats={story.chats} ownerName={story.ownerName} />
            )}
            {activeApp === "photos" && (
              <PhotosApp photos={story.photos} hiddenAlbumPin={story.hiddenAlbumPin} />
            )}
            {activeApp === "notes" && <NotesApp notes={story.notes} />}
            {activeApp === "phone" && (
              <PhoneApp callLogs={story.callLogs} contacts={story.contacts} />
            )}
            {activeApp === "x" && <XApp story={story} />}
            {activeApp === "instagram" && <InstagramApp story={story} />}
            {activeApp === "voicememos" && <VoiceMemosApp memos={story.voiceMemos} />}
            {activeApp === "cctv" && <CctvApp cameras={story.cctvCameras || []} />}

            {/* iOS Home Indicator Bar to return to Home Screen */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex justify-center pb-2 pt-3">
              <button
                onClick={() => setActiveApp(null)}
                className={`pointer-events-auto h-1.5 w-32 rounded-full transition active:scale-95 ${
                  isLightStatus ? "bg-zinc-900/75" : "bg-white/80"
                }`}
                title="Kembali ke Home Screen"
                aria-label="Return to Home Screen"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}

function AppIcon({
  label,
  icon,
  bgClass,
  badge = 0,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  bgClass: string;
  badge?: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-center gap-1.5 focus:outline-none"
    >
      <div
        className={`relative flex h-14 w-14 items-center justify-center rounded-[15px] shadow-md transition group-active:scale-90 ${bgClass}`}
      >
        {icon}
        {badge > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white shadow">
            {badge}
          </span>
        )}
      </div>
      {label && (
        <span className="max-w-[66px] truncate text-[11px] font-medium text-white drop-shadow">
          {label}
        </span>
      )}
    </button>
  );
}
