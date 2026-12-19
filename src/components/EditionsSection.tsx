"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  HardDrive,
  Cloud,
  ArrowUpDown,
} from "lucide-react";
import { EDITIONS, EDITION_COMPARISON } from "@/data/billify";
import { PixelArrow } from "./PixelIcons";
import { useViewportRestart } from "@/lib/useViewportRestart";

export function EditionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<"offline" | "cloud" | null>(null);
  const [compIndex, setCompIndex] = useState(0);
  const [compPaused, setCompPaused] = useState(false);
  const [compManualPaused, setCompManualPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPct, setDragPct] = useState<number | null>(null);
  const [restartSeed, setRestartSeed] = useState(0);

  const maxStep = EDITION_COMPARISON.length - 1; // 7 (for 8 total rings: 0..7)

  const handleViewportEnter = useCallback(() => {
    setCompIndex(0);
    setDragPct(null);
    setCompManualPaused(false);
    setRestartSeed((s) => s + 1);
  }, []);

  useViewportRestart(sectionRef, handleViewportEnter, 0.08);

  useEffect(() => {
    if (compPaused || compManualPaused || isDragging) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const timer = window.setInterval(() => {
      setCompIndex((prev) => (prev + 1) % EDITION_COMPARISON.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [compPaused, compManualPaused, isDragging, restartSeed]);

  const selectIndexFromClientY = useCallback(
    (clientY: number, snapFinal = false) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const raw = (clientY - rect.top) / Math.max(1, rect.height);
      const clamped = Math.max(0, Math.min(1, raw));
      const snapped = Math.round(clamped * maxStep);
      setCompIndex(snapped);
      setDragPct(snapFinal ? null : clamped * 100);
    },
    [maxStep]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    setCompManualPaused(true);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    selectIndexFromClientY(e.clientY, false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    selectIndexFromClientY(e.clientY, false);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    selectIndexFromClientY(e.clientY, true);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if pointer already released
    }
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setCompManualPaused(true);
      setCompIndex((prev) => Math.min(maxStep, prev + 1));
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setCompManualPaused(true);
      setCompIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setCompManualPaused(true);
      setCompIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setCompManualPaused(true);
      setCompIndex(maxStep);
    }
  };

  const activeRow = EDITION_COMPARISON[compIndex] ?? EDITION_COMPARISON[0];
  const knobTopPct = dragPct !== null ? dragPct : (compIndex / maxStep) * 100;

  return (
    <section
      ref={sectionRef}
      id="editions"
      aria-labelledby="family-title"
      className="cv-auto relative border-b border-[#171715] bg-[#f3efe6] overflow-hidden"
    >
      {/* Ambient Radial Glow & Grain */}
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
        {/* Section Heading */}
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

        {/* Merged OFFLINE vs CLOUD Comparison Card with Vertical 8-Dot Graduated Slider */}
        <div
          onMouseEnter={() => setCompPaused(true)}
          onMouseLeave={() => setCompPaused(false)}
          className="mt-12 rounded-[24px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[6px_6px_0_#171715]"
        >
          {/* Clean Header Bar */}
          <div className="px-4 sm:px-6 py-4 border-b border-[#171715] bg-[#f3efe6]">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#615e57] block mb-0.5 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
                SLIDE CENTER KNOB TO COMPARE
              </span>
              <h3 className="text-[20px] md:text-[24px] font-bold tracking-[-0.03em] m-0 text-[#171715]">
                OFFLINE vs CLOUD
              </h3>
            </div>
          </div>

          {/* Merged Split Comparison with Vertical Thin 8-Ring Graduated Line + Middle-Dot Knob */}
          <div className="grid grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_52px_minmax(0,1fr)] items-stretch min-h-[340px] sm:min-h-[320px]">
            {/* Left Merged Half: Billify OFFLINE */}
            <div className="bg-[#cdebfa]/65 p-4 sm:p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[10.5px] font-bold uppercase px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8]">
                    <HardDrive className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#00ad68]" aria-hidden="true" />
                    OFFLINE
                  </span>
                  <span className="hidden sm:inline-block font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#00ad68] text-[#171715] border border-[#171715]">
                    v0.1.0
                  </span>
                </div>

                <div>
                  <h4 className="text-[16px] sm:text-[20px] font-bold tracking-[-0.02em] mb-2 text-[#171715]">
                    {activeRow.dimension}
                  </h4>
                  <p className="text-[13.5px] sm:text-[15.5px] leading-[1.5] text-[#171715]/90 m-0">
                    <strong className="font-bold text-[#171715] block sm:inline mb-1 sm:mb-0">
                      {activeRow.offlineLead}
                    </strong>{" "}
                    {activeRow.offline}
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex mt-6 pt-3.5 border-t border-[#171715]/15 flex-wrap items-center justify-between gap-2 text-[12.5px] font-bold">
                <span className="text-[#143746]">Runs locally on your PC</span>
                <Link
                  href="/download"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[12.5px] font-bold shadow-[3px_3px_0_#00ad68] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#171715] transition-all"
                >
                  Download v0.1.0 <PixelArrow size={11} />
                </Link>
              </div>
            </div>

            {/* Center Vertical Graduated Slider (1px thin line + 8 circular dot rings + Handle-Bar Knob with up/down arrow) */}
            <div className="relative bg-[linear-gradient(90deg,rgba(205,235,250,0.65)_0%,rgba(205,235,250,0.65)_50%,rgba(255,231,156,0.75)_50%,rgba(255,231,156,0.75)_100%)] flex items-center justify-center py-6 sm:py-7">
              {/* True 1px thin full-height vertical divider line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 inset-y-0 -translate-x-1/2 w-[1px] bg-[#171715]"
              />
              <div
                ref={trackRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative w-full h-full touch-none select-none cursor-ns-resize"
              >

                {/* 8 Evenly Spaced Circular Dot Rings */}
                {EDITION_COMPARISON.map((row, idx) => {
                  const pct = (idx / maxStep) * 100;
                  const active = idx === compIndex;
                  return (
                    <button
                      key={`ring-${row.dimension}`}
                      type="button"
                      title={`${String(idx + 1).padStart(2, "0")}. ${row.dimension}`}
                      aria-label={`Compare ${row.dimension}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCompManualPaused(true);
                        setDragPct(null);
                        setCompIndex(idx);
                      }}
                      style={{ top: `${pct}%` }}
                      className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 cursor-pointer ${
                        active
                          ? "w-4 h-4 border-2 border-[#171715] bg-[#00ad68] ring-4 ring-[#00ad68]/30 z-10"
                          : "w-3 h-3 border-[1.5px] border-[#171715]/60 bg-[#fffdf8] hover:scale-125 hover:border-[#171715]"
                      }`}
                    />
                  );
                })}

                {/* Handle Bar Knob with Single Middle Dot (snaps onto active ring) */}
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Comparison parameter slider"
                  aria-orientation="vertical"
                  aria-valuemin={1}
                  aria-valuemax={EDITION_COMPARISON.length}
                  aria-valuenow={compIndex + 1}
                  aria-valuetext={`${activeRow.dimension}: ${activeRow.offlineLead} vs ${activeRow.cloudLead}`}
                  onKeyDown={handleSliderKeyDown}
                  style={{
                    top: `${knobTopPct}%`,
                    transition: isDragging ? "none" : "top 220ms cubic-bezier(0.22, 1.15, 0.36, 1)",
                  }}
                  className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-[#171715] bg-[#fffdf8] shadow-[2px_2px_0_#171715] grid place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171715] ${
                    isDragging ? "scale-110 bg-[#ffe79c]" : ""
                  }`}
                >
                  <ArrowUpDown
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#171715] pointer-events-none"
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Right Merged Half: Billify CLOUD */}
            <div className="bg-[#ffe79c]/75 p-4 sm:p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[10.5px] font-bold uppercase px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8]">
                    <Cloud className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#b45309]" aria-hidden="true" />
                    CLOUD
                  </span>
                  <span className="hidden sm:inline-block font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#fffdf8] text-[#171715] border border-[#171715]">
                    ROADMAP
                  </span>
                </div>

                <div>
                  <h4 className="text-[16px] sm:text-[20px] font-bold tracking-[-0.02em] mb-2 text-[#171715]">
                    {activeRow.dimension}
                  </h4>
                  <p className="text-[13.5px] sm:text-[15.5px] leading-[1.5] text-[#171715]/90 m-0">
                    <strong className="font-bold text-[#171715] block sm:inline mb-1 sm:mb-0">
                      {activeRow.cloudLead}
                    </strong>{" "}
                    {activeRow.cloud}
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex mt-6 pt-3.5 border-t border-[#171715]/15 flex-wrap items-center justify-between gap-2 text-[12.5px] font-bold">
                <span className="text-[#513d0c]">Multi-branch &amp; gated APIs</span>
                <Link
                  href="/cloud"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[12.5px] font-bold shadow-[3px_3px_0_#fffdf8] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ef82bb] transition-all"
                >
                  Cloud roadmap <PixelArrow size={11} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
