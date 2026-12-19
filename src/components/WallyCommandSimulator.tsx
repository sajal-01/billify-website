"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { PixelArrow } from "./PixelIcons";
import { useViewportRestart } from "@/lib/useViewportRestart";

export const WALLY_PROMPTS = [
  {
    id: "overdue",
    chip: "Overdue receivables",
    accent: "bg-[#cdebfa]",
    prompt: "Which buyers owe us more than ₹25,000 over 30 days?",
    tool: "query_receivables_ageing(min_overdue=25000, bucket='>30d')",
    summary:
      "Found 2 overdue customers matching >30 days (₹94,650 total). Generated WhatsApp/email reminder drafts ready for review.",
    rows: [
      { label: "Shree Ganesh Electricals", meta: "INV-2026-104 · 41 days overdue", amount: "₹58,400" },
      { label: "Narmada Hardware Mart", meta: "INV-2026-119 · 34 days overdue", amount: "₹36,250" },
    ],
    actionLabel: "Open prefilled reminder drafts",
  },
  {
    id: "draft-quote",
    chip: "Draft GST quotation",
    accent: "bg-[#ffe79c]",
    prompt: "Create a quotation draft for Sunrise Traders: 12x 1.5kVA Inverters with 18% GST.",
    tool: "prepare_document_draft(type='quotation', party='Sunrise Traders', items=[...])",
    summary:
      "Prepared draft QT-2026-048 via deterministic tax engine. HSN 8504 @ 18% CGST+SGST verified against party intrastate GSTIN.",
    rows: [
      { label: "12 × Pure Sine 1.5kVA Inverter (HSN 8504)", meta: "₹9,800/unit · 18% GST", amount: "₹1,17,600 + ₹21,168 tax" },
      { label: "Draft Grand Total", meta: "Saved as DRAFT · Awaiting human approval", amount: "₹1,38,768" },
    ],
    actionLabel: "Approve & save quotation",
  },
  {
    id: "stock",
    chip: "Godown stock check",
    accent: "bg-[#d5f5e5]",
    prompt: "Show low-stock items under 10 units in Main Godown that have pending sales orders.",
    tool: "inspect_godown_stock(godown='Main Godown', threshold=10, include_orders=true)",
    summary:
      "3 SKUs dipped below threshold in Main Godown while transfers exist in Depot B (transfer challan ready to draft).",
    rows: [
      { label: "4mm Copper Armoured Cable Roll", meta: "Main: 4 rolls · Depot B: 28 rolls", amount: "SO pending: 12" },
      { label: "MCB 32A Double Pole", meta: "Main: 6 pcs · Reorder level: 15 pcs", amount: "SO pending: 10" },
    ],
    actionLabel: "Draft stock transfer challan",
  },
  {
    id: "gst-check",
    chip: "GST 3B vs Books",
    accent: "bg-[#f7c5df]",
    prompt: "Check why April GSTR-3B output tax differs from our Trial Balance GST payable ledger.",
    tool: "reconcile_gst_working(month='2026-04', compare='trial_balance')",
    summary:
      "Identified 1 unposted credit note draft (CN-2026-009, ₹3,240 GST) and 1 B2B invoice queued with missing customer state code.",
    rows: [
      { label: "Draft CN-2026-009 (unissued return)", meta: "Tax delta: -₹3,240", amount: "Needs review" },
      { label: "INV-2026-142 missing POS state", meta: "Blocked from GSTR-1 B2B JSON", amount: "Fix GSTIN/state" },
    ],
    actionLabel: "Inspect GST Prep queue",
  },
];

interface WallyCommandSimulatorProps {
  autoPlay?: boolean;
  showFullPageButton?: boolean;
}

