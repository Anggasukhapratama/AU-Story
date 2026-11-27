"use client";

import React, { useState } from "react";
import { PhoneIncoming, PhoneOutgoing, PhoneMissed, Clock, Users, X } from "@/components/icons";
import type { CallLogItem, ContactItem } from "@/types/story";

interface PhoneAppProps {
  callLogs: CallLogItem[];
  contacts: ContactItem[];
}

export default function PhoneApp({ callLogs, contacts }: PhoneAppProps) {
  const [tab, setTab] = useState<"recents" | "contacts">("recents");
  const [selectedContact, setSelectedContact] = useState<ContactItem | null>(null);

  return (
    <div className="relative flex h-full flex-col bg-white text-zinc-900">
      <div className="border-b border-zinc-200 px-4 pt-12 pb-3">
        <h1 className="text-[26px] font-bold tracking-tight">
          {tab === "recents" ? "Recents" : "Contacts"}
        </h1>
      </div>

      <div className="ios-scroll flex-1 overflow-y-auto px-4 pb-16">
        {tab === "recents" ? (
          callLogs.length === 0 ? (
            <p className="py-12 text-center text-sm text-zinc-400">
              Belum ada riwayat panggilan.
            </p>
          ) : (
            <div className="divide-y divide-zinc-100">
              {callLogs.map((log) => {
                const isMissed = log.callType === "missed";
                return (
                  <div
                    key={log.id}
                    className="flex items-center justify-between py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          isMissed
                            ? "bg-red-50 text-red-500"
                            : "bg-zinc-100 text-zinc-500"
                        }`}
                      >
                        {log.callType === "missed" ? (
                          <PhoneMissed className="h-4 w-4" />
                        ) : log.callType === "outgoing" ? (
                          <PhoneOutgoing className="h-4 w-4" />
                        ) : (
                          <PhoneIncoming className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p
                          className={`text-[15px] font-semibold ${
                            isMissed ? "text-red-500" : "text-zinc-900"
                          }`}
                        >
                          {log.contactName}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {log.phoneLabel}
                          {log.duration ? ` · ${log.duration}` : ""}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-zinc-400">{log.timeLabel}</span>
                  </div>
                );
              })}
            </div>
          )
        ) : contacts.length === 0 ? (
          <p className="py-12 text-center text-sm text-zinc-400">
            Belum ada kontak tersimpan.
          </p>
        ) : (
          <div className="divide-y divide-zinc-100">
            {contacts.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedContact(c)}
                className="flex w-full items-center justify-between py-3 text-left active:bg-zinc-50"
              >
                <div>
                  <p className="text-[15px] font-semibold text-zinc-900">{c.name}</p>
                  {c.relationship && (
                    <p className="text-xs text-zinc-400">{c.relationship}</p>
                  )}
                </div>
                <span className="text-xs text-[#007AFF]">Detail</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Tab Bar */}
      <div className="grid grid-cols-2 border-t border-zinc-200 bg-zinc-50/90 pt-2 pb-7 backdrop-blur-md">
        <button
          onClick={() => setTab("recents")}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${
            tab === "recents" ? "text-[#007AFF]" : "text-zinc-400"
          }`}
        >
          <Clock className="h-5 w-5" />
          Recents
        </button>
        <button
          onClick={() => setTab("contacts")}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${
            tab === "contacts" ? "text-[#007AFF]" : "text-zinc-400"
          }`}
        >
          <Users className="h-5 w-5" />
          Contacts
        </button>
      </div>

      {/* Contact Detail Modal */}
      {selectedContact && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 p-5 backdrop-blur-xs">
          <div className="w-full rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex justify-end">
              <button
                onClick={() => setSelectedContact(null)}
                className="rounded-full bg-zinc-100 p-1 text-zinc-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-zinc-400 to-zinc-600 text-xl font-bold text-white">
                {selectedContact.name.slice(0, 2).toUpperCase()}
              </div>
              <h3 className="mt-3 text-lg font-bold text-zinc-900">
                {selectedContact.name}
              </h3>
              {selectedContact.relationship && (
                <span className="mt-0.5 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] text-zinc-600">
                  {selectedContact.relationship}
                </span>
              )}
              <div className="mt-4 w-full rounded-xl bg-zinc-50 p-3 text-left">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">
                  Phone
                </p>
                <p className="text-sm font-medium text-[#007AFF]">
                  {selectedContact.phone}
                </p>
                {selectedContact.bio && (
                  <>
                    <p className="mt-3 text-[10px] uppercase tracking-wider text-zinc-400">
                      Notes
                    </p>
                    <p className="text-xs text-zinc-600">{selectedContact.bio}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
