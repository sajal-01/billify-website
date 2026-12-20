"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  ChevronRight,
  RotateCcw,
  Download,
  FileText,
  Package,
  Cloud,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

interface ChatPromptNode {
  id: string;
  title: string;
  subtitle: string;
  iconName: "download" | "gst" | "inventory" | "wally" | "cloud";
  iconBg: string;
  reply: string;
  cta?: { label: string; href: string };
  followUps: string[];
}

const WALLY_KNOWLEDGE: Record<string, ChatPromptNode> = {
  download: {
    id: "download",
    title: "Download Billify OFFLINE (v0.1.0)",
    subtitle: "Windows desktop build, Android status & installer info",
    iconName: "download",
    iconBg: "bg-[#cdebfa] text-[#1955d7]",
    reply:
      "You can explore the Billify OFFLINE v0.1.0 build directly on our Download hub. It detects your device automatically, prepares the matching pack overview with a 5-second countdown, and keeps all platform targets and GitHub release notes in one place. Windows desktop (`e08682d`) is our active baseline; Android runtime verification is upcoming.",
    cta: { label: "Go to Download Hub →", href: "/download" },
    followUps: ["gst", "wally", "cloud"],
  },
  gst: {
    id: "gst",
    title: "GST Billing & Print Formats",
    subtitle: "Tax invoices, quotes, challans, RA bills & A4/80mm",
    iconName: "gst",
    iconBg: "bg-[#ffe79c] text-[#92400e]",
    reply:
      "Billify handles GST & non-GST sales invoices, revised quotations, pro forma requests, delivery challans, credit/debit notes, and construction Running-Account (RA) bills. Every transaction automatically generates GSTR-1 V2.2 section CSVs, GSTR-3B working tables, NIC e-Invoice JSON, and IMS V2.0 purchase reconciliation reports.",
    cta: { label: "Preview Invoice Formats →", href: "/formats" },
    followUps: ["inventory", "tools_info", "accounting_info"],
  },
  inventory: {
    id: "inventory",
    title: "Multi-Godown Stock & Counter POS",
    subtitle: "Barcode wedge, split tenders, batch FEFO & BOM",
    iconName: "inventory",
    iconBg: "bg-[#b7e8d0] text-[#006c4d]",
    reply:
      "Inside Billify OFFLINE, billing counters run keyboard-first with USB barcode wedge scanning, hold/recall carts, cash + UPI split tenders, and instant 80 mm thermal receipts. Behind the counter, you get multi-godown transfers, batch/expiry FEFO tracking, serial/IMEI logs, and single-level BOM production costing.",
    cta: { label: "Explore POS & Inventory →", href: "/features/pos" },
    followUps: ["accounting_info", "gst", "wally"],
  },
  wally: {
    id: "wally",
    title: "How Wally AI Protects Your Books",
    subtitle: "Live lookups, human-confirmed drafts & GST precision",
    iconName: "wally",
    iconBg: "bg-[#f8cde3] text-[#9d174d]",
    reply:
      "Unlike generic AI chatbots that guess numbers, I never invent tax totals or auto-post entries behind your back. When you ask for overdue bills, low-stock items, or a new quotation, I query Billify's tested billing & GST engine and prepare an editable draft that requires your explicit confirmation before saving.",
    cta: { label: "Open Full Wally AI Page →", href: "/wally" },
    followUps: ["languages_info", "gst", "cloud"],
  },
  cloud: {
    id: "cloud",
    title: "Billify OFFLINE vs CLOUD",
    subtitle: "Local SQLite today vs multi-branch workspace later",
    iconName: "cloud",
    iconBg: "bg-[#f9c1b5] text-[#9a3412]",
    reply:
      "Billify has exactly two editions: Billify OFFLINE works locally on your own PC using SQLite and encrypted `.billify` backups with zero internet lock-in. Billify CLOUD is our planned multi-branch workspace adding shared live books, field mobile apps, hosted backups, and gated GST/WhatsApp APIs.",
    cta: { label: "View Cloud Roadmap →", href: "/cloud" },
    followUps: ["backups_info", "accounting_info", "wally"],
  },
  tools_info: {
    id: "tools_info",
    title: "What free GST & HSN tools can I use now?",
    subtitle: "GST calculator, HSN search & GSTIN checksum",
    iconName: "gst",
    iconBg: "bg-[#ffe79c] text-[#92400e]",
    reply:
      "You can run inclusive/exclusive CGST, SGST & IGST calculations, look up common HSN/SAC codes, verify 15-character GSTINs offline using the Mod-36 checksum validator, and calculate gross margin vs markup right in your browser—zero login required.",
    cta: { label: "Open Free GST Tools →", href: "/tools" },
    followUps: ["gst", "inventory", "wally"],
  },
  accounting_info: {
    id: "accounting_info",
    title: "How does automatic double-entry accounting work?",
    subtitle: "Day Book, Trial Balance, P&L, Balance Sheet & bank match",
    iconName: "gst",
    iconBg: "bg-[#cdebfa] text-[#1955d7]",
    reply:
      "Every approved sale, purchase, return, and payment automatically posts balanced double-entry journal lines. You get real-time Day Book, Trial Balance, P&L, Balance Sheet, MSME 45-day payable ageing alerts, and CSV/XLSX bank statement reconciliation without manual re-entry.",
    cta: { label: "Accounting Feature Specs →", href: "/features/accounting" },
    followUps: ["backups_info", "gst", "wally"],
  },
  languages_info: {
    id: "languages_info",
    title: "Which Indian languages are planned for Wally?",
    subtitle: "Hindi, Bengali, Tamil, Telugu & regional voice roadmap",
    iconName: "wally",
    iconBg: "bg-[#f8cde3] text-[#9d174d]",
    reply:
      "Wally's roadmap expands across 9 Indian languages—including Hindi, Bengali, Marathi, Gujarati, Tamil, Telugu, Kannada, and Malayalam—so shopkeepers and billing operators can check stock or draft GST bills naturally in their preferred language.",
    cta: { label: "Explore Wally Capabilities →", href: "/wally" },
    followUps: ["wally", "gst", "cloud"],
  },
  backups_info: {
    id: "backups_info",
    title: "How do encrypted .billify backups work?",
    subtitle: "Portable ZIP, rolling safety copies & staged restore",
    iconName: "inventory",
    iconBg: "bg-[#b7e8d0] text-[#006c4d]",
    reply:
      "Billify OFFLINE creates rolling local safety copies alongside encrypted `.billify` backup bundles and portable ZIP exports (CSV/JSON + manifest). Before restoring an older snapshot, Billify stages and verifies the archive so your active company data is never accidentally overwritten.",
    cta: { label: "Read OFFLINE Specs →", href: "/offline" },
    followUps: ["cloud", "gst", "accounting_info"],
  },
};

