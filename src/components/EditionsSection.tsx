"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Pause,
  Play,
  ArrowLeftRight,
  HardDrive,
  Cloud,
} from "lucide-react";
import { EDITIONS, EDITION_COMPARISON } from "@/data/billify";
import { PixelArrow } from "./PixelIcons";
import { useViewportRestart } from "@/lib/useViewportRestart";

export function EditionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<"offline" | "cloud" | null>(null);
  const [compIndex, setCompIndex] = useState(0);
  const [compPaused, setCompPaused] = useState(false);
  const [compManualPaused, setCompManualPaused] = useState(false);
  const [restartSeed, setRestartSeed] = useState(0);

  const handleViewportEnter = useCallback(() => {
    setCompIndex(0);
    setCompManualPaused(false);
    setRestartSeed((s) => s + 1);
  }, []);

  useViewportRestart(sectionRef, handleViewportEnter, 0.08);

  useEffect(() => {
    if (compPaused || compManualPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const timer = window.setInterval(() => {
      setCompIndex((prev) => (prev + 1) % EDITION_COMPARISON.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [compPaused, compManualPaused, restartSeed]);

  const activeRow = EDITION_COMPARISON[compIndex] ?? EDITION_COMPARISON[0];

  return (
    <section
      ref={sectionRef}
      id="editions"
      aria-labelledby="family-title"
      className="cv-auto relative border-b border-[#171715] bg-[#f3efe6] overflow-hidden"
    >
      {/* Ambient Radial Glow & Grain (responds smoothly to hover) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[-8%] top-[12%] bottom-[-6%] blur-[64px] transition-all duration-700 ${
          hoveredId === "cloud"
            ? "bg-[radial-gradient(40%_52%_at_50%_56%,rgba(255,197,27,0.46),transparent_70%),radial-gradient(26%_36%_at_84%_24%,rgba(255,197,27,0.24),transparent_74%)]"
            : hoveredId === "offline"
            ? "bg-[radial-gradient(40%_52%_at_50%_56%,rgba(157,220,246,0.52),transparent_70%),radial-gradient(26%_36%_at_84%_24%,rgba(157,220,246,0.26),transparent_74%)]"
            : "bg-[radial-gradient(36%_48%_at_30%_56%,rgba(157,220,246,0.34),transparent_70%),radial-gradient(36%_48%_at_70%_56%,rgba(255,197,27,0.3),transparent_70%)]"
        }`}
      />
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] pt-[clamp(66px,8vw,112px)] pb-[clamp(74px,8.4vw,120px)]">
        {/* Heading with permanent highlight bars on both editions (no hover toggling) */}
        <div className="text-center max-w-[1000px] mx-auto mb-10">
          <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-5 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
            EXACTLY TWO EDITIONS · WINDOWS &amp; ANDROID PLATFORMS
          </p>
          <h2
            id="family-title"
            className="text-[clamp(32px,3.8vw,58px)] font-semibold tracking-[-0.05em] leading-[1.06] text-balance m-0"
          >
            Choose{" "}
            <span
              onMouseEnter={() => setHoveredId("offline")}
              onMouseLeave={() => setHoveredId(null)}
              className="font-serif italic font-medium px-1.5 rounded text-[#143746] bg-[linear-gradient(180deg,transparent_54%,rgba(157,220,246,0.62)_54%_92%,transparent_92%)]"
            >
              Billify OFFLINE
            </span>{" "}
            locally, or{" "}
            <span
              onMouseEnter={() => setHoveredId("cloud")}
              onMouseLeave={() => setHoveredId(null)}
              className="font-serif italic font-medium px-1.5 rounded text-[#513d0c] bg-[linear-gradient(180deg,transparent_54%,rgba(255,197,27,0.62)_54%_92%,transparent_92%)]"
            >
              Billify CLOUD
            </span>{" "}
            when it launches.
          </h2>
          <p className="mt-4 text-[15.5px] md:text-[17px] text-[#615e57] max-w-[680px] mx-auto">
            Windows and Android are target device platforms—not separate Mobile, AI, Pro, or Enterprise editions.
          </p>
        </div>

        {/* Two Edition Feature Cards — Uniform Headers + Pure Hover-Triggered Highlighting */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {EDITIONS.map((ed) => {
            const isHovered = hoveredId === ed.id;
            const isOffline = ed.id === "offline";
            return (
              <article
                key={ed.id}
                onMouseEnter={() => setHoveredId(ed.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`rounded-[20px] border-2 bg-[#fffdf8] overflow-hidden flex flex-col transition-all duration-300 ${
                  isOffline
                    ? isHovered
                      ? "border-[#171715] -translate-y-1.5 shadow-[6px_6px_0_#9ddcf6,-2px_-2px_0_#171715]"
                      : "border-[#171715]/80 shadow-[4px_4px_0_#cdebfa]"
                    : isHovered
                    ? "border-[#171715] -translate-y-1.5 shadow-[6px_6px_0_#ffc51b,-2px_-2px_0_#171715]"
                    : "border-[#171715]/80 shadow-[4px_4px_0_#ffe79c]"
                }`}
              >
                {/* Clear Identity Header Ribbon distinguishing OFFLINE vs CLOUD */}
                <div
                  className={`px-4 py-2.5 border-b border-[#171715] flex items-center justify-between gap-2 ${
                    isOffline ? "bg-[#171715] text-[#fffdf8]" : "bg-[#f3efe6] text-[#171715]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em]">
                    {isOffline ? (
                      <HardDrive className="w-3.5 h-3.5 text-[#00ad68]" aria-hidden="true" />
                    ) : (
                      <Cloud className="w-3.5 h-3.5 text-[#b45309]" aria-hidden="true" />
                    )}
                    {isOffline ? "EDITION 01 · STANDALONE LOCAL PC" : "EDITION 02 · CONNECTED MULTI-BRANCH"}
                  </span>
                  <span
                    className={`font-mono text-[9.5px] font-bold px-2.5 py-0.5 rounded-full border border-[#171715] ${
                      isOffline ? "bg-[#00ad68] text-[#171715]" : "bg-[#ffe79c] text-[#171715]"
                    }`}
                  >
                    {isOffline ? "AVAILABLE v0.1.0" : "ROADMAP WAITLIST"}
                  </span>
                </div>

                {/* Fixed-height Photo + Fixed-height Promise Band */}
                <div
                  className={`relative border-b border-[#171715] overflow-hidden ${
                    isOffline ? "bg-[#a7def5]" : "bg-[#ffce3a]"
                  }`}
                >
                  <div className="relative h-[230px] overflow-hidden border-b border-[#171715]/25">
                    <img
                      src={isOffline ? "/assets/editorial/edition-offline.jpg" : "/assets/editorial/edition-cloud.jpg"}
                      alt={
                        isOffline
                          ? "Billify OFFLINE local counter desk with Windows laptop, barcode scanner, thermal printer, and local storage safe"
                          : "Billify CLOUD connected warehouse godown, retail counter, and tablet synced across branches"
                      }
                      width={1152}
                      height={864}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#171715]/35 via-transparent to-transparent pointer-events-none"
                    />
                    <span className="absolute top-3.5 left-4 font-pixel text-[17px] md:text-[19px] rounded-[9px] border border-[#171715] bg-[#fffdf8] px-3 py-1.5 shadow-[0_6px_14px_rgba(23,23,21,0.16)]">
                      {ed.name}
                    </span>
                    <span className="absolute top-4 right-4 font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] rounded-full border border-[#171715] bg-[#fffdf8] px-2.5 py-1 shadow-xs">
                      {ed.badge}
                    </span>
                  </div>

                  {/* Matched exact height promise band across both cards */}
                  <div className="h-auto md:h-[96px] px-5 md:px-6 py-4 flex items-center">
                    <p className="text-[15.5px] md:text-[16.5px] font-semibold leading-[1.38] text-[#171715] m-0">
                      {ed.promise}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 md:p-6 flex-1 flex flex-col gap-5">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#615e57]">
                      BEST FOR
                    </span>
                    <p className="text-[14px] font-semibold text-[#171715] mt-1 m-0">{ed.bestFor}</p>
                  </div>

                  <ul className="space-y-2.5 m-0 p-0 list-none">
                    {ed.highlights.map((h) => {
                      const match = /^\*\*(.+?)\*\*\s*(.+)$/.exec(h);
                      return (
                        <li key={h} className="flex items-start gap-2 text-[13.5px] leading-[1.42] text-[#171715]/85">
                          <CheckCircle2 className="w-4 h-4 text-[#00ad68] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            {match ? (
                              <>
                                <strong className="font-bold text-[#171715]">{match[1]}</strong> {match[2]}
                              </>
                            ) : (
                              h
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-auto pt-3 flex flex-wrap items-center gap-3">
                    <Link
                      href={ed.ctaHref}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13px] font-bold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#4285f4] transition-all"
                    >
                      {ed.ctaPrimary} <PixelArrow size={11} />
                    </Link>
                    <Link
                      href={ed.ctaSecondaryHref}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 border border-[#171715] bg-[#fffdf8] text-[#171715] text-[13px] font-bold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ffc51b] transition-all"
                    >
                      {ed.ctaSecondary}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Animated Interactive Comparison UI Stage (replaces static table) */}
        <div
          onMouseEnter={() => setCompPaused(true)}
          onMouseLeave={() => setCompPaused(false)}
          className="mt-12 rounded-[24px] border border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[6px_6px_0_#171715]"
        >
          {/* Header & Auto-Cycle Controls */}
          <div className="px-5 md:px-6 py-4 border-b border-[#171715] bg-[#f3efe6] flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#615e57] block mb-0.5 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
                INTERACTIVE COMPARISON STAGE
              </span>
              <h3 className="text-[19px] md:text-[22px] font-bold tracking-[-0.03em] m-0 text-[#171715]">
                OFFLINE vs CLOUD — Animated Side-by-Side Matrix
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10.5px] font-bold px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8]">
                {String(compIndex + 1).padStart(2, "0")} / {String(EDITION_COMPARISON.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setCompManualPaused((p) => !p)}
                aria-pressed={compManualPaused}
                className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#171715] bg-[#fffdf8] text-[11.5px] font-bold hover:bg-[#ffe79c] transition-colors"
              >
                {compManualPaused ? (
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

          {/* Clickable Dimension Tabs */}
          <div
            role="tablist"
            aria-label="Edition comparison dimensions"
            className="border-b border-[#171715] bg-[#fffdf8] flex overflow-x-auto scroll-smooth"
          >
            {EDITION_COMPARISON.map((row, idx) => {
              const active = idx === compIndex;
              return (
                <button
                  key={row.dimension}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCompManualPaused(true);
                    setCompIndex(idx);
                  }}
                  className={`relative shrink-0 px-4 py-3 text-[12.5px] font-bold whitespace-nowrap border-r border-[#171715]/15 last:border-r-0 cursor-pointer transition-colors ${
                    active
                      ? "bg-[#171715] text-[#fffdf8] after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-[#00ad68]"
                      : "text-[#615e57] hover:bg-[#f3efe6] hover:text-[#171715]"
                  }`}
                >
                  <span className="font-mono text-[10px] mr-1.5 opacity-65">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {row.dimension}
                </button>
              );
            })}
          </div>

          {/* Animated Comparison Duel Panel */}
          <div className="p-5 md:p-7 bg-[linear-gradient(180deg,#fffdf8_0%,#f3efe6_100%)]">
            <div className="flex items-center justify-center mb-5">
              <div
                key={`dim-pill-${activeRow.dimension}`}
                className="animate-card-arrive inline-flex items-center gap-2 rounded-full border border-[#171715] bg-[#fffdf8] px-4 py-1.5 shadow-[3px_3px_0_#171715]"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#1955d7]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#171715]">
                  Comparing: {activeRow.dimension}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              {/* Left Comparison Card: Billify OFFLINE */}
              <div
                key={`off-${activeRow.dimension}`}
                className="animate-card-arrive rounded-2xl border-2 border-[#171715] bg-[#cdebfa]/65 p-5 md:p-6 flex flex-col justify-between shadow-[4px_4px_0_#9ddcf6]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8]">
                      <HardDrive className="w-3.5 h-3.5 text-[#00ad68]" aria-hidden="true" />
                      Billify OFFLINE
                    </span>
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#00ad68] text-[#171715] border border-[#171715]">
                      LOCAL BASELINE v0.1.0
                    </span>
                  </div>
                  <h4 className="text-[18px] font-bold tracking-[-0.02em] mb-2 text-[#171715]">
                    {activeRow.dimension}
                  </h4>
                  <p className="text-[15px] leading-[1.52] text-[#171715]/85 m-0">
                    <strong className="font-bold text-[#171715]">{activeRow.offlineLead}</strong>{" "}
                    {activeRow.offline}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#171715]/15 flex items-center justify-between text-[12px] font-bold">
                  <span className="text-[#143746]">Runs locally on your PC</span>
                  <Link href="/download" className="underline underline-offset-4 hover:opacity-70">
                    Download v0.1.0 →
                  </Link>
                </div>
              </div>

              {/* Right Comparison Card: Billify CLOUD */}
              <div
                key={`cld-${activeRow.dimension}`}
                className="animate-card-arrive rounded-2xl border-2 border-[#171715] bg-[#ffe79c]/75 p-5 md:p-6 flex flex-col justify-between shadow-[4px_4px_0_#ffc51b]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8]">
                      <Cloud className="w-3.5 h-3.5 text-[#b45309]" aria-hidden="true" />
                      Billify CLOUD
                    </span>
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#fffdf8] text-[#171715] border border-[#171715]">
                      PLANNED ROADMAP
                    </span>
                  </div>
                  <h4 className="text-[18px] font-bold tracking-[-0.02em] mb-2 text-[#171715]">
                    {activeRow.dimension}
                  </h4>
                  <p className="text-[15px] leading-[1.52] text-[#171715]/85 m-0">
                    <strong className="font-bold text-[#171715]">{activeRow.cloudLead}</strong>{" "}
                    {activeRow.cloud}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#171715]/15 flex items-center justify-between text-[12px] font-bold">
                  <span className="text-[#513d0c]">Multi-branch &amp; gated APIs</span>
                  <Link href="/cloud" className="underline underline-offset-4 hover:opacity-70">
                    Cloud roadmap →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
