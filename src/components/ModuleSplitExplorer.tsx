"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FEATURE_MODULES, type AccentColor } from "@/data/billify";
import { PixelArrow, PixelCheck } from "./PixelIcons";
import { useViewportRestart } from "@/lib/useViewportRestart";

const MODULE_BG: Record<AccentColor, string> = {
  green: "bg-[#5ac899]",
  sky: "bg-[#a7def5]",
  yellow: "bg-[#ffce3a]",
  pink: "bg-[#f295c4]",
  coral: "bg-[#f38067]",
};

/**
 * Interactive Split-Rail Module Explorer placed cleanly inside `/features`
 * (swapped from the homepage `#features` section).
 */
export function ModuleSplitExplorer() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [restartSeed, setRestartSeed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);

  const activeModule = FEATURE_MODULES[activeIndex] ?? FEATURE_MODULES[0];

  const handleViewportEnter = useCallback(() => {
    setActiveIndex(0);
    setStopped(false);
    setRestartSeed((s) => s + 1);
  }, []);

  useViewportRestart(railRef, handleViewportEnter, 0.14);

  useEffect(() => {
    if (paused || stopped) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURE_MODULES.length);
    }, 8500);
    return () => clearInterval(id);
  }, [paused, stopped, restartSeed]);

  return (
    <div
      ref={railRef}
      aria-label="Interactive module specification explorer"
      className="border-2 border-[#171715] bg-[#fffdf8] grid grid-cols-1 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] shadow-[6px_6px_0_#171715]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Left Rail */}
      <div className="min-w-0 border-b lg:border-b-0 lg:border-r border-[#171715] flex flex-col">
        {FEATURE_MODULES.map((mod, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <div
              key={mod.slug}
              className={`border-b border-[#171715]/20 last:border-b-0 transition-colors duration-300 ${
                isSelected ? MODULE_BG[mod.accent] : "bg-transparent hover:bg-[#f3efe6]/50"
              }`}
            >
              <button
                type="button"
                id={`module-tab-${mod.slug}`}
                aria-expanded={isSelected}
                aria-controls={`module-panel-${mod.slug}`}
                onClick={() => {
                  setStopped(true);
                  setActiveIndex(idx);
                }}
                className="w-full text-left cursor-pointer grid grid-cols-[40px_1fr] items-baseline gap-x-3 px-5 py-4"
              >
                <span className="font-pixel text-[14px] row-span-2 self-start pt-0.5">{mod.code}</span>
                <b className="text-[17px] md:text-[19px] font-bold tracking-[-0.02em] text-[#171715]">
                  {mod.title}
                </b>
                <i className="col-start-2 font-mono text-[10.5px] not-italic text-[#171715]/75 mt-0.5">
                  {mod.subtitle}
                </i>
              </button>

              {isSelected && (
                <div id={`module-panel-${mod.slug}`} className="px-5 pb-4 pl-[72px] animate-card-arrive">
                  <p className="text-[13.5px] leading-[1.45] text-[#171715] m-0">
                    {mod.summary}
                  </p>
                  <Link
                    href={mod.href}
                    className="mt-3 inline-flex items-center gap-1.5 border-b border-[#171715] pb-0.5 text-[13.5px] font-bold hover:opacity-70"
                  >
                    {mod.ctaLabel} <PixelArrow size={10} />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right Live Stage */}
      <div
        role="tabpanel"
        aria-labelledby={`module-tab-${activeModule.slug}`}
        className={`${MODULE_BG[activeModule.accent]} p-5 md:p-[clamp(24px,3vw,42px)] grid place-items-center min-h-[460px] transition-colors duration-300`}
      >
        <div key={activeModule.slug} className="w-full max-w-[600px] animate-card-arrive">
          <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] shadow-[0_18px_34px_rgba(23,23,21,0.16)] overflow-hidden">
            <div className="border-b border-[#171715]/20 min-h-[38px] px-3.5 flex items-center justify-between font-mono text-[10.5px] text-[#615e57]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-[#171715]" />
                <span className="w-2 h-2 rounded-full border border-[#171715]" />
                <span className="w-2 h-2 rounded-full border border-[#171715]" />
                <i className="not-italic ml-1.5">billify · {activeModule.slug}</i>
              </div>
              <span className="text-[#171715] font-bold">IMPLEMENTED BASELINE</span>
            </div>

            <div className="p-5 grid gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[18px] font-bold tracking-[-0.02em] m-0">
                  {activeModule.title}
                </h3>
                <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#eafff3] border border-[#00ad68] text-[#006c4d] inline-flex items-center gap-1">
                  <PixelCheck size={9} /> Verified in e08682d
                </span>
              </div>

              <ul className="space-y-2 m-0 p-0 list-none">
                {activeModule.highlights.slice(0, 4).map((h, i) => (
                  <li
                    key={h}
                    style={{ "--i": i } as React.CSSProperties}
                    className="animate-row-slide rounded-xl border border-[#171715]/15 bg-[#f3efe6]/55 px-3.5 py-2.5 text-[12.5px] leading-[1.4] flex items-start gap-2.5"
                  >
                    <span className="mt-1 w-2 h-2 rounded-[2px] bg-[#171715] shrink-0" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {activeModule.caveats[0] && (
                <div className="rounded-xl border border-dashed border-[#171715]/35 bg-[#ffe79c]/35 px-3.5 py-2.5 text-[11.5px] text-[#171715]/85">
                  <strong className="font-mono text-[10px] uppercase mr-1.5">Scope note:</strong>
                  {activeModule.caveats[0]}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-[#171715]/15 text-[12px]">
                <span className="font-mono text-[10.5px] text-[#615e57]">
                  Same Rust / business engine validates every amount
                </span>
                <Link
                  href={activeModule.href}
                  className="font-bold inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-70"
                >
                  Full specification <PixelArrow size={10} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