const STARTER_IDS = ["gst", "inventory", "wally", "cloud"] as const;

interface ChatMessage {
  uid: string;
  role: "user" | "assistant";
  text: string;
  streaming?: boolean;
  cta?: { label: string; href: string };
}

function PromptIcon({ name }: { name: ChatPromptNode["iconName"] }) {
  switch (name) {
    case "download":
      return <Download className="w-4 h-4" aria-hidden="true" />;
    case "gst":
      return <FileText className="w-4 h-4" aria-hidden="true" />;
    case "inventory":
      return <Package className="w-4 h-4" aria-hidden="true" />;
    case "wally":
      return <Sparkles className="w-4 h-4" aria-hidden="true" />;
    case "cloud":
      return <Cloud className="w-4 h-4" aria-hidden="true" />;
  }
}

export function WallyFloatingChat() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [followUpIds, setFollowUpIds] = useState<string[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const panelRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const streamTimerRef = useRef<number | null>(null);

  // Close the floating chat panel cleanly on any route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Attach non-passive wheel & touchmove containment so scrolling inside the panel never scrolls the main website
  useEffect(() => {
    const panel = panelRef.current;
    if (!isOpen || !panel) return;

    const handleWheel = (e: WheelEvent) => {
      const list = listRef.current;
      if (!list || !list.contains(e.target as Node)) {
        e.preventDefault();
        return;
      }
      const canScroll = list.scrollHeight > list.clientHeight + 1;
      if (!canScroll) {
        e.preventDefault();
        return;
      }
      const atTop = list.scrollTop <= 0 && e.deltaY < 0;
      const atBottom =
        list.scrollTop + list.clientHeight >= list.scrollHeight - 1 && e.deltaY > 0;
      if (atTop || atBottom) {
        e.preventDefault();
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const list = listRef.current;
      if (!list || !list.contains(e.target as Node) || list.scrollHeight <= list.clientHeight + 1) {
        e.preventDefault();
      }
    };

    panel.addEventListener("wheel", handleWheel, { passive: false });
    panel.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => {
      panel.removeEventListener("wheel", handleWheel);
      panel.removeEventListener("touchmove", handleTouchMove);
    };
  }, [isOpen]);

  const stopStream = () => {
    if (streamTimerRef.current) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopStream();
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, followUpIds, isOpen]);

  const askQuestion = (nodeId: string) => {
    if (isStreaming) return;
    const node = WALLY_KNOWLEDGE[nodeId];
    if (!node) return;

    stopStream();
    const userMsg: ChatMessage = {
      uid: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: "user",
      text: node.title,
    };
    const botUid = `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const botPlaceholder: ChatMessage = {
      uid: botUid,
      role: "assistant",
      text: "",
      streaming: true,
      cta: node.cta,
    };

    setFollowUpIds([]);
    setIsStreaming(true);
    setMessages((prev) => [...prev, userMsg, botPlaceholder]);

    const words = node.reply.split(" ");
    let cursor = 0;

    streamTimerRef.current = window.setInterval(() => {
      cursor = Math.min(words.length, cursor + 2);
      const chunk = words.slice(0, cursor).join(" ");
      const done = cursor >= words.length;

      setMessages((prev) =>
        prev.map((m) =>
          m.uid === botUid ? { ...m, text: chunk, streaming: !done } : m
        )
      );

      if (done) {
        stopStream();
        setIsStreaming(false);
        setFollowUpIds(node.followUps);
      }
    }, 34);
  };

  const resetChat = () => {
    stopStream();
    setIsStreaming(false);
    setMessages([]);
    setFollowUpIds([]);
  };

  return (
    <>
      {/* Opened Floating Chat Panel (60dvh height, strict scroll containment, closes on route change) */}
      {isOpen && (
        <section
          ref={panelRef}
          id="wally-floating-panel"
          role="dialog"
          aria-label="Wally Assistant Chat"
          className="fixed bottom-[72px] right-[4vw] sm:bottom-[88px] sm:right-5 z-[80] w-[92vw] h-[60dvh] sm:w-[400px] sm:h-[60dvh] overscroll-contain rounded-[22px] border-2 border-[#171715] bg-[#fffdf8] text-[#171715] shadow-[6px_6px_0_#171715] flex flex-col overflow-hidden animate-card-arrive"
        >
          {/* Dedicated Top Header Bar with Wally Profile, Meet Wally Link, Reset & Close X */}
          <div className="shrink-0 px-4 py-3 border-b border-[#171715] bg-[linear-gradient(90deg,#ffe79c_0%,#fff3c4_60%,#cdebfa_100%)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative shrink-0">
                <img
                  src="/assets/wally/wally-icon.jpg"
                  alt="Wally"
                  width={36}
                  height={36}
                  className="w-9 h-9 rounded-full object-cover bg-[#fffdf8]"
                />
                <span
                  aria-label="Online"
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#00ad68] border-2 border-[#fffdf8]"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <strong className="text-[15px] font-bold tracking-[-0.02em] text-[#171715]">
                    Wally
                  </strong>
                  <Link
                    href="/wally"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#171715] bg-[#fffdf8] text-[#171715] hover:bg-[#ffc51b] transition-colors whitespace-nowrap"
                  >
                    <span>Meet Wally</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
                <span className="block text-[11px] text-[#615e57] truncate">
                  In-built AI Agent
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={resetChat}
                  title="New conversation"
                  aria-label="Start new Wally chat"
                  className="cursor-pointer w-8 h-8 rounded-full border border-[#171715]/30 bg-[#fffdf8]/90 text-[#171715] grid place-items-center hover:bg-[#fffdf8] hover:border-[#171715] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Wally chat"
                className="cursor-pointer w-9 h-9 rounded-full border border-[#171715] bg-[#fffdf8] text-[#171715] grid place-items-center hover:bg-[#f36b50] hover:text-[#fffdf8] transition-colors shadow-[2px_2px_0_#171715]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Chat History Area (solid opaque surface + isolated overscroll-contain + hidden scrollbar) */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-4 space-y-4 bg-[#f7f4ec]"
          >
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="text-center pt-2 pb-1 px-2">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#ffe79c] border border-[#171715] shadow-[3px_3px_0_#171715] mb-3">
                    <img
                      src="/assets/wally/wally-icon.jpg"
                      alt="Wally waving"
                      width={44}
                      height={44}
                      className="w-11 h-11 rounded-full object-cover"
                    />
                  </div>
                  <h4 className="text-[21px] font-bold tracking-[-0.03em] text-[#171715] m-0">
                    Hi there 👋
                  </h4>
                  <p className="text-[13px] text-[#615e57] mt-1 mb-0 leading-[1.42]">
                    I&apos;m <strong className="text-[#171715]">Wally</strong>. Pick any topic below and I&apos;ll walk you through Billify.
                  </p>
                </div>

                {/* 5 Pre-Programmed Starter Questions */}
                <div className="space-y-2.5" role="list" aria-label="Pre-programmed Wally questions">
                  {STARTER_IDS.map((id) => {
                    const node = WALLY_KNOWLEDGE[id];
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => askQuestion(node.id)}
                        className="w-full text-left cursor-pointer rounded-2xl border border-[#171715]/80 bg-[#fffdf8] p-3 flex items-center gap-3 shadow-[2px_2px_0_#171715] hover:-translate-y-0.5 hover:bg-[#ffe79c]/35 transition-all"
                      >
                        <span
                          className={`w-10 h-10 rounded-xl border border-[#171715]/25 grid place-items-center shrink-0 ${node.iconBg}`}
                        >
                          <PromptIcon name={node.iconName} />
                        </span>
                        <span className="flex-1 min-w-0">
                          <b className="block text-[13.5px] font-bold text-[#171715] leading-snug">
                            {node.title}
                          </b>
                          <span className="block text-[11.5px] text-[#615e57] truncate mt-0.5">
                            {node.subtitle}
                          </span>
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#615e57] shrink-0" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg) =>
                  msg.role === "user" ? (
                    <div key={msg.uid} className="flex justify-end">
                      <div className="max-w-[82%] rounded-2xl rounded-tr-sm border border-[#171715] bg-[#171715] text-[#fffdf8] px-3.5 py-2.5 text-[13.5px] font-semibold leading-[1.4] shadow-[2px_2px_0_#00ad68]">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div key={msg.uid} className="flex items-start gap-2.5">
                      <img
                        src="/assets/wally/wally-icon.jpg"
                        alt="Wally"
                        width={26}
                        height={26}
                        className="w-[26px] h-[26px] rounded-full object-cover shrink-0 mt-1"
                      />
                      <div className="max-w-[84%] rounded-2xl rounded-tl-sm border border-[#171715] bg-[#fffdf8] px-3.5 py-2.5 text-[13.5px] leading-[1.5] text-[#171715] shadow-[2px_2px_0_#ffc51b]">
                        <p className="m-0">
                          {msg.text}
                          {msg.streaming && (
                            <span
                              aria-hidden="true"
                              className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-[#00ad68] animate-pulse"
                            />
                          )}
                        </p>
                        {!msg.streaming && msg.cta && (
                          <Link
                            href={msg.cta.href}
                            onClick={() => setIsOpen(false)}
                            className="mt-2.5 inline-flex items-center gap-1 rounded-lg border border-[#171715] bg-[#cdebfa] px-2.5 py-1 text-[11.5px] font-bold text-[#171715] hover:bg-[#ffc51b] transition-colors"
                          >
                            <span>{msg.cta.label}</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  )
                )}

                {/* 3 Follow-Up Questions rendered cleanly after each completed response */}
                {!isStreaming && followUpIds.length > 0 && (
                  <div className="pt-2 space-y-2 animate-card-arrive">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#615e57] pl-8">
                      Suggested follow-ups
                    </span>
                    <div className="pl-8 flex flex-col items-start gap-1.5">
                      {followUpIds.slice(0, 3).map((fid) => {
                        const fnode = WALLY_KNOWLEDGE[fid];
                        if (!fnode) return null;
                        return (
                          <button
                            key={fid}
                            type="button"
                            onClick={() => askQuestion(fid)}
                            className="w-fit max-w-full text-left cursor-pointer rounded-xl border border-[#171715]/80 bg-[#ffe79c]/75 hover:bg-[#ffc51b] px-3 py-2 inline-flex items-center gap-2 text-[12.5px] font-bold text-[#171715] transition-colors"
                          >
                            <span className="leading-snug">{fnode.title}</span>
                            <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}

      {/* Floating Bottom-Right Fully Rounded Assistant Toggle Button with Online Green Dot */}
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        aria-expanded={isOpen}
        aria-controls="wally-floating-panel"
        aria-label={isOpen ? "Close Wally assistant chat" : "Open Wally assistant chat"}
        className="wally-fab-round cursor-pointer fixed bottom-3 right-4 sm:bottom-5 sm:right-5 z-[85] w-13 h-13 sm:w-[60px] sm:h-[60px] rounded-full border-2 border-[#171715] bg-[#ffe79c] shadow-[4px_4px_0_#171715] flex items-center justify-center transition-transform duration-150 hover:scale-105 hover:bg-[#ffc51b] active:translate-y-0.5"
      >
        <img
          src="/assets/wally/wally-icon.jpg"
          alt="Wally AI Assistant"
          width={48}
          height={48}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#00ad68] border-2 border-[#fffdf8]"
        />
      </button>
    </>
  );
}
