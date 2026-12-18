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

export function ModulesRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [restartSeed, setRestartSeed] = useState(0);
  const [promptInput, setPromptInput] = useState("");
  const [runNotice, setRunNotice] = useState("");
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);

  const activeModule = FEATURE_MODULES[activeIndex];

  const handleViewportEnter = useCallback(() => {
    setActiveIndex(0);
    setStopped(false);
    setRestartSeed((s) => s + 1);
  }, []);

  useViewportRestart(sectionRef, handleViewportEnter, 0.14);

  useEffect(() => {
    if (paused || stopped) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURE_MODULES.length);
    }, 8500);
    return () => clearInterval(id);
  }, [paused, stopped, restartSeed]);

  const handleRunSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = promptInput.trim();
    if (!val) return;
    setStopped(true);
    setRunNotice(
      `Wally draft preview: "${val}" — in Billify, Wally queries local business records and opens a human-confirmed draft.`
    );
  };

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-labelledby="products-title"
      className="cv-auto border-b border-[#171715] bg-[#f3efe6] px-3 md:px-[clamp(12px,3vw,48px)] pt-[clamp(56px,7vw,100px)] pb-[clamp(70px,8vw,112px)]"
    >
      <div className="text-center max-w-[900px] mx-auto mb-9">
        <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-4 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
          SIX CORE MODULES
        </p>
        <h2
          id="products-title"
          className="text-[clamp(36px,4vw,62px)] font-semibold tracking-[-0.055em] leading-[0.98] text-balance m-0"
        >
          One business engine. Every{" "}
          <em className="font-serif italic font-medium">workflow</em> connected.
        </h2>
        <p className="mt-4 text-[17px] md:text-[18px] text-[#615e57] leading-[1.45] max-w-[720px] mx-auto">
          Billing &amp; documents, counter POS, inventory &amp; production, payments &amp; accounting, GST preparation, and Wally.
        </p>
      </div>

      {/* Interactive Wally Prompt Pill */}
      <div className="max-w-[1440px] mx-auto">
        <form
          onSubmit={handleRunSubmit}
          className="relative z-10 w-[min(780px,100%)] mx-auto mb-7 rounded-full border border-[#171715] bg-[#fffdf8] p-2 pl-4 md:pl-5 flex items-center gap-3 shadow-[0_1px_2px_rgba(23,23,21,0.06),0_14px_30px_rgba(23,23,21,0.1)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#171715] focus-within:-translate-x-0.5 focus-within:-translate-y-0.5 focus-within:shadow-[4px_4px_0_#171715]"
        >
          <span
            aria-hidden="true"
            className="shrink-0 rounded-full border border-[#171715] bg-[#ef82bb] text-[#171715] px-3 py-1 text-[11.5px] font-extrabold -rotate-2 shadow-[0_5px_12px_rgba(23,23,21,0.16)]"
          >
            hey wally
          </span>
          <div className="relative flex-1 min-w-0">
            <label htmlFor="wally-composer-input" className="sr-only">
              Ask Wally to look up a Billify record or prepare a draft
            </label>
            <input
              id="wally-composer-input"
              type="text"
              maxLength={200}
              value={promptInput}
              onChange={(e) => {
                setPromptInput(e.target.value);
                if (runNotice) setRunNotice("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Tab" && !e.shiftKey && !promptInput) {
                  e.preventDefault();
                  setPromptInput(activeModule.prompt);
                }
              }}
              className="no-focus-outline w-full min-h-[44px] bg-transparent border-0 outline-none font-serif text-[16px] md:text-[17px] font-medium text-[#171715]"
            />
            {!promptInput && (
              <>
                <span
                  key={activeModule.slug}
                  aria-hidden="true"
                  className="animate-ghost-in animate-caret pointer-events-none absolute inset-0 leading-[44px] pr-14 font-serif text-[15.5px] md:text-[17px] text-[#171715]/55 truncate"
                >
                  {activeModule.prompt}
                </span>
                <kbd
                  aria-hidden="true"
                  className="hidden sm:inline-block absolute right-2 top-1/2 -translate-y-1/2 rounded-md border border-[#171715]/20 bg-[#171715]/5 px-2 py-0.5 font-mono text-[10px] text-[#615e57]"
                >
                  tab
                </kbd>
              </>
            )}
          </div>
          <button
            type="submit"
            disabled={!promptInput.trim()}
            aria-label="RUN Wally prompt"
            className="min-h-[44px] px-4 md:px-5 rounded-full bg-[#171715] text-[#fffdf8] font-pixel text-[14px] tracking-[0.05em] inline-flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-default transition-all hover:not-disabled:-translate-x-0.5 hover:not-disabled:-translate-y-0.5 hover:not-disabled:shadow-[4px_4px_0_#1955d7]"
          >
            RUN <PixelArrow size={12} />
          </button>
        </form>

        {runNotice && (
          <div
            role="status"
            aria-live="polite"
            className="max-w-[780px] mx-auto mb-6 rounded-xl border border-[#171715] bg-[#fffdf8] px-4 py-3 text-[13px] flex items-center justify-between gap-3 shadow-[3px_3px_0_#00ad68]"
          >
            <span>{runNotice}</span>
            <Link href="/wally" className="font-bold underline shrink-0">
              See Wally details
            </Link>
          </div>
        )}

        {/* Split-Rail Module Explorer */}
        <div
          className="border border-[#171715] bg-[#fffdf8] grid grid-cols-1 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]"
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
                    className="w-full text-left cursor-pointer grid grid-cols-[40px_1fr_auto] items-baseline gap-x-3 px-5 py-4"
                  >
                    <span className="font-pixel text-[14px] row-span-2 self-start pt-0.5">{mod.code}</span>
                    <b className="text-[17px] md:text-[19px] font-bold tracking-[-0.02em] text-[#171715]">
                      {mod.title}
                    </b>
                    <span className="font-mono text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border border-[#171715] bg-[#fffdf8] text-[#171715]">
                      {mod.status}
                    </span>
                    <i className="col-start-2 col-span-2 font-mono text-[10.5px] not-italic text-[#171715]/75 mt-0.5">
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
      </div>
    </section>
  );
}
