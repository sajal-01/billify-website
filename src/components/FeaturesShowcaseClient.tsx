"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Pause, Play, Sparkles } from "lucide-react";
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

export function FeaturesShowcaseClient() {
  const flowRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [seed, setSeed] = useState(0);

  const handleEnter = useCallback(() => {
    setActiveIdx(0);
    setManualPaused(false);
    setSeed((s) => s + 1);
  }, []);

  useViewportRestart(flowRef, handleEnter, 0.08);

  useEffect(() => {
    if (paused || manualPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FEATURE_MODULES.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, [paused, manualPaused, seed]);

  const activeMod = FEATURE_MODULES[activeIdx] ?? FEATURE_MODULES[0];
  const activeVisual = FEATURE_VISUALS[activeMod.slug] ?? FEATURE_VISUALS["gst-billing"];

  return (
    <div className="space-y-12">
      {/* Live Connected 6-Module Engine Pipeline Banner (auto-restarts on scroll into view) */}
      <section
        ref={flowRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-label="Live connected engine pipeline"
        className="rounded-[24px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[6px_6px_0_#171715]"
      >
        <div className="px-5 md:px-6 py-4 border-b border-[#171715] bg-[#ffe79c] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#171715]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#171715]">
              Connected Business Engine · Live Showcase ({String(activeIdx + 1).padStart(2, "0")} / 06)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setManualPaused((p) => !p)}
            aria-pressed={manualPaused}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#171715] bg-[#fffdf8] text-[11.5px] font-bold hover:bg-[#cdebfa]"
          >
            {manualPaused ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" /> Resume Flow
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" /> Pause Flow
              </>
            )}
          </button>
        </div>

        {/* Clickable Module Pills */}
        <div className="border-b border-[#171715]/20 bg-[#f3efe6]/70 px-4 py-3 flex flex-wrap gap-2">
          {FEATURE_MODULES.map((m, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={m.slug}
                type="button"
                onClick={() => {
                  setManualPaused(true);
                  setActiveIdx(idx);
                }}
                className={`cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12px] font-bold transition-all ${
                  selected
                    ? `border-[#171715] ${ACCENT_SURFACE[m.accent]} shadow-[2px_2px_0_#171715]`
                    : "border-[#171715]/25 bg-[#fffdf8] text-[#615e57] hover:border-[#171715] hover:text-[#171715]"
                }`}
              >
                <span className="font-mono text-[10px]">{m.code}</span>
                <span>{m.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Stage Spotlight */}
        <div key={activeMod.slug} className="animate-card-arrive p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-2xl border border-[#171715] ${activeVisual.bandBg} shadow-[3px_3px_0_#171715]`}>
                <FeatureAnimatedSvg kind={activeVisual.svgKind} size="lg" />
              </div>
              <div>
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#615e57]">
                  MODULE {activeMod.code} · {activeMod.status}
                </span>
                <h1 className="text-[28px] md:text-[36px] font-semibold tracking-[-0.045em] leading-[1.06] m-0">
                  {activeMod.title}:{" "}
                  <span
                    className="px-1.5 rounded font-serif italic font-medium"
                    style={{
                      background: `linear-gradient(180deg, transparent 52%, ${activeVisual.highlightHex} 52% 94%, transparent 94%)`,
                    }}
                  >
                    {activeVisual.italicOutcome}
                  </span>
                </h1>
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
              <Link
                href="/download"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 border border-[#171715] bg-[#fffdf8] text-[#171715] text-[13px] font-bold hover:bg-[#ffe79c]"
              >
                Download OFFLINE v0.1.0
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
      </section>

      {/* Rich 6-Card Grid with Photos, Animated SVGs, Highlighted Copy & Permanent Shadow */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURE_MODULES.map((mod) => {
          const vis = FEATURE_VISUALS[mod.slug] ?? FEATURE_VISUALS["gst-billing"];
          return (
            <article
              key={mod.slug}
              className="rounded-[22px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden flex flex-col justify-between shadow-[5px_5px_0_#171715]"
            >
              <div>
                {/* Photorealistic Image Header + Overlaid Animated SVG Badge */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#171715] bg-[#e7e1d4]">
                  <img
                    src={vis.image}
                    alt={vis.imageAlt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171715]/55 via-transparent to-transparent pointer-events-none"
                  />
                  <span className="absolute top-3 left-3 font-pixel text-[15px] px-2.5 py-1 rounded-lg border border-[#171715] bg-[#fffdf8] shadow-[2px_2px_0_#171715]">
                    {mod.code}
                  </span>
                  <span className={`absolute top-3 right-3 font-mono text-[9.5px] font-bold uppercase px-2.5 py-1 rounded-full border border-[#171715] ${ACCENT_SURFACE[mod.accent]}`}>
                    {mod.status}
                  </span>
                  {/* Floating Animated SVG Widget */}
                  <div className="absolute -bottom-0 right-3 translate-y-2 rounded-2xl border-2 border-[#171715] bg-[#fffdf8] p-1.5 shadow-[3px_3px_0_#171715]">
                    <FeatureAnimatedSvg kind={vis.svgKind} size="sm" />
                  </div>
                </div>

                {/* Colored Title Band with Highlight Marker + Italic Hook */}
                <div className={`px-5 py-4 border-b border-[#171715] ${vis.bandBg}`}>
                  <h2 className="text-[22px] font-bold tracking-[-0.03em] m-0 text-[#171715]">
                    {mod.title}
                  </h2>
                  <p className="font-mono text-[11px] font-semibold text-[#171715]/75 mt-1 m-0">
                    {mod.subtitle}
                  </p>
                </div>

                {/* Rich Highlighted Body */}
                <div className="p-5 pb-2 space-y-4">
                  <p className="text-[14.5px] leading-[1.55] text-[#171715] m-0">
                    <mark
                      className="font-bold text-[#171715] px-1 rounded bg-transparent"
                      style={{
                        background: `linear-gradient(180deg, transparent 52%, ${vis.highlightHex} 52% 95%, transparent 95%)`,
                      }}
                    >
                      {vis.leadWord}
                    </mark>{" "}
                    built for <strong>{vis.boldPhrase}</strong> —{" "}
                    <em className="font-serif italic font-medium text-[15.5px]">{vis.italicOutcome}.</em>{" "}
                    {mod.summary}
                  </p>

                  <ul className="space-y-2 m-0 p-0 list-none">
                    {mod.highlights.slice(0, 3).map((item, idx) => {
                      const splitIdx = item.indexOf(":");
                      const boldHead = splitIdx > 0 && splitIdx < 45 ? item.slice(0, splitIdx + 1) : null;
                      const rest = boldHead ? item.slice(splitIdx + 1) : item;
                      return (
                        <li key={item} className="flex items-start gap-2.5 text-[12.8px] leading-[1.45] text-[#171715]/85">
                          <CheckCircle2 className="w-4 h-4 text-[#00ad68] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            {boldHead ? (
                              <>
                                <strong className="text-[#171715]">{boldHead}</strong>
                                {rest}
                              </>
                            ) : idx === 0 ? (
                              <strong className="text-[#171715] font-semibold">{item}</strong>
                            ) : (
                              item
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="p-5 pt-4 mt-2 border-t border-[#171715]/12 flex items-center justify-between gap-2">
                <Link
                  href={mod.href}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#171715] bg-[#171715] text-[#fffdf8] text-[12.5px] font-bold hover:bg-[#00ad68] hover:text-[#171715] transition-colors"
                >
                  {mod.ctaLabel} <PixelArrow size={10} />
                </Link>
                <span className="font-mono text-[10px] font-bold text-[#615e57]">BASELINE e08682d</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