export function WallyCommandSimulator({
  autoPlay = true,
  showFullPageButton = false,
}: WallyCommandSimulatorProps) {
  const simRef = useRef<HTMLElement>(null);
  const promptStripRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [promptInput, setPromptInput] = useState(WALLY_PROMPTS[0].prompt);
  const [customTyped, setCustomTyped] = useState(false);
  const [seed, setSeed] = useState(0);

  const onEnter = useCallback(() => {
    setActiveIdx(0);
    setPromptInput(WALLY_PROMPTS[0].prompt);
    setCustomTyped(false);
    setManualPaused(false);
    setSeed((s) => s + 1);
  }, []);

  useViewportRestart(simRef, onEnter, 0.08);

  useEffect(() => {
    if (!autoPlay || paused || manualPaused || customTyped) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % WALLY_PROMPTS.length;
        setPromptInput(WALLY_PROMPTS[next].prompt);
        return next;
      });
    }, 3800);
    return () => window.clearInterval(t);
  }, [autoPlay, paused, manualPaused, customTyped, seed]);

  // Smoothly auto-scroll mobile horizontal prompt strip to active card without vertical page scroll
  useEffect(() => {
    if (window.innerWidth >= 640) return;
    const container = promptStripRef.current;
    if (!container) return;
    const cardEl = container.children[activeIdx] as HTMLElement | undefined;
    if (!cardEl) return;
    container.scrollTo({
      left: Math.max(0, cardEl.offsetLeft - container.offsetLeft),
      behavior: "smooth",
    });
  }, [activeIdx]);

  const activePrompt = WALLY_PROMPTS[activeIdx] ?? WALLY_PROMPTS[0];

  const handleRunSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = promptInput.trim().toLowerCase();
    if (!val) return;
    setManualPaused(true);
    setSeed((s) => s + 1);
    // Match the closest built-in workflow preview cleanly without any banner popup
    const matched = WALLY_PROMPTS.findIndex(
      (p) =>
        p.prompt.toLowerCase() === val ||
        (val.includes("stock") && p.id === "stock") ||
        (val.includes("godown") && p.id === "stock") ||
        (val.includes("quot") && p.id === "draft-quote") ||
        (val.includes("gst") && p.id === "gst-check")
    );
    if (matched >= 0) {
      setActiveIdx(matched);
    } else {
      setActiveIdx((prev) => (prev + 1) % WALLY_PROMPTS.length);
    }
  };

  return (
    <section
      ref={simRef}
      id="wally-simulator"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-[24px] border border-[#171715] bg-[linear-gradient(180deg,#fffdf8_0%,#f3efe6_100%)] overflow-hidden shadow-[6px_6px_0_#171715]"
    >
      {/* Top 4 Prompt Cards — mobile auto horizontal strip (1st card + 1/3rd next, scrollbar hidden) */}
      <div className="px-4 sm:px-6 pt-6 pb-4">
        <div
          ref={promptStripRef}
          className="no-scrollbar max-w-[1120px] mx-auto flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1.5 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3 sm:mb-5"
        >
          {WALLY_PROMPTS.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setManualPaused(true);
                  setSeed((s) => s + 1);
                  setCustomTyped(false);
                  setActiveIdx(idx);
                  setPromptInput(item.prompt);
                }}
                className={`shrink-0 w-[64vw] snap-start sm:w-full text-left cursor-pointer rounded-xl border p-3.5 transition-all flex flex-col items-start justify-between ${
                  active
                    ? `border-[#171715] ${item.accent} shadow-[3px_3px_0_#171715]`
                    : "border-[#171715]/20 bg-[#fffdf8] hover:border-[#171715]"
                }`}
              >
                <div className="flex items-center justify-start gap-1.5 mb-1.5 w-full">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#171715]">
                    {item.chip}
                  </span>
                  {active && <Sparkles className="w-3.5 h-3.5 text-[#171715]" aria-hidden="true" />}
                </div>
                <p className="text-[12.5px] sm:text-[13px] font-semibold text-[#171715] m-0 leading-[1.35]">
                  “{item.prompt}”
                </p>
              </button>
            );
          })}
        </div>

        {/* Auto-filled Interactive Wally Input Box (desktop/tablet only; hidden on mobile screens) */}
        <form
          onSubmit={handleRunSubmit}
          className="hidden sm:flex relative z-10 w-[min(780px,100%)] mx-auto rounded-[28px] border border-[#171715] bg-[#fffdf8] p-2.5 pl-3.5 sm:pl-5 items-center gap-2 sm:gap-3 shadow-[4px_4px_0_#171715] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 focus-within:-translate-x-0.5 focus-within:-translate-y-0.5"
        >
          <span
            aria-hidden="true"
            className="shrink-0 rounded-full border border-[#171715] bg-[#ef82bb] text-[#171715] px-2.5 sm:px-3 py-1 text-[10.5px] sm:text-[11.5px] font-extrabold -rotate-2 shadow-[0_5px_12px_rgba(23,23,21,0.16)]"
          >
            hey wally
          </span>
          <div className="relative flex-1 min-w-0">
            <label htmlFor="wally-composer-input" className="sr-only">
              Ask Wally to look up a Billify record or prepare a draft
            </label>
            <textarea
              id="wally-composer-input"
              rows={2}
              maxLength={200}
              value={promptInput}
              onChange={(e) => {
                setCustomTyped(true);
                setManualPaused(true);
                setPromptInput(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              placeholder={activePrompt.prompt}
              className="no-focus-outline w-full min-h-[46px] py-1.5 bg-transparent border-0 outline-none resize-none font-serif text-[16px] md:text-[17px] leading-[1.35] font-medium text-[#171715] block"
            />
          </div>
          <button
            type="submit"
            disabled={!promptInput.trim()}
            aria-label="Ask Your Assistant"
            className="shrink-0 whitespace-nowrap min-h-[44px] px-3.5 sm:px-5 rounded-full bg-[#171715] text-[#fffdf8] font-pixel text-[11.5px] sm:text-[13px] tracking-[0.03em] inline-flex items-center gap-1.5 sm:gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-default transition-all hover:not-disabled:-translate-x-0.5 hover:not-disabled:-translate-y-0.5 hover:not-disabled:shadow-[4px_4px_0_#1955d7]"
          >
            Your Assistant <PixelArrow size={12} />
          </button>
        </form>
      </div>

      {/* Response Workbench merged seamlessly into top background with animated agentic response generation */}
      <div className="px-4 sm:px-6 pb-6 pt-1">
        <div
          key={`${activePrompt.id}-${seed}`}
          className="wally-response-pop relative overflow-hidden max-w-[960px] mx-auto rounded-xl border border-[#171715] bg-[#fffdf8] p-4 sm:p-5 space-y-3 shadow-[4px_4px_0_rgba(23,23,21,0.1)]"
        >
          {/* Animated Agentic Scan Beam across top edge on each generated response */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] overflow-hidden">
            <div className="wally-beam-sweep h-full w-full bg-[linear-gradient(90deg,#ef82bb,#4285f4,#00ad68,#ffc51b)]" />
          </div>

          <div className="flex items-start gap-2.5 animate-row-slide" style={{ "--i": 0 } as React.CSSProperties}>
            <img
              src="/assets/wally/wally-icon.jpg"
              alt=""
              width={26}
              height={26}
              aria-hidden="true"
              className="animate-stamp-pop w-[26px] h-[26px] rounded-full object-cover shrink-0 mt-0.5"
            />
            <p className="text-[13.5px] leading-[1.5] text-[#171715] font-medium m-0">
              {activePrompt.summary}
            </p>
          </div>

          <div className="divide-y divide-[#171715]/12 border-t border-[#171715]/12 pt-2">
            {activePrompt.rows.map((r, rIdx) => (
              <div
                key={r.label}
                style={{ "--i": rIdx + 1 } as React.CSSProperties}
                className="animate-row-slide py-2.5 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[13px] font-bold text-[#171715]">{r.label}</div>
                  <div className="text-[11.5px] text-[#615e57]">{r.meta}</div>
                </div>
                <span
                  style={{ "--i": rIdx + 1 } as React.CSSProperties}
                  className="wally-badge-glint font-mono text-[12px] font-bold px-2.5 py-1 rounded-lg border border-[#171715]/20 bg-[#f3efe6] text-[#171715] shrink-0"
                >
                  {r.amount}
                </span>
              </div>
            ))}
          </div>

          {showFullPageButton && (
            <div className="pt-3 border-t border-[#171715]/12 flex justify-end">
              <Link
                href="/wally"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] pl-3 pr-4 border border-[#171715] bg-[#ffe79c] text-[#171715] text-[14px] font-bold shadow-[3px_3px_0_#171715] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ef82bb] shrink-0"
              >
                <img
                  src="/assets/wally/wally-icon.jpg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span>Visit Full Wally AI Page</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
