"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Smartphone, CheckCircle2, Layers } from "lucide-react";
import { HERO_OUTCOMES, type AccentColor } from "@/data/billify";
import { useViewportRestart } from "@/lib/useViewportRestart";

const STACK_THEMES: Record<
  AccentColor,
  { surface: string; ink: string; back: string; middle: string }
> = {
  coral: { surface: "bg-[#f36b50]", ink: "text-[#171715]", back: "bg-[#ffc51b]", middle: "bg-[#9ddcf6]" },
  sky: { surface: "bg-[#9ddcf6]", ink: "text-[#171715]", back: "bg-[#f36b50]", middle: "bg-[#ffc51b]" },
  yellow: { surface: "bg-[#ffc51b]", ink: "text-[#171715]", back: "bg-[#9ddcf6]", middle: "bg-[#ef82bb]" },
  green: { surface: "bg-[#006c4d]", ink: "text-[#fffdf8]", back: "bg-[#ffc51b]", middle: "bg-[#f36b50]" },
  pink: { surface: "bg-[#ef82bb]", ink: "text-[#171715]", back: "bg-[#9ddcf6]", middle: "bg-[#ffc51b]" },
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [outcomeIndex, setOutcomeIndex] = useState(0);
  const [restartSeed, setRestartSeed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualStopped, setManualStopped] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const handleViewportEnter = useCallback(() => {
    setOutcomeIndex(0);
    setManualStopped(false);
    setRestartSeed((s) => s + 1);
  }, []);

  useViewportRestart(sectionRef, handleViewportEnter, 0.14);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || manualStopped || reducedMotion) return;
    const id = setInterval(() => {
      setOutcomeIndex((prev) => (prev + 1) % HERO_OUTCOMES.length);
    }, 1800);
    return () => clearInterval(id);
  }, [paused, manualStopped, reducedMotion, restartSeed]);

  const current = HERO_OUTCOMES[outcomeIndex];
  const theme = STACK_THEMES[current.accent];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-title"
      className="w-full border-b border-[#171715] bg-[#f3efe6] relative overflow-hidden"
    >
      {/* Full-Width Seamless Hero Backdrop: Leftward Pixel Dissolve (Desktop) + Vertical Bottom Dissolve (Mobile/Tablet) */}
      <div className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
        {/* Desktop (lg+): smooth S-curve left alpha mask with organic scattered pixel dissolve */}
        <div
          className="hidden lg:block absolute inset-0 w-full h-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 21%, rgba(0,0,0,0.03) 28%, rgba(0,0,0,0.11) 35%, rgba(0,0,0,0.26) 42%, rgba(0,0,0,0.48) 49%, rgba(0,0,0,0.72) 56%, rgba(0,0,0,0.9) 64%, rgba(0,0,0,0.98) 71%, rgba(0,0,0,1) 78%)",
            maskImage:
              "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 21%, rgba(0,0,0,0.03) 28%, rgba(0,0,0,0.11) 35%, rgba(0,0,0,0.26) 42%, rgba(0,0,0,0.48) 49%, rgba(0,0,0,0.72) 56%, rgba(0,0,0,0.9) 64%, rgba(0,0,0,0.98) 71%, rgba(0,0,0,1) 78%)",
          }}
        >
          <img
            src="/assets/editorial/hero-workspace.jpg"
            alt="Sunlit Indian business counter desk with a laptop, white 80mm thermal receipt printer, cheerful yellow mug, blossoms, notebooks, and parcel boxes"
            width={1344}
            height={756}
            fetchPriority="high"
            loading="eager"
            className="w-full h-full object-cover object-right scale-[1.16] origin-right"
          />
        </div>

        {/* Desktop scattered pixel dissolve tiles — zero solid walls or seam lines */}
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full"
          viewBox="0 0 1280 760"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {Array.from({ length: 42 }).map((_, i) => {
            const x = 350 + ((i * 53 + 17) % 420);
            const y = ((i * 97 + 29) % 720);
            const size = (i % 3 === 0 ? 18 : 14);
            const distFromMid = Math.abs(x - 560) / 210;
            const alpha = Math.max(0.08, Math.min(0.62, (1 - distFromMid * distFromMid) * 0.65));
            return (
              <rect
                key={`px-d-${i}`}
                x={x}
                y={y}
                width={size}
                height={size}
                fill="#f3efe6"
                fillOpacity={Number(alpha.toFixed(2))}
              />
            );
          })}
        </svg>

        {/* Mobile & Tablet (< lg): vertical layout seamless fade top + below */}
        <div
          className="block lg:hidden absolute inset-0 w-full h-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0.06) 33%, rgba(0,0,0,0.2) 42%, rgba(0,0,0,0.48) 52%, rgba(0,0,0,0.74) 62%, rgba(0,0,0,0.78) 70%, rgba(0,0,0,0.48) 80%, rgba(0,0,0,0.16) 89%, rgba(0,0,0,0.03) 95%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0.06) 33%, rgba(0,0,0,0.2) 42%, rgba(0,0,0,0.48) 52%, rgba(0,0,0,0.74) 62%, rgba(0,0,0,0.78) 70%, rgba(0,0,0,0.48) 80%, rgba(0,0,0,0.16) 89%, rgba(0,0,0,0.03) 95%, rgba(0,0,0,0) 100%)",
          }}
        >
          <img
            src="/assets/editorial/hero-workspace.jpg"
            alt="Sunlit Indian business counter desk background"
            width={1344}
            height={756}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Mobile subtle pixel scatter along lower seamless fade */}
        <svg
          className="block lg:hidden absolute inset-0 w-full h-full"
          viewBox="0 0 600 1000"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {Array.from({ length: 24 }).map((_, i) => {
            const x = ((i * 79 + 31) % 560);
            const y = 730 + ((i * 43 + 11) % 210);
            return (
              <rect
                key={`px-m-${i}`}
                x={x}
                y={y}
                width={14}
                height={14}
                fill="#f3efe6"
                fillOpacity={Number((0.18 + ((i % 4) * 0.14)).toFixed(2))}
              />
            );
          })}
        </svg>

        <div className="grain-overlay absolute inset-0 opacity-10 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-[clamp(24px,5vw,72px)] pt-10 md:pt-16 pb-20 sm:pb-32 md:pb-40 grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)] gap-10 lg:gap-12 items-center min-h-[clamp(620px,-76px+94svh,840px)]">
        {/* Left Copy Column */}
        <div className="max-w-[740px] min-w-0">
          <p className="mb-4 text-[14.5px] md:text-[15px] font-semibold text-[#171715] inline-flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-[#00ad68] border border-[#171715]" aria-hidden="true" />
            Keep billing, stock and books together.
          </p>

          <h1
            id="home-title"
            className="text-[clamp(42px,5vw,76px)] font-semibold tracking-[-0.06em] leading-[0.95] text-[#171715] text-balance m-0"
          >
            GST billing, stock and books,{" "}
            <em className="font-serif italic font-medium tracking-[-0.03em]">
              in one offline-first workspace
            </em>
            <span className="ml-[0.04em]">.</span>
          </h1>

          <p className="mt-5 max-w-[29em] text-[clamp(16.5px,1.4vw,19px)] leading-[1.5] text-[#171715]/90 text-pretty">
            Create <strong>GST invoices</strong>, run <strong>counter billing</strong>, track <strong>godown stock</strong>, and balance books in one workspace. Start locally with <strong>Billify OFFLINE</strong> or join the <strong>Billify CLOUD</strong> waitlist.
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/download"
              className="relative inline-flex items-center justify-center gap-2.5 min-h-[50px] px-5 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[14.5px] font-bold transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#00ad68]"
            >
              <img
                src="/icons/32x32.png"
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
                className="w-[18px] h-[18px] object-contain"
              />
              Download OFFLINE Demo
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#00ad68] text-[#171715] font-bold">
                v0.1.0
              </span>
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
                <i className="cta-star absolute top-[2px] left-[10%] text-[18px] not-italic opacity-0" style={{ "--dx": "-12px", "--rot": "-18deg", animationDelay: "0.5s" } as React.CSSProperties}>⭐</i>
                <i className="cta-star absolute top-0 left-[38%] text-[11px] not-italic opacity-0" style={{ "--dx": "-4px", "--rot": "-6deg", animationDelay: "0.76s" } as React.CSSProperties}>⭐</i>
                <i className="cta-star absolute top-[2px] left-[66%] text-[18px] not-italic opacity-0" style={{ "--dx": "6px", "--rot": "8deg", animationDelay: "1.02s" } as React.CSSProperties}>⭐</i>
                <i className="cta-star absolute top-[3px] left-[88%] text-[11px] not-italic opacity-0" style={{ "--dx": "14px", "--rot": "20deg", animationDelay: "1.28s" } as React.CSSProperties}>⭐</i>
                <em className="cta-score absolute -top-1.5 left-1/2 text-[#171715] text-[15px] not-italic font-extrabold opacity-0 whitespace-nowrap" style={{ textShadow: "0 1px rgba(255,253,248,0.9)" }}>Local-first · ₹0 lock-in</em>
              </span>
            </Link>

            <Link
              href="/wally"
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] pl-3 pr-4 border border-[#171715] bg-[#ffe79c] text-[#171715] text-[14.5px] font-bold transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ef82bb]"
            >
              <img
                src="/assets/wally/wally-icon.jpg"
                alt=""
                width={26}
                height={26}
                aria-hidden="true"
                className="w-[26px] h-[26px] rounded-full object-cover"
              />
              <span>Meet Wally AI</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Product Tour Stage: Real Windows Document-to-Books Flow + Android Preview Pill */}
        <div className="relative min-w-0">
          <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] shadow-[0_2px_4px_rgba(23,23,21,0.08),0_22px_48px_rgba(23,23,21,0.16)] overflow-hidden">
            {/* Window Title Bar */}
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-[#171715]/20 bg-[#f3efe6]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-[#171715] bg-[#f36b50]" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#171715] bg-[#ffc51b]" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#171715] bg-[#00ad68]" aria-hidden="true" />
                <span className="ml-2 font-mono text-[10.5px] text-[#615e57] truncate">
                  billify-desktop · OFFLINE · FY 2026-27
                </span>
              </div>
              <span className="font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full border border-[#171715] bg-[#9ddcf6] text-[#171715] shrink-0">
                SAMPLE DEMO
              </span>
            </div>

            {/* Invoice -> Stock & Ledger Cascade */}
            <div className="p-4 md:p-5 grid gap-3.5">
              <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#171715]/20 pb-3">
                <div>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#615e57]">
                    TAX INVOICE · B2B · CLASSIC LAYOUT
                  </span>
                  <h2 className="text-[16px] font-bold tracking-[-0.02em] text-[#171715] mt-0.5">
                    INV-2627-0148 · Kaveri Electricals
                  </h2>
                  <p className="text-[11.5px] text-[#615e57]">
                    GSTIN 29AABCK4421M1Z2 · Place of Supply: Karnataka (29)
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-pixel text-[20px] text-[#171715] leading-none block">₹14,160</span>
                  <span className="font-mono text-[10px] text-[#006c4d] font-bold">CGST 9% + SGST 9%</span>
                </div>
              </div>

              {/* Sample line items */}
              <div className="rounded-xl border border-[#171715]/15 bg-[#f3efe6]/55 p-2.5 text-[11.5px] grid gap-1.5">
                <div className="grid grid-cols-[1fr_auto_auto] gap-2 font-mono text-[9.5px] text-[#615e57] border-b border-[#171715]/10 pb-1">
                  <span>ITEM · HSN</span>
                  <span>QTY</span>
                  <span>TOTAL</span>
                </div>
                <div className="grid grid-cols-[1fr_auto_auto] gap-2 items-center font-medium">
                  <span className="truncate">MCB Distribution Box · HSN 8537</span>
                  <span className="font-mono text-[#615e57]">4 pcs</span>
                  <span className="font-mono font-bold">₹9,440</span>
                </div>
                <div className="grid grid-cols-[1fr_auto_auto] gap-2 items-center font-medium">
                  <span className="truncate">Copper Armoured Cable · HSN 8544</span>
                  <span className="font-mono text-[#615e57]">1 roll</span>
                  <span className="font-mono font-bold">₹4,720</span>
                </div>
              </div>

              {/* Same-workflow connected effects */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="rounded-xl border border-[#171715] bg-[#b7e8d0]/45 p-2.5">
                  <span className="font-mono text-[9px] font-bold uppercase text-[#006c4d] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" /> Stock Updated
                  </span>
                  <p className="text-[11.5px] font-semibold mt-1 text-[#171715]">Main Godown (-5 units)</p>
                  <span className="text-[10px] text-[#615e57]">Weighted avg cost booked</span>
                </div>
                <div className="rounded-xl border border-[#171715] bg-[#ffe79c]/55 p-2.5">
                  <span className="font-mono text-[9px] font-bold uppercase text-[#171715] flex items-center gap-1">
                    <Layers className="w-3 h-3" aria-hidden="true" /> Books Posted
                  </span>
                  <p className="text-[11.5px] font-semibold mt-1 text-[#171715]">Sales + Output GST</p>
                  <span className="text-[10px] text-[#615e57]">Party ledger debited</span>
                </div>
                <div className="rounded-xl border border-[#171715] bg-[#cdebfa]/60 p-2.5">
                  <span className="font-mono text-[9px] font-bold uppercase text-[#1955d7]">
                    GSTR-1 V2.2 Ready
                  </span>
                  <p className="text-[11.5px] font-semibold mt-1 text-[#171715]">B2B Table 4A</p>
                  <span className="text-[10px] text-[#615e57]">Manual portal CSV queued</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Android Planned Preview Pill */}
          <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-5 -right-2 rounded-xl border border-[#171715] bg-[#fffdf8] px-3.5 py-2 shadow-[4px_4px_0_#171715] rotate-1">
            <Smartphone className="w-4 h-4 text-[#006c4d]" aria-hidden="true" />
            <div className="leading-tight">
              <span className="block text-[11px] font-bold text-[#171715]">Android Companion</span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.06em] text-[#615e57]">
                Preview · Planned target
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Stacked Outcome Card (hey wally, ...) */}
      <div className="relative z-20 mx-auto w-[min(560px,calc(100%-32px))] -mt-10 sm:-mt-16 md:-mt-20 mb-8 md:mb-10">
        {reducedMotion ? (
          <div
            role="group"
            aria-label="Supported Wally prompts"
            className="border border-[#171715] bg-[#fffdf8]/95 p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 shadow-[0_14px_30px_rgba(23,23,21,0.14)]"
          >
            {HERO_OUTCOMES.map((item) => (
              <span
                key={item.id}
                className="border-l-4 border-[#f36b50] bg-[#fffdf8] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#171715]"
              >
                hey wally, {item.label}
              </span>
            ))}
          </div>
        ) : (
          <div
            className="relative h-[126px] sm:h-[116px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Layered Rotated Back Cards */}
            <div
              aria-hidden="true"
              className={`absolute inset-[4px_10px_3px] -z-20 border border-[#171715] transition-colors duration-300 ${theme.back}`}
              style={{ transform: "rotate(-3deg) translate(-9px, -6px)" }}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-[4px_10px_3px] -z-10 border border-[#171715] transition-colors duration-300 ${theme.middle}`}
              style={{ transform: "rotate(2.4deg) translate(9px, -3px)" }}
            />
            <button
              key={current.id}
              type="button"
              onClick={() => {
                setManualStopped(true);
                setOutcomeIndex((prev) => (prev + 1) % HERO_OUTCOMES.length);
              }}
              aria-live="polite"
              aria-label={`hey wally, ${current.label}. Click to show the next Wally task.`}
              className={`animate-hero-card w-full h-full border border-[#171715] ${theme.surface} ${theme.ink} grid grid-cols-[44px_1fr] md:grid-cols-[52px_1fr] items-center gap-4 px-5 py-3 text-left cursor-pointer shadow-[0_15px_34px_rgba(23,23,21,0.16)] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-[-0.35deg]`}
            >
              <img
                src="/icons/128x128@2x.png"
                alt=""
                width={52}
                height={52}
                aria-hidden="true"
                className="w-11 h-11 md:w-[52px] md:h-[52px] object-contain"
              />
              <p className="m-0 flex flex-wrap items-baseline gap-x-2 gap-y-1 min-w-0">
                <small className="text-[14px] md:text-[15px] font-extrabold tracking-[-0.015em] shrink-0">
                  hey wally,
                </small>
                <strong className="font-serif text-[19px] md:text-[23px] font-medium leading-[1.1]">
                  {current.label}.
                </strong>
              </p>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
