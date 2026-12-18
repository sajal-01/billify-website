"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Languages } from "lucide-react";
import { WallyCommandSimulator } from "./WallyCommandSimulator";

const AGENT_MODES = [
  {
    id: "ask",
    name: "Ask for approval",
    status: "LIVE DEFAULT · BASELINE P13",
    cardBg: "bg-[#cdebfa]",
    tagBg: "bg-[#171715] text-[#fffdf8]",
    summary: "You stay on every steering wheel. Wally searches live ledgers and prepares drafts; you click once to issue or post.",
    rules: [
      "Read queries & source citations run immediately",
      "Document drafts are created safely in review state",
      "Zero ledger postings or stock deductions happen without your explicit confirmation",
    ],
  },
  {
    id: "approve-for-me",
    name: "Approve for me",
    status: "AGENT-MEGA · IN DEVELOPMENT",
    cardBg: "bg-[#ffe79c]",
    tagBg: "bg-[#fffdf8] text-[#171715]",
    summary: "Scoped autonomy for repetitive counter/office tasks while risky financial changes automatically pause for sign-off.",
    rules: [
      "Low-risk reads and routine reminder preparation execute per workspace rules",
      "High-value invoices, credit limits, and tax overrides stay gated behind your prompt",
      "Every action carries an immutable actor + timestamp audit trail",
    ],
  },
  {
    id: "full-access",
    name: "Full access",
    status: "AGENT-MEGA · OPT-IN POWER MODE",
    cardBg: "bg-[#f7c5df]",
    tagBg: "bg-[#fffdf8] text-[#171715]",
    summary: "Chained multi-step workflows inside your local workspace—matching bills, creating drafts, and flagging GST discrepancies end-to-end.",
    rules: [
      "Runs strictly inside local role permissions and deterministic tax/ledger formulas",
      "Hard safety guardrails still block unverified external bank/portal auto-filing",
      "Instant one-click pause or revert inside the Wally activity timeline",
    ],
  },
];

const INDIAN_LANGUAGES = [
  { lang: "Hindi", script: "हिन्दी", bg: "bg-[#ffe79c]" },
  { lang: "Bengali", script: "বাংলা", bg: "bg-[#cdebfa]" },
  { lang: "Tamil", script: "தமிழ்", bg: "bg-[#d5f5e5]" },
  { lang: "Telugu", script: "తెలుగు", bg: "bg-[#f7c5df]" },
  { lang: "Marathi", script: "मराठी", bg: "bg-[#ffd7cc]" },
  { lang: "Gujarati", script: "ગુજરાતી", bg: "bg-[#ffe79c]" },
  { lang: "Kannada", script: "ಕನ್ನಡ", bg: "bg-[#cdebfa]" },
  { lang: "Malayalam", script: "മലയാളം", bg: "bg-[#d5f5e5]" },
  { lang: "Punjabi", script: "ਪੰਜਾਬੀ", bg: "bg-[#f7c5df]" },
];

export function WallyShowcaseClient() {
  const [activeModeId, setActiveModeId] = useState("ask");
  const activeMode = AGENT_MODES.find((m) => m.id === activeModeId) ?? AGENT_MODES[0];

  return (
    <div className="space-y-12">
      {/* Shared Autoplay/Interactive Command Simulator */}
      <WallyCommandSimulator autoPlay={true} showFullPageButton={false} />

      {/* Colorful 3-Mode Selector Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.09em] text-[#615e57] mb-1">
              CONTROL &amp; AUTONOMY MODES
            </p>
            <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.03em] m-0">
              Pick how much autonomy Wally gets locally
            </h2>
          </div>
          <span className="text-[12.5px] text-[#615e57]">
            Committed baseline P13 runs in Ask for approval; AGENT-MEGA modes in active development
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AGENT_MODES.map((m) => {
            const active = m.id === activeModeId;
            return (
              <div
                key={m.id}
                onClick={() => setActiveModeId(m.id)}
                className={`cursor-pointer rounded-2xl border border-[#171715] ${m.cardBg} p-5 flex flex-col justify-between transition-all ${
                  active ? "shadow-[6px_6px_0_#171715] -translate-y-1" : "opacity-90 hover:opacity-100"
                }`}
              >
                <div>
                  <span className={`inline-block font-mono text-[9.5px] font-bold px-2.5 py-0.5 rounded-full border border-[#171715] ${m.tagBg}`}>
                    {m.status}
                  </span>
                  <h3 className="text-[21px] font-bold tracking-[-0.02em] mt-3 mb-2 text-[#171715]">
                    {m.name}
                  </h3>
                  <p className="text-[13.5px] leading-[1.5] text-[#171715]/85 m-0">{m.summary}</p>
                  <ul className="mt-4 space-y-2 p-0 list-none">
                    {m.rules.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-[12.5px] text-[#171715]">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
        <div className="rounded-xl border border-[#171715]/25 bg-[#fffdf8] px-4 py-3 text-[13px] text-[#171715]">
          <strong>Active preview:</strong> {activeMode.name} — {activeMode.summary}
        </div>
      </section>

      {/* Colorful 9 Indian Languages Roadmap Strip */}
      <section className="rounded-[24px] border border-[#171715] bg-[#fffdf8] p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1955d7]">
              <Languages className="w-4 h-4" aria-hidden="true" /> MULTILINGUAL ROADMAP
            </span>
            <h2 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.03em] mt-1 mb-0">
              Built to speak 9 Indian languages cleanly
            </h2>
          </div>
          <span className="font-mono text-[10.5px] font-bold px-3 py-1 rounded-full border border-[#171715] bg-[#ffe79c]">
            PLANNED SUPPORT · REGIONAL COUNTERS
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {INDIAN_LANGUAGES.map((l) => (
            <div
              key={l.lang}
              className={`w-[calc(50%-6px)] sm:w-[172px] md:w-[188px] rounded-xl border border-[#171715] ${l.bg} px-3 pt-3.5 pb-4 text-center transition-transform hover:-translate-y-0.5 flex flex-col items-center justify-center`}
            >
              <div className="text-[16px] font-bold leading-snug text-[#171715] break-keep">{l.script}</div>
              <div className="font-mono text-[10.5px] font-bold leading-normal text-[#171715]/80 mt-1">{l.lang}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#171715]/20 bg-[#f3efe6] p-4 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <span className="inline-flex items-center gap-2 text-[#171715]">
            <ShieldCheck className="w-4 h-4 text-[#00ad68]" aria-hidden="true" />
            <strong>Same strict engine:</strong> Regional prompts map to the exact same verified GST rules, party balances, and audit records.
          </span>
          <Link href="/release-notes" className="font-bold underline hover:opacity-70">
            Track milestones →
          </Link>
        </div>
      </section>
    </div>
  );
}
