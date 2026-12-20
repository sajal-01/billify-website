"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Cloud,
  Wifi,
  WifiOff,
  ShieldCheck,
  Users,
  Sparkles,
  CheckCircle2,
  Pause,
  Play,
} from "lucide-react";
import { FeatureAnimatedSvg, type AnimatedVisualKind } from "./FeatureAnimatedSvg";
import { PixelArrow } from "./PixelIcons";
import { useViewportRestart } from "@/lib/useViewportRestart";

const BRANCH_ROLES = [
  {
    id: "owner",
    label: "Business Owner (MFA + All Branches)",
    bg: "bg-[#ffe79c]",
    permissions: [
      "Switch across all enrolled branches, FY ledgers, and shared warehouses",
      "Enforce MFA / step-up confirmation for price overrides and deletions",
      "Full team invitations, instant offboarding, and hosted DB recovery triggers",
    ],
  },
  {
    id: "cashier",
    label: "Branch Cashier (POS & Counter Only)",
    bg: "bg-[#cdebfa]",
    permissions: [
      "Scoped strictly to assigned branch counter POS & local enrolled queue",
      "Blocked from editing purchase cost prices or deleting historical ledgers",
      "Automatic queued invoice reconciliation when internet link drops & restores",
    ],
  },
  {
    id: "ca",
    label: "Chartered Accountant (Read + GST Exports)",
    bg: "bg-[#b7e8d0]",
    permissions: [
      "Audit-linked Trial Balance, P&L, Day Book, and Balance Sheet access",
      "GSTR-1 V2.2, GSTR-3B working tables, and IMS V2.0 purchase recon export",
      "Zero accidental billing edits — read & review approvals cleanly separated",
    ],
  },
] as const;

const CLOUD_CARDS: {
  tag: string;
  title: string;
  highlight: string;
  bold: string;
  italic: string;
  body: string;
  image: string;
  svgKind: AnimatedVisualKind;
  bg: string;
  highlightHex: string;
}[] = [
  {
    tag: "WORKSPACE SYNC",
    title: "Shared workspace & branch controls",
    highlight: "Multi-branch visibility",
    bold: "MFA & role-scoped permissions",
    italic: "without leaking branch records",
    body: "Switch cleanly between financial years, outlets, and shared godowns with invited users, step-up authentication, and granular field-level restrictions.",
    image: "/assets/editorial/edition-cloud.jpg",
    svgKind: "cloud-sync",
    bg: "bg-[#cdebfa]",
    highlightHex: "rgba(157, 220, 246, 0.72)",
  },
  {
    tag: "RESILIENT POS",
    title: "Enrolled offline checkout & reconnect",
    highlight: "Keep billing during fiber cuts",
    bold: "conflict-safe queue sync",
    italic: "built for noisy Indian retail Wi-Fi",
    body: "Approved counter terminals cache active catalogue and stock locally so billing continues offline, then reconcile cleanly upon reconnect.",
    image: "/assets/industries/retail.jpg",
    svgKind: "cloud-offline",
    bg: "bg-[#ffe79c]",
    highlightHex: "rgba(255, 197, 27, 0.58)",
  },
  {
    tag: "PROVIDER GATES",
    title: "Gated GST, IRP, WhatsApp & OCR",
    highlight: "Zero shortcuts on compliance",
    bold: "API provider sign-offs & audit trails",
    italic: "released progressively per gate",
    body: "Planned authorized IRP e-invoice/e-way submissions, bank feeds, OCR bill inbox, and WhatsApp Business alerts ship only as each compliance gate clears.",
    image: "/assets/industries/wholesale.jpg",
    svgKind: "cloud-apis",
    bg: "bg-[#f8cde3]",
    highlightHex: "rgba(239, 130, 187, 0.55)",
  },
  {
    tag: "TRANSPARENT TERMS",
    title: "Honest waitlist & commercial rollout",
    highlight: "Zero fake launch timers",
    bold: "verified recovery before pricing",
    italic: "local OFFLINE stays yours regardless",
    body: "No synthetic seat caps, dummy pricing tiers, or guessed dates are published until tenant backup/restore and commercial SLAs pass acceptance.",
    image: "/assets/industries/accountants.jpg",
    svgKind: "accounting",
    bg: "bg-[#b7e8d0]",
    highlightHex: "rgba(0, 173, 104, 0.38)",
  },
];

