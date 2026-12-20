"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRY_CASES } from "@/data/billify";

const ROW_HIGHLIGHT_BG = [
  "bg-[#cdebfa]",
  "bg-[#ffe79c]",
  "bg-[#b7e8d0]",
  "bg-[#f8cde3]",
  "bg-[#f9c1b5]",
  "bg-[#ffe79c]",
];

export function IndustriesScrollSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const rowRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const interactionTimerRef = useRef<number | null>(null);

  // Scroll-triggered active industry tracking (lightweight IntersectionObserver)
  useEffect(() => {
    const elements = rowRefs.current.filter(Boolean) as HTMLAnchorElement[];
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (userInteracted) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        }
      },
      {
        rootMargin: "-38% 0px -42% 0px",
        threshold: 0.25,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [userInteracted]);

  useEffect(() => {
    return () => {
      if (interactionTimerRef.current) {
        window.clearTimeout(interactionTimerRef.current);
      }
    };
  }, []);

  function selectIndustry(idx: number) {
    setActiveIdx(idx);
    setUserInteracted(true);
    if (interactionTimerRef.current) {
      window.clearTimeout(interactionTimerRef.current);
    }
    interactionTimerRef.current = window.setTimeout(() => {
      setUserInteracted(false);
    }, 2400);
  }

  const activeCase = INDUSTRY_CASES[activeIdx] ?? INDUSTRY_CASES[0];

  return (
    <section
      id="industries"
      aria-labelledby="industries-showcase-title"
      className="cv-auto border-b border-[#171715] bg-[#f3efe6] py-[clamp(64px,7.8vw,112px)] px-5 md:px-[clamp(22px,5vw,80px)]"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Top Reference Header Row: [ INDUSTRIES ] left + right-aligned bold heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 md:mb-14">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase text-[#171715] m-0 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
              INDUSTRIES &amp; VERTICALS
            </p>
          </div>
          <div className="lg:col-span-7 lg:text-right">
            <h2
              id="industries-showcase-title"
              className="text-[clamp(30px,3.8vw,54px)] font-semibold tracking-[-0.05em] leading-[1.03] text-[#171715] text-balance m-0"
            >
              Deep Billing Workflows Across{" "}
              <em className="font-serif italic font-medium">6 Indian Verticals</em>
            </h2>
          </div>
        </div>

        {/* Two-Column Interactive Showcase: Sticky Photorealistic Card (Left) + Numbered Stack (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-8 lg:gap-14 items-start">
          {/* Left Column: Photorealistic Preview Card matching sajaltech.com card anatomy on Billify light theme */}
          <div className="lg:sticky lg:top-24">
            <div className="relative rounded-[24px] border border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[0_2px_4px_rgba(23,23,21,0.08),0_22px_48px_rgba(23,23,21,0.14)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e7e1d4]">
                <img
                  key={activeCase.id}
                  src={activeCase.image}
                  alt={`${activeCase.name} using Billify for ${activeCase.examples}`}
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-all duration-500 animate-card-arrive"
                />
                {/* Bottom scrim for crisp white typography readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171715]/90 via-[#171715]/28 to-transparent pointer-events-none"
                />

                {/* Top pill index */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8] text-[#171715] shadow-xs">
                    {String(activeIdx + 1).padStart(2, "0")} / {String(INDUSTRY_CASES.length).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#171715] bg-[#ffe79c] text-[#171715] hidden sm:inline-block">
                    {activeCase.examples.split(",")[0]}
                  </span>
                </div>

                {/* Bottom Overlay: Title + Subtitle (left) and Bright Yellow Circular Arrow Button (right) */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div className="max-w-[80%]">
                    <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.03em] leading-[1.15] text-[#fffdf8] m-0">
                      {activeCase.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] sm:text-[14px] leading-[1.45] text-[#fffdf8]/90 m-0 line-clamp-2">
                      {activeCase.shortSummary}
                    </p>
                  </div>
                  <Link
                    href={`/industries/${activeCase.id}`}
                    aria-label={`Explore ${activeCase.name} workflows`}
                    className="w-12 h-12 shrink-0 rounded-full border-2 border-[#171715] bg-[#ffc51b] text-[#171715] grid place-items-center shadow-[3px_3px_0_#171715] transition-transform duration-200 hover:scale-105 hover:bg-[#ffe79c]"
                  >
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Compact Honest Caveat Bar beneath photo */}
              <div className="px-5 py-3.5 border-t border-[#171715] bg-[#fffdf8] flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <span className="text-[#615e57]">
                  <strong className="text-[#171715]">Scope note:</strong> {activeCase.caveat}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Vibrant Neo-Brutalist Numbered Stack 01–06 + Yellow Arrow Circles */}
          <div className="flex flex-col">
            <ul className="m-0 p-0 list-none space-y-2.5">
              {INDUSTRY_CASES.map((item, idx) => {
                const isActive = idx === activeIdx;
                const rowBg = ROW_HIGHLIGHT_BG[idx % ROW_HIGHLIGHT_BG.length];
                return (
                  <li key={item.id}>
                    <Link
                      ref={(el) => {
                        rowRefs.current[idx] = el;
                      }}
                      data-index={idx}
                      href={`/industries/${item.id}`}
                      onMouseEnter={() => selectIndustry(idx)}
                      onFocus={() => selectIndustry(idx)}
                      className={`group flex items-center gap-4 sm:gap-6 py-3.5 sm:py-4 px-4 sm:px-5 rounded-2xl border-2 transition-all duration-200 ${
                        isActive
                          ? `border-[#171715] ${rowBg} shadow-[4px_4px_0_#171715]`
                          : "border-[#171715]/18 bg-[#fffdf8]/75 hover:border-[#171715] hover:bg-[#fffdf8]"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] sm:text-[12px] font-bold px-2.5 py-1 rounded-full border border-[#171715] shrink-0 transition-colors ${
                          isActive ? "bg-[#fffdf8] text-[#171715]" : "bg-[#f3efe6] text-[#615e57]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1 flex items-center justify-between gap-3">
                        <span
                          className={`text-[clamp(20px,2.5vw,32px)] font-semibold tracking-[-0.035em] leading-[1.12] transition-colors ${
                            isActive ? "text-[#171715]" : "text-[#171715]/80 group-hover:text-[#171715]"
                          }`}
                        >
                          {item.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-10 h-10 rounded-full border-2 border-[#171715] grid place-items-center shrink-0 transition-all ${
                            isActive
                              ? "bg-[#ffc51b] text-[#171715] shadow-[2px_2px_0_#171715] opacity-100"
                              : "bg-[#ffe79c] text-[#171715] opacity-70 group-hover:opacity-100 group-hover:bg-[#ffc51b]"
                          }`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-none border-2 border-[#171715] bg-[#ffc51b] text-[#171715] text-[13.5px] font-bold shadow-[4px_4px_0_#171715] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#ffe79c]"
              >
                <span>Explore All Industries</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 min-h-[46px] px-4 rounded-none border border-[#171715] bg-[#fffdf8] text-[#171715] hover:bg-[#cdebfa] text-[13px] font-bold transition-colors"
              >
                Free GST &amp; HSN Tools
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
