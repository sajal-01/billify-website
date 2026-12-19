"use client";

import React, { useEffect, useRef, useState } from "react";
import { WallyPersonalityBanner } from "./WallyPersonalityBanner";
import { WallyCommandSimulator } from "./WallyCommandSimulator";

const CAPABILITY_CHIPS = [
  { name: "Lookups", bg: "bg-[#cdebfa]", desc: "Live party balances, invoices & godown stock" },
  { name: "Drafts", bg: "bg-[#ffe79c]", desc: "Human-confirmed GST quotes, bills & receipts" },
  { name: "Tax Engine", bg: "bg-[#d5f5e5]", desc: "468 verified tests; deterministic tax math" },
  { name: "9 Languages", bg: "bg-[#f7c5df]", desc: "Hindi, Bengali, Tamil, Telugu & more planned" },
];

export function WallySpotlightSection() {
  const stripRef = useRef<HTMLDivElement>(null);
  const touchPauseUntilRef = useRef<number>(0);
  const [mobileIdx, setMobileIdx] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      if (window.innerWidth >= 640) return;
      if (Date.now() < touchPauseUntilRef.current) return;
      setMobileIdx((prev) => {
        const next = (prev + 1) % CAPABILITY_CHIPS.length;
        const container = stripRef.current;
        if (container && container.children[next]) {
          const target = container.children[next] as HTMLElement;
          container.scrollTo({
            left: Math.max(0, target.offsetLeft - container.offsetLeft),
            behavior: "smooth",
          });
        }
        return next;
      });
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="wally-spotlight"
      aria-labelledby="wally-spotlight-title"
      className="cv-auto relative border-b border-[#171715] bg-[#fffdf8] overflow-hidden pt-16 md:pt-24 pb-20 md:pb-28 px-5 md:px-14"
    >
      {/* Soft colorful ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,197,27,0.32),rgba(239,130,187,0.18)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(157,220,246,0.34),rgba(0,173,104,0.12)_48%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto space-y-10">
        {/* Top Personality Section (embeds trust items + sky-blue contrasting Explore Wally AI CTA) */}
        <div>
          <div className="text-center max-w-[820px] mx-auto mb-8">
            <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-4 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
              MEET WALLY · BUILT INSIDE BILLIFY
            </p>
          </div>
          <WallyPersonalityBanner
            headingAs="h2"
            headingId="wally-spotlight-title"
            variant="home"
            lazyImage
          />
        </div>

        {/* 4 Capability Cards — mobile auto horizontal strip showing first + 1/3rd next card, scrollbar hidden */}
        <div
          ref={stripRef}
          data-active-chip={mobileIdx}
          onTouchStart={() => {
            touchPauseUntilRef.current = Date.now() + 6000;
          }}
          className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-1.5 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
        >
          {CAPABILITY_CHIPS.map((chip) => (
            <div
              key={chip.name}
              className={`shrink-0 w-[64vw] snap-start sm:w-auto rounded-2xl border-2 border-[#171715] ${chip.bg} p-5 flex flex-col justify-between shadow-[4px_4px_0_#171715]`}
            >
              <h3 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.03em] leading-tight text-[#171715] m-0">
                {chip.name}
              </h3>
              <p className="text-[13px] text-[#171715]/85 mt-2.5 mb-0 leading-[1.42]">
                {chip.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Autoplay Interactive Wally Command Preview */}
        <WallyCommandSimulator autoPlay={true} showFullPageButton={false} />
      </div>
    </section>
  );
}