export function CloudExperienceClient() {
  const simRef = useRef<HTMLDivElement>(null);
  const [offlineQueued, setOfflineQueued] = useState(false);
  const [syncPulseCount, setSyncPulseCount] = useState(1);
  const [roleIdx, setRoleIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [seed, setSeed] = useState(0);

  const onEnter = useCallback(() => {
    setOfflineQueued(false);
    setRoleIdx(0);
    setSyncPulseCount(1);
    setManualPaused(false);
    setSeed((s) => s + 1);
  }, []);

  useViewportRestart(simRef, onEnter, 0.08);

  useEffect(() => {
    if (paused || manualPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const t = window.setInterval(() => {
      setSyncPulseCount((c) => (c % 9) + 1);
      setRoleIdx((r) => (r + 1) % BRANCH_ROLES.length);
    }, 3200);
    return () => window.clearInterval(t);
  }, [paused, manualPaused, seed]);

  const activeRole = BRANCH_ROLES[roleIdx] ?? BRANCH_ROLES[0];

  return (
    <div className="space-y-12">
      {/* Animated Multi-Branch Sync Simulator */}
      <section
        ref={simRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="rounded-[24px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[6px_6px_0_#171715]"
      >
        <div className="px-5 md:px-6 py-4 border-b border-[#171715] bg-[#ffe79c] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Cloud className="w-5 h-5 text-[#171715]" aria-hidden="true" />
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#171715]/80 block">
                INTERACTIVE CLOUD TOPOLOGY PREVIEW · ROADMAP SIMULATION
              </span>
              <h2 className="text-[18px] font-bold tracking-[-0.02em] m-0 text-[#171715]">
                How Enrolled Counters, Warehouses &amp; CA Access Will Sync
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOfflineQueued((q) => !q)}
              className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#171715] text-[12px] font-bold transition-colors ${
                offlineQueued ? "bg-[#f36b50] text-[#fffdf8]" : "bg-[#00ad68] text-[#171715]"
              }`}
            >
              {offlineQueued ? (
                <>
                  <WifiOff className="w-3.5 h-3.5" aria-hidden="true" /> Counter Offline (Queued) — Tap to Reconnect
                </>
              ) : (
                <>
                  <Wifi className="w-3.5 h-3.5" aria-hidden="true" /> Simulate Counter Offline Drop
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setManualPaused((p) => !p)}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#171715] bg-[#fffdf8] text-[12px] font-bold hover:bg-[#cdebfa]"
            >
              {manualPaused ? (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" /> Resume
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" /> Pause
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Animated Node Topology + Role Access Switcher */}
        <div className="p-5 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[linear-gradient(180deg,#fffdf8_0%,#f3efe6_100%)]">
          {/* Animated Topology Diagram */}
          <div className="lg:col-span-6 min-w-0 rounded-2xl border-2 border-[#171715] bg-[#fffdf8] p-4 sm:p-5 shadow-[4px_4px_0_#171715] space-y-5">
            <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase text-[#615e57]">
              <span>PLANNED SYNC TOPOLOGY</span>
              <span className={`px-2 py-0.5 rounded-full border border-[#171715] ${offlineQueued ? "bg-[#ffd7cc] text-[#171715]" : "bg-[#b7e8d0] text-[#171715]"}`}>
                {offlineQueued ? "LOCAL QUEUE ACTIVE (14 BILLS)" : `SYNC HEARTBEAT #0${syncPulseCount}`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center">
              <div className="rounded-xl border border-[#171715] bg-[#cdebfa] p-3">
                <div className="text-[12px] font-bold text-[#171715]">Main Counter</div>
                <div className="font-mono text-[10px] text-[#615e57] mt-0.5">
                  {offlineQueued ? "Offline POS cache" : "Live Windows POS"}
                </div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <FeatureAnimatedSvg kind={offlineQueued ? "cloud-offline" : "cloud-sync"} size="lg" />
                <span className="font-mono text-[9.5px] font-bold mt-1 text-[#171715]">
                  {offlineQueued ? "STORING LOCALLY" : "DELTA SYNC ACTIVE"}
                </span>
              </div>

              <div className="rounded-xl border border-[#171715] bg-[#ffe79c] p-3">
                <div className="text-[12px] font-bold text-[#171715]">Cloud Tenant Hub</div>
                <div className="font-mono text-[10px] text-[#615e57] mt-0.5">
                  {offlineQueued ? "Awaiting reconnect" : "Hosted recovery"}
                </div>
              </div>
            </div>

            <p className="text-[13px] leading-[1.5] text-[#171715]/85 m-0 rounded-xl border border-dashed border-[#171715]/30 bg-[#f3efe6] px-3.5 py-2.5">
              {offlineQueued ? (
                <>
                  <strong>Resilient counter mode:</strong> When broadband drops, enrolled counters keep issuing GST bills locally and upload a{" "}
                  <em className="font-serif italic">conflict-safe sequence batch</em> once online.
                </>
              ) : (
                <>
                  <strong>Connected branch sync:</strong> Issued invoices, godown stock transfers, and receipts replicate across{" "}
                  <em className="font-serif italic">approved branches &amp; CA views</em>.
                </>
              )}
            </p>
          </div>

          {/* Animated Role-Permission Explorer */}
          <div className="lg:col-span-6 min-w-0 space-y-4">
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#171715]">
              <Users className="w-4 h-4 text-[#1955d7]" aria-hidden="true" />
              Role, Branch &amp; Field Access Preview
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Planned Cloud roles">
              {BRANCH_ROLES.map((r, idx) => {
                const selected = idx === roleIdx;
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setManualPaused(true);
                      setRoleIdx(idx);
                    }}
                    className={`cursor-pointer px-3 py-1.5 rounded-full border text-[12px] font-bold transition-all ${
                      selected
                        ? `border-[#171715] ${r.bg} shadow-[2px_2px_0_#171715] underline decoration-2 underline-offset-4`
                        : "border-[#171715]/25 bg-[#fffdf8] text-[#615e57] hover:border-[#171715]"
                    }`}
                  >
                    {r.label.split("(")[0].trim()}
                  </button>
                );
              })}
            </div>

            <div key={activeRole.id} className={`animate-card-arrive rounded-2xl border-2 border-[#171715] ${activeRole.bg} p-5 shadow-[4px_4px_0_#171715]`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <strong className="text-[16px] text-[#171715]">{activeRole.label}</strong>
                <ShieldCheck className="w-4 h-4 text-[#171715] shrink-0" aria-hidden="true" />
              </div>
              <ul className="space-y-2 m-0 p-0 list-none">
                {activeRole.permissions.map((perm) => (
                  <li key={perm} className="flex items-start gap-2 text-[13.5px] leading-[1.45] text-[#171715]">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{perm}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Colorful Roadmap Architecture Cards with Photos, Animated SVGs & Permanent Shadows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CLOUD_CARDS.map((card) => (
          <article
            key={card.title}
            className="rounded-[22px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden flex flex-col justify-between shadow-[5px_5px_0_#171715]"
          >
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#171715] bg-[#e7e1d4]">
                <img
                  src={card.image}
                  alt={card.title}
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <span className={`absolute top-3 left-3 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#171715] ${card.bg}`}>
                  {card.tag}
                </span>
                <div className="absolute bottom-3 right-3 rounded-2xl border-2 border-[#171715] bg-[#fffdf8] p-1.5 shadow-[3px_3px_0_#171715]">
                  <FeatureAnimatedSvg kind={card.svgKind} size="sm" />
                </div>
              </div>

              <div className={`px-5 py-4 border-b border-[#171715] ${card.bg}`}>
                <h2 className="text-[21px] font-bold tracking-[-0.025em] m-0 text-[#171715]">
                  {card.title}
                </h2>
              </div>

              <div className="p-5 space-y-3">
                <p className="text-[14.5px] leading-[1.58] text-[#171715] m-0">
                  <mark
                    className="font-bold text-[#171715] px-1 rounded bg-transparent"
                    style={{
                      background: `linear-gradient(180deg, transparent 52%, ${card.highlightHex} 52% 95%, transparent 95%)`,
                    }}
                  >
                    {card.highlight}
                  </mark>{" "}
                  with <strong>{card.bold}</strong> —{" "}
                  <em className="font-serif italic font-medium text-[15.5px]">{card.italic}.</em>
                </p>
                <p className="text-[13.5px] leading-[1.52] text-[#615e57] m-0">{card.body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Prominent Waitlist vs Use Offline Today Action Strip */}
      <div className="rounded-[24px] border-2 border-[#171715] bg-[#ffe79c] p-6 md:p-8 shadow-[6px_6px_0_#171715] flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-[680px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#171715]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            START LOCALLY TODAY, UPGRADE WHEN CLOUD SHIPS
          </span>
          <h3 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.03em] mt-1 mb-1">
            Billify CLOUD waitlist is open — use <em className="font-serif italic">Billify OFFLINE</em> in the meantime.
          </h3>
          <p className="text-[14px] text-[#171715]/80 m-0">
            Portable <code className="font-mono">.billify</code> archives let your business keep all customer ledgers, items, and GST history without lock-in.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/#get-started"
            className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-none border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13.5px] font-bold hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#00ad68] transition-all"
          >
            Join Cloud Waitlist <PixelArrow size={11} />
          </Link>
          <Link
            href="/download"
            className="inline-flex items-center gap-2 min-h-[46px] px-4 rounded-none border border-[#171715] bg-[#fffdf8] text-[#171715] text-[13.5px] font-bold hover:bg-[#cdebfa]"
          >
            Download OFFLINE v0.1.0
          </Link>
        </div>
      </div>
    </div>
  );
}
