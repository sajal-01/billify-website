"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FEATURE_MODULES, type AccentColor } from "@/data/billify";
import { FEATURE_VISUALS } from "@/data/featureVisuals";
import { FeatureAnimatedSvg } from "./FeatureAnimatedSvg";
import { PixelArrow } from "./PixelIcons";
import { useViewportRestart } from "@/lib/useViewportRestart";

const ACCENT_SURFACE: Record<AccentColor, string> = {
  green: "bg-[#b7e8d0]",
  sky: "bg-[#cdebfa]",
  yellow: "bg-[#ffe79c]",
  pink: "bg-[#f8cde3]",
  coral: "bg-[#f9c1b5]",
};

/**
 * Interactive 6-module animated showcase (continuous auto-advance with temporary
 * pause when a chip is clicked, zero pause/resume chrome, oversized module chips).
 */
export function LiveEngineShowcase() {
  const flowRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [tempPaused, setTempPaused] = useState(false);
  const [seed, setSeed] = useState(0);

  const clearTempTimer = useCallback(() => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const handleEnter = useCallback(() => {
    clearTempTimer();
    setActiveIdx(0);
    setTempPaused(false);
    setSeed((s) => s + 1);
  }, [clearTempTimer]);

  useViewportRestart(flowRef, handleEnter, 0.08);

  useEffect(() => {
    return () => clearTempTimer();
  }, [clearTempTimer]);

  useEffect(() => {
    if (tempPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FEATURE_MODULES.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, [tempPaused, seed]);

  const handleChipClick = (idx: number) => {
    clearTempTimer();
    setActiveIdx(idx);
    setTempPaused(true);
    // Pause temporarily on chip click, then resume continuous flow automatically
    resumeTimerRef.current = window.setTimeout(() => {
      setTempPaused(false);
    }, 8000);
  };

  const activeMod = FEATURE_MODULES[activeIdx] ?? FEATURE_MODULES[0];
  const activeVisual = FEATURE_VISUALS[activeMod.slug] ?? FEATURE_VISUALS["gst-billing"];

  return (
    <div ref={flowRef} className="space-y-6">
      {/* Detached Centered 3-Column Grid of Module Pills */}
      <div className="max-w-[940px] mx-auto grid grid-cols-3 gap-2 sm:gap-3 justify-items-center">
        {FEATURE_MODULES.map((m, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={m.slug}
              type="button"
              onClick={() => handleChipClick(idx)}
              className={`cursor-pointer w-full min-h-[46px] sm:min-h-[50px] inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-2.5 rounded-2xl sm:rounded-full border-2 text-[11.5px] sm:text-[14.5px] font-bold leading-tight text-center transition-all ${
                selected
                  ? `border-[#171715] ${ACCENT_SURFACE[m.accent]} shadow-[3px_3px_0_#171715] -translate-y-0.5`
                  : "border-[#171715]/30 bg-[#fffdf8] text-[#171715]/80 hover:border-[#171715] hover:text-[#171715]"
              }`}
            >
              <span className="font-mono text-[10px] sm:text-[11px] font-bold opacity-75 shrink-0">{m.code}</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      <div
        aria-label="Live connected engine pipeline"
        className="rounded-[24px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[6px_6px_0_#171715]"
      >
        {/* Animated Stage Spotlight */}
        <div key={activeMod.slug} className="animate-card-arrive p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-start gap-3">
            <div className={`p-2.5 rounded-2xl border border-[#171715] ${activeVisual.bandBg} shadow-[3px_3px_0_#171715]`}>
              <FeatureAnimatedSvg kind={activeVisual.svgKind} size="lg" />
            </div>
            <div>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#615e57]">
                MODULE {activeMod.code} · {activeMod.status}
              </span>
              <h3 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.08] m-0">
                {activeMod.title}:{" "}
                <span
                  className="px-1.5 rounded font-serif italic font-medium"
                  style={{
                    background: `linear-gradient(180deg, transparent 52%, ${activeVisual.highlightHex} 52% 94%, transparent 94%)`,
                  }}
                >
                  {activeVisual.italicOutcome}
                </span>
              </h3>
            </div>
          </div>

          <p className="text-[15.5px] leading-[1.58] text-[#171715]/85 m-0">
            <strong className="font-bold text-[#171715]">{activeVisual.leadWord}</strong> with{" "}
            <strong className="font-bold text-[#171715]">{activeVisual.boldPhrase}</strong> —{" "}
            {activeMod.summary}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={activeMod.href}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13px] font-bold hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#00ad68] transition-all"
            >
              {activeMod.ctaLabel} <PixelArrow size={11} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid gap-2.5">
          {activeVisual.steps.map((st, sIdx) => (
            <div
              key={st.step}
              style={{ "--i": sIdx } as React.CSSProperties}
              className="animate-row-slide rounded-xl border border-[#171715] bg-[#f3efe6]/70 p-3.5 flex items-start gap-3"
            >
              <span className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded border border-[#171715] ${activeVisual.bandBg} shrink-0`}>
                {st.step}
              </span>
              <div>
                <strong className="block text-[13.5px] text-[#171715]">{st.title}</strong>
                <span className="text-[12px] text-[#615e57] leading-[1.4] block mt-0.5">{st.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
  );
}
