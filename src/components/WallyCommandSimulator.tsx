"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Terminal,
  Lock,
  FileCheck2,
  Pause,
  Play,
  ArrowUpRight,
} from "lucide-react";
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
  const [activeIdx, setActiveIdx] = useState(0);
  const [confirmedDraft, setConfirmedDraft] = useState(false);
  const [paused, setPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [seed, setSeed] = useState(0);

  const onEnter = useCallback(() => {
    setActiveIdx(0);
    setConfirmedDraft(false);
    setManualPaused(false);
    setSeed((s) => s + 1);
  }, []);

  useViewportRestart(simRef, onEnter, 0.08);

  useEffect(() => {
    if (!autoPlay || paused || manualPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WALLY_PROMPTS.length);
      setConfirmedDraft(false);
    }, 3800);
    return () => window.clearInterval(t);
  }, [autoPlay, paused, manualPaused, seed]);

  const activePrompt = WALLY_PROMPTS[activeIdx] ?? WALLY_PROMPTS[0];

  return (
    <section
      ref={simRef}
      id="wally-simulator"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-[24px] border border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[6px_6px_0_#171715]"
    >
      <div className="px-6 py-4 border-b border-[#171715] bg-[#cdebfa] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/wally/wally-icon.jpg"
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
            className="w-7 h-7 rounded-full object-cover"
          />
          <div>
            <h3 className="text-[17px] font-bold m-0 text-[#171715]">
              Interactive Wally Command Preview
            </h3>
            <p className="text-[12px] text-[#171715]/80 m-0">
              {autoPlay ? "Auto-playing real SME lookups & drafts — click any prompt to inspect" : "Select an everyday business question to preview tool execution"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {autoPlay && (
            <button
              type="button"
              onClick={() => setManualPaused((p) => !p)}
              aria-pressed={manualPaused}
              className="cursor-pointer inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold px-3 py-1.5 rounded-full border border-[#171715] bg-[#fffdf8] hover:bg-[#ffe79c]"
            >
              {manualPaused ? (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" /> Resume Autoplay
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" /> Autoplay ({activeIdx + 1}/{WALLY_PROMPTS.length})
                </>
              )}
            </button>
          )}
          <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8]">
            DETERMINISTIC DEMO
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Prompt Picker */}
        <div className="lg:col-span-5 min-w-0 space-y-2.5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#615e57] m-0">
            1. Pick a prompt
          </p>
          {WALLY_PROMPTS.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setManualPaused(true);
                  setActiveIdx(idx);
                  setConfirmedDraft(false);
                }}
                className={`w-full text-left cursor-pointer rounded-xl border p-3.5 transition-all ${
                  active
                    ? `border-[#171715] ${item.accent} shadow-[3px_3px_0_#171715]`
                    : "border-[#171715]/20 bg-[#f3efe6]/55 hover:border-[#171715]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#171715]">
                    {item.chip}
                  </span>
                  {active && <Sparkles className="w-3.5 h-3.5 text-[#171715]" aria-hidden="true" />}
                </div>
                <p className="text-[13.5px] font-semibold text-[#171715] m-0 leading-[1.38]">
                  “{item.prompt}”
                </p>
              </button>
            );
          })}
        </div>

        {/* Response Workbench */}
        <div
          key={activePrompt.id}
          className="animate-card-arrive lg:col-span-7 min-w-0 rounded-2xl border border-[#171715] bg-[#f3efe6]/60 p-4 sm:p-5 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-4">
            <div className="rounded-xl border border-[#171715]/25 bg-[#171715] text-[#fffdf8] p-3 font-mono text-[11.5px] flex items-center gap-2 overflow-x-auto">
              <Terminal className="w-3.5 h-3.5 text-[#00ad68] shrink-0" aria-hidden="true" />
              <span className="truncate">{activePrompt.tool}</span>
            </div>

            <div className="rounded-xl border border-[#171715] bg-[#fffdf8] p-4 space-y-3">
              <div className="flex items-start gap-2.5">
                <img
                  src="/assets/wally/wally-icon.jpg"
                  alt=""
                  width={26}
                  height={26}
                  aria-hidden="true"
                  className="w-[26px] h-[26px] rounded-full object-cover shrink-0 mt-0.5"
                />
                <p className="text-[13.5px] leading-[1.5] text-[#171715] font-medium m-0">
                  {activePrompt.summary}
                </p>
              </div>

              <div className="divide-y divide-[#171715]/12 border-t border-[#171715]/12 pt-2">
                {activePrompt.rows.map((r) => (
                  <div key={r.label} className="py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[13px] font-bold text-[#171715]">{r.label}</div>
                      <div className="text-[11.5px] text-[#615e57]">{r.meta}</div>
                    </div>
                    <span className="font-mono text-[12px] font-bold px-2.5 py-1 rounded-lg border border-[#171715]/20 bg-[#f3efe6] text-[#171715] shrink-0">
                      {r.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#171715]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setManualPaused(true);
                  setConfirmedDraft(true);
                }}
                className={`cursor-pointer inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-xl border border-[#171715] text-[12.5px] font-bold shrink-0 transition-all ${
                  confirmedDraft
                    ? "bg-[#00ad68] text-[#171715]"
                    : "bg-[#171715] text-[#fffdf8] hover:bg-[#00ad68] hover:text-[#171715]"
                }`}
              >
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                {confirmedDraft ? "Confirmed in Simulation!" : activePrompt.actionLabel}
              </button>
              <span className="text-[12px] text-[#615e57] inline-flex items-center gap-1.5 text-left leading-tight">
                <Lock className="w-3.5 h-3.5 text-[#171715] shrink-0" aria-hidden="true" />
                <span>Human confirmation required before committing ledgers</span>
              </span>
            </div>

            {showFullPageButton && (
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
