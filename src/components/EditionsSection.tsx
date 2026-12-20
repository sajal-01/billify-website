"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { HardDrive, Cloud } from "lucide-react";
import { EDITIONS, EDITION_COMPARISON } from "@/data/billify";
import { PixelArrow } from "./PixelIcons";

export function EditionsSection() {
  const [hoveredId, setHoveredId] = useState<"offline" | "cloud" | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const scrollStripRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0 });

  const handleMousePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only handle mouse drag here; keep touch/pen swipes 100% native for iOS/Android momentum scrolling
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scrollStripRef.current;
    if (!el) return;
    dragStateRef.current = { active: true, startX: e.clientX, startScrollLeft: el.scrollLeft };
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const handleMousePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const el = scrollStripRef.current;
    if (!el) return;
    el.scrollLeft = dragStateRef.current.startScrollLeft - (e.clientX - dragStateRef.current.startX);
  };

  const handleMousePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    const el = scrollStripRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="editions"
      aria-labelledby="family-title"
      className="relative border-b border-[#171715] bg-[#f3efe6] overflow-x-clip"
    >
      {/* Ambient Radial Glow & Grain (isolated so section never clips horizontal scroll gestures) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute inset-x-[-8%] top-[12%] bottom-[-6%] blur-[64px] transition-all duration-700 ${
            hoveredId === "cloud"
              ? "bg-[radial-gradient(40%_52%_at_50%_56%,rgba(255,197,27,0.46),transparent_70%),radial-gradient(26%_36%_at_84%_24%,rgba(255,197,27,0.24),transparent_74%)]"
              : hoveredId === "offline"
              ? "bg-[radial-gradient(40%_52%_at_50%_56%,rgba(157,220,246,0.52),transparent_70%),radial-gradient(26%_36%_at_84%_24%,rgba(157,220,246,0.26),transparent_74%)]"
              : "bg-[radial-gradient(36%_48%_at_30%_56%,rgba(157,220,246,0.34),transparent_70%),radial-gradient(36%_48%_at_70%_56%,rgba(255,197,27,0.3),transparent_70%)]"
          }`}
        />
        <div className="grain-overlay absolute inset-0 opacity-30 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] pt-[clamp(66px,8vw,112px)]">
        {/* Section Heading */}
        <div className="text-center max-w-[1000px] mx-auto mb-10">
          <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-5 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
            START LOCAL TODAY · SCALE TO CLOUD ANYTIME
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
            One complete GST billing, stock &amp; accounting engine—zero feature paywalls, per-AI add-ons, or forced cloud lock-in.
          </p>
        </div>

        {/* Two Edition Feature Cards — Top version-colored header replacing Edition text, clean chip-free images, pre-highlighted on mobile */}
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
                      ? "border-[#171715] lg:-translate-y-1.5 shadow-[6px_6px_0_#9ddcf6,-2px_-2px_0_#171715]"
                      : "border-[#171715] lg:border-[#171715]/80 shadow-[6px_6px_0_#9ddcf6,-2px_-2px_0_#171715] lg:shadow-[4px_4px_0_#cdebfa]"
                    : isHovered
                    ? "border-[#171715] lg:-translate-y-1.5 shadow-[6px_6px_0_#ffc51b,-2px_-2px_0_#171715]"
                    : "border-[#171715] lg:border-[#171715]/80 shadow-[6px_6px_0_#ffc51b,-2px_-2px_0_#171715] lg:shadow-[4px_4px_0_#ffe79c]"
                }`}
              >
                {/* Top Version Header Bar in Blue (OFFLINE) or Yellow (CLOUD) */}
                <div
                  className={`px-4 py-3 border-b border-[#171715] flex items-center justify-between gap-2 ${
                    isOffline ? "bg-[#a7def5] text-[#171715]" : "bg-[#ffce3a] text-[#171715]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 font-pixel text-[16px] md:text-[18px] font-bold tracking-[-0.02em]">
                    {isOffline ? (
                      <HardDrive className="w-4 h-4 text-[#171715]" aria-hidden="true" />
                    ) : (
                      <Cloud className="w-4 h-4 text-[#171715]" aria-hidden="true" />
                    )}
                    {isOffline ? "OFFLINE" : "CLOUD"}
                  </span>
                  <span
                    className={`font-mono text-[9.5px] font-bold px-2.5 py-0.5 rounded-full border border-[#171715] ${
                      isOffline ? "bg-[#00ad68] text-[#171715]" : "bg-[#fffdf8] text-[#171715]"
                    }`}
                  >
                    {isOffline ? "AVAILABLE v0.1.0" : "ROADMAP WAITLIST"}
                  </span>
                </div>

                {/* Clean Photo (zero floating chips) + Matched-Height Promise Band */}
                <div
                  className={`relative flex-1 overflow-hidden ${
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
                      className="w-full h-full object-cover object-center transition-transform duration-500 lg:hover:scale-[1.03]"
                    />
                  </div>

                  {/* Matched exact height promise band across both cards */}
                  <div className="h-auto md:h-[96px] px-5 md:px-6 py-4 flex items-center">
                    <p className="text-[15.5px] md:text-[16.5px] font-semibold leading-[1.38] text-[#171715] m-0">
                      {ed.promise}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Static Scrollable Horizontal Single-Line OFFLINE vs CLOUD Comparison — direct full-width child, non-selectable text, native touch swipe + mouse drag */}
      <div
        ref={scrollStripRef}
        role="region"
        aria-label="Offline vs Cloud edition comparison — swipe horizontally to view all parameters"
        onPointerDown={handleMousePointerDown}
        onPointerMove={handleMousePointerMove}
        onPointerUp={handleMousePointerEnd}
        onPointerCancel={handleMousePointerEnd}
        className={`relative z-10 mt-12 w-full overflow-x-auto overflow-y-hidden overscroll-x-contain no-scrollbar select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          WebkitOverflowScrolling: "touch",
          touchAction: "pan-x pan-y",
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTouchCallout: "none",
        }}
      >
        <div className="relative flex w-max min-w-full pl-5 sm:pl-[max(32px,calc(50vw-600px))] pr-14 sm:pr-24 select-none">
            {/* Single continuous static 1px horizontal divider line with fading left end and full right extension */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[linear-gradient(90deg,transparent_0%,#171715_84px,#171715_100%)]"
            />

            {EDITION_COMPARISON.map((row) => (
              <div
                key={row.dimension}
                className="relative w-[290px] sm:w-[330px] shrink-0 grid grid-rows-[1fr_auto_1fr]"
              >
                {/* Top of the Line: OFFLINE version content */}
                <div className="px-5 pt-4 pb-5 flex flex-col justify-end min-h-[160px]">
                  <span className="inline-flex items-center gap-1.5 w-fit font-mono text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 rounded border border-[#171715]/40 bg-[#cdebfa] text-[#171715] mb-2">
                    OFFLINE
                  </span>
                  <p className="text-[13.5px] sm:text-[14.5px] leading-[1.48] text-[#171715] m-0">
                    <strong className="font-bold text-[#171715] block mb-0.5">
                      {row.offlineLead}
                    </strong>
                    {row.offline}
                  </p>
                </div>

                {/* On the Line: Static dot before subsection + Center-aligned Comparison Parameter pill */}
                <div className="relative h-10 flex items-center justify-center px-4">
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-3 h-3 rounded-full border-2 border-[#171715] bg-[#00ad68]"
                  />
                  <span className="relative z-10 font-mono text-[11px] font-bold px-3.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8] text-[#171715] shadow-[2px_2px_0_#171715] text-center whitespace-nowrap">
                    {row.dimension}
                  </span>
                </div>

                {/* Below the Line: CLOUD version content with extra left padding */}
                <div className="pt-5 pb-4 pr-5 pl-8 sm:pl-9 flex flex-col justify-start min-h-[160px]">
                  <span className="inline-flex items-center gap-1.5 w-fit font-mono text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 rounded border border-[#171715]/40 bg-[#ffe79c] text-[#171715] mb-2">
                    CLOUD
                  </span>
                  <p className="text-[13.5px] sm:text-[14.5px] leading-[1.48] text-[#171715] m-0">
                    <strong className="font-bold text-[#171715] block mb-0.5">
                      {row.cloudLead}
                    </strong>
                    {row.cloud}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Center-Aligned Classic Get Started CTA linking to /download */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] pt-9 pb-[clamp(74px,8.4vw,120px)] flex justify-center">
        <Link
          href="/download"
          className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[15px] font-bold shadow-[4px_4px_0_#00ad68] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#ffc51b] transition-all"
        >
          Get Started <PixelArrow size={12} />
        </Link>
      </div>
    </section>
  );
}
