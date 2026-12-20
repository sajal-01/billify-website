"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

function HeroAnimatedDeskSvg({
  idPrefix,
  viewBox,
  preserveAspectRatio,
  className,
}: {
  idPrefix: string;
  viewBox: string;
  preserveAspectRatio: string;
  className: string;
}) {
  const laptopClip = `${idPrefix}-hero-laptop-screen-clip`;
  const printerClip = `${idPrefix}-hero-printer-paper-clip`;
  const paperShade = `${idPrefix}-printer-paper-shade`;
  const curlLip = `${idPrefix}-printer-curl-lip`;
  const glassGlare = `${idPrefix}-agent-glass-glare`;
  const scanGrad = `${idPrefix}-agent-scan-grad`;

  return (
    <svg
      role="img"
      aria-label="Sunlit Indian business counter desk with an autonomous Billify AI agent operating the laptop screen and thermal receipt printer"
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
    >
      <defs>
        <clipPath id={laptopClip}>
          <polygon points="841.1,309.8 1042.6,278.5 1069.0,431.9 872.1,477.6" />
        </clipPath>
        <clipPath id={printerClip}>
          <path d="M 792 497 C 787 475, 780 457, 769 447 C 765 444, 761 443, 757 444 L 814 429 C 824 430, 833 437, 840 451 C 846 463, 849 472, 852 480 Q 822 489, 792 497 Z" />
        </clipPath>
        <linearGradient id={paperShade} x1="25%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#e5ddd0" />
          <stop offset="16%" stopColor="#fffdf9" />
          <stop offset="62%" stopColor="#fffdf9" />
          <stop offset="86%" stopColor="#eee8dc" />
          <stop offset="100%" stopColor="#d8cfc0" />
        </linearGradient>
        <linearGradient id={curlLip} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c9c0b0" />
          <stop offset="48%" stopColor="#e8e1d4" />
          <stop offset="100%" stopColor="#d4cbbd" />
        </linearGradient>
        <linearGradient id={glassGlare} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#00ad68" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient id={scanGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00ad68" stopOpacity="0" />
          <stop offset="50%" stopColor="#00ad68" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#00ad68" stopOpacity="0" />
        </linearGradient>
      </defs>

      <image
        href="/assets/editorial/hero-desktop-fade.jpg"
        width="1344"
        height="756"
        preserveAspectRatio="none"
      />

      {/* Autonomous Thermal Printer Loop — paper curls inward cleanly at the outer end */}
      <g aria-hidden="true">
        <path d="M 745 459 C 750 465, 761 464, 773 456 C 765 450, 755 450, 745 459 Z" fill="#171715" fillOpacity="0.18" />
        <path
          d="M 761 443 C 751 445, 744 452, 747 459 C 750 463, 757 459, 766 452 C 770 449, 772 447, 774 446 C 770 443, 766 442, 761 443 Z"
          fill={`url(#${curlLip})`}
          stroke="#b8ae9e"
          strokeWidth="0.6"
        />
        <line x1="790" y1="497" x2="854" y2="480" stroke="#171715" strokeWidth="2.4" strokeOpacity="0.45" />
        <g clipPath={`url(#${printerClip})`}>
          <path
            d="M 792 497 C 787 475, 780 457, 769 447 C 765 444, 761 443, 757 444 L 814 429 C 824 430, 833 437, 840 451 C 846 463, 849 472, 852 480 Q 822 489, 792 497 Z"
            fill={`url(#${paperShade})`}
          />
          <g transform="matrix(0.95 -0.25 0.56 0.83 789 491)">
            <g className="printer-paper-feed">
              {[0, -56, -112].map((off) => (
                <g key={off} transform={`translate(0, ${off})`}>
                  <rect x="6" y="4" width="32" height="2.4" fill="#171715" fillOpacity="0.7" />
                  <rect x="6" y="10" width="22" height="1.6" fill="#171715" fillOpacity="0.42" />
                  <rect x="44" y="10" width="12" height="1.6" fill="#171715" fillOpacity="0.52" />
                  <line x1="6" y1="15.5" x2="56" y2="15.5" stroke="#171715" strokeWidth="0.7" strokeDasharray="2 1.5" strokeOpacity="0.48" />
                  <rect x="6" y="20" width="26" height="1.7" fill="#171715" fillOpacity="0.52" />
                  <rect x="42" y="20" width="14" height="1.7" fill="#171715" fillOpacity="0.58" />
                  <rect x="6" y="26" width="20" height="1.7" fill="#171715" fillOpacity="0.46" />
                  <rect x="42" y="26" width="14" height="1.7" fill="#171715" fillOpacity="0.58" />
                  <rect x="6" y="33" width="18" height="2.2" fill="#006c4d" fillOpacity="0.82" />
                  <rect x="38" y="33" width="18" height="2.2" fill="#171715" fillOpacity="0.78" />
                  {[6, 9, 13, 15, 19, 21, 25, 29, 31, 35, 39, 41, 45, 48, 52].map((bx, i) => (
                    <rect key={bx} x={bx} y="40" width={i % 3 === 0 ? 1.8 : 1} height="6.5" fill="#171715" fillOpacity="0.65" />
                  ))}
                  <line x1="4" y1="51" x2="58" y2="51" stroke="#171715" strokeWidth="0.6" strokeDasharray="1.5 2" strokeOpacity="0.34" />
                </g>
              ))}
            </g>
          </g>
          <path
            d="M 792 497 C 787 475, 780 457, 769 447 C 765 444, 761 443, 757 444 L 814 429 C 824 430, 833 437, 840 451 C 846 463, 849 472, 852 480 Q 822 489, 792 497 Z"
            fill={`url(#${paperShade})`}
            fillOpacity="0.38"
          />
        </g>
        <path
          d="M 757 444 C 761 443, 765 444, 769 447 M 757 444 L 814 429"
          stroke="#fffdf9"
          strokeWidth="0.8"
          strokeOpacity="0.85"
          fill="none"
        />
        <circle cx="845" cy="466" r="3.4" fill="#00ad68" fillOpacity="0.3" className="printer-led-glow" />
        <circle cx="845" cy="466" r="1.8" fill="#00ad68" className="printer-led-dot" />
      </g>

      {/* Autonomous AI Agent OS mapped precisely onto the laptop glass */}
      <g clipPath={`url(#${laptopClip})`}>
        <g transform="matrix(1.0075 -0.1565 0.19375 1.04875 841.1 309.8)">
          <rect x="0" y="0" width="204" height="164" fill="#faf7f0" />
          <rect x="0" y="0" width="204" height="18" fill="#171715" />
          <circle cx="8" cy="9" r="2.2" fill="#f36b50" />
          <circle cx="15" cy="9" r="2.2" fill="#ffc51b" />
          <circle cx="22" cy="9" r="2.2" fill="#00ad68" />
          <circle cx="38" cy="9" r="2.4" fill="#00ad68" className="agent-blink" />
          <text x="44" y="11.5" fill="#fffdf8" fontSize="6.4" fontWeight="700" fontFamily="monospace" letterSpacing="0.4">
            WALLY AI · AUTO
          </text>
          <rect x="150" y="4.5" width="46" height="9" fill="#00ad68" className="agent-post-glow" />
          <text x="156" y="10.8" fill="#171715" fontSize="5.2" fontWeight="800" fontFamily="monospace">
            ACTIVE
          </text>

          <rect x="0" y="18" width="38" height="146" fill="#ece6d8" />
          <line x1="38" y1="18" x2="38" y2="164" stroke="#171715" strokeWidth="0.6" strokeOpacity="0.25" />
          <rect x="3" y="25" width="32" height="12" fill="#ffe79c" stroke="#171715" strokeWidth="0.7" className="agent-sidebar-step" />
          <rect x="7" y="29.5" width="20" height="3" fill="#171715" />
          <rect x="7" y="43.5" width="18" height="3" fill="#171715" fillOpacity="0.45" />
          <rect x="7" y="57.5" width="22" height="3" fill="#171715" fillOpacity="0.45" />
          <rect x="7" y="71.5" width="16" height="3" fill="#171715" fillOpacity="0.45" />
          <rect x="6" y="122" width="26" height="2" fill="#171715" fillOpacity="0.25" />
          <rect x="6" y="127" width="18" height="2" fill="#00ad68" />
          <rect x="6" y="132" width="22" height="2" fill="#4285f4" />

          <rect x="46" y="25" width="148" height="17" fill="#fffdf8" stroke="#171715" strokeWidth="0.9" />
          <rect x="49" y="28.5" width="22" height="10" fill="#ef82bb" stroke="#171715" strokeWidth="0.5" />
          <text x="52.5" y="35.3" fill="#171715" fontSize="5" fontWeight="800" fontFamily="monospace">
            AI&gt;
          </text>
          <rect x="75" y="31.5" width="94" height="4" fill="#171715" fillOpacity="0.82" className="agent-type-bar" />
          <rect x="76" y="29.5" width="1.6" height="8" fill="#00ad68" className="agent-caret" />

          <rect x="46" y="48" width="46" height="22" fill="#cdebfa" stroke="#171715" strokeWidth="0.7" />
          <rect x="50" y="53" width="22" height="2.6" fill="#171715" fillOpacity="0.45" />
          <rect x="50" y="59" width="32" height="5.5" fill="#171715" />

          <rect x="97" y="48" width="46" height="22" fill="#ffe79c" stroke="#171715" strokeWidth="0.7" />
          <rect x="101" y="53" width="20" height="2.6" fill="#171715" fillOpacity="0.45" />
          <rect x="101" y="59" width="28" height="5.5" fill="#171715" />

          <rect x="148" y="48" width="46" height="22" fill="#b7e8d0" stroke="#171715" strokeWidth="0.7" />
          <rect x="152" y="53" width="24" height="2.6" fill="#006c4d" />
          <rect x="152" y="59" width="30" height="5.5" fill="#006c4d" />

          <g transform="translate(46, 76)">
            <rect x="0" y="0" width="148" height="16" fill="#fffdf8" stroke="#171715" strokeWidth="0.6" />
            <text x="5" y="9.8" fill="#171715" fontSize="5.4" fontWeight="700" fontFamily="monospace">
              INV-0148 · ₹14,160
            </text>
            <rect x="86" y="6.2" width="42" height="3.8" fill="#ece6d8" />
            <rect x="86" y="6.2" width="42" height="3.8" fill="#00ad68" className="agent-progress-1" />
            <circle cx="139" cy="8" r="4.2" fill="#00ad68" className="agent-check-1" />
            <path d="M137 8.1 L138.4 9.5 L141.2 6.5" stroke="#fffdf8" strokeWidth="1.2" fill="none" className="agent-check-1" />

            <rect x="0" y="20" width="148" height="16" fill="#fffdf8" stroke="#171715" strokeWidth="0.6" />
            <text x="5" y="29.8" fill="#171715" fontSize="5.4" fontWeight="700" fontFamily="monospace">
              HSN 8537 · 18% GST
            </text>
            <rect x="86" y="26.2" width="42" height="3.8" fill="#ece6d8" />
            <rect x="86" y="26.2" width="42" height="3.8" fill="#4285f4" className="agent-progress-2" />
            <circle cx="139" cy="28" r="4.2" fill="#00ad68" className="agent-check-2" />
            <path d="M137 28.1 L138.4 29.5 L141.2 26.5" stroke="#fffdf8" strokeWidth="1.2" fill="none" className="agent-check-2" />

            <rect x="0" y="40" width="148" height="16" fill="#fffdf8" stroke="#171715" strokeWidth="0.6" />
            <text x="5" y="49.8" fill="#171715" fontSize="5.4" fontWeight="700" fontFamily="monospace">
              STOCK -4 · POSTED
            </text>
            <rect x="86" y="46.2" width="42" height="3.8" fill="#ece6d8" />
            <rect x="86" y="46.2" width="42" height="3.8" fill="#ffc51b" className="agent-progress-3" />
            <circle cx="139" cy="48" r="4.2" fill="#00ad68" className="agent-check-3" />
            <path d="M137 48.1 L138.4 49.5 L141.2 46.5" stroke="#fffdf8" strokeWidth="1.2" fill="none" className="agent-check-3" />
          </g>

          <rect x="46" y="138" width="90" height="17" fill="#fffdf8" stroke="#171715" strokeWidth="0.6" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((b) => (
            <rect
              key={b}
              x={51 + b * 9}
              y={143}
              width="5"
              height="9"
              fill={b % 3 === 0 ? "#00ad68" : b % 3 === 1 ? "#4285f4" : "#ffc51b"}
              style={{ transformOrigin: `${53.5 + b * 9}px 152px`, animationDelay: `${b * 0.18}s` } as React.CSSProperties}
              className="agent-bar-pulse"
            />
          ))}

          <rect x="141" y="138" width="53" height="17" fill="#171715" className="agent-approve-btn" />
          <text x="148" y="148.5" fill="#ffc51b" fontSize="5.4" fontWeight="800" fontFamily="monospace">
            AUTO-POST
          </text>

          <rect x="38" y="18" width="166" height="18" fill={`url(#${scanGrad})`} className="agent-scanline" />

          <g className="agent-cursor">
            <circle cx="0" cy="0" r="5.5" fill="none" stroke="#00ad68" strokeWidth="1.4" className="agent-click-ring" />
            <path
              d="M0 0 L0 11 L3.1 8.4 L5.5 12.6 L7.3 11.6 L4.9 7.5 L8.8 7.3 Z"
              fill="#171715"
              stroke="#fffdf8"
              strokeWidth="1"
            />
          </g>

          <polygon points="0,0 130,0 60,164 0,164" fill={`url(#${glassGlare})`} />
        </g>
      </g>
    </svg>
  );
}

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
    <div className="w-full bg-[#f3efe6] border-b border-[#171715]">
      <section
        ref={sectionRef}
        aria-labelledby="home-title"
        className="w-full bg-[#f3efe6] relative overflow-hidden"
      >
        {/* Desktop Full-Bleed Animated SVG Backdrop */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          <HeroAnimatedDeskSvg
            idPrefix="desk"
            viewBox="0 0 1344 756"
            preserveAspectRatio="xMaxYMid slice"
            className="w-full h-full"
          />
        </div>

        {/* Hero Copy Container */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[clamp(24px,5vw,72px)] pt-5 sm:pt-8 md:pt-14 pb-4 lg:pb-36 grid grid-cols-[minmax(0,1fr)] items-start lg:items-center lg:min-h-[clamp(620px,-76px+94svh,840px)]">
          <div className="max-w-[680px] min-w-0">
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

            {/* Primary + Secondary CTAs (equal widths, single row on mobile) */}
            <div className="mt-7 lg:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3">
              <Link
                href="/download"
                className="relative inline-flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-[202px] min-h-[48px] sm:min-h-[50px] px-2.5 sm:px-4 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13px] sm:text-[14.5px] font-bold transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#00ad68] whitespace-nowrap"
              >
                <img
                  src="/icons/32x32.png"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] object-contain shrink-0"
                />
                <span>Download</span>
                <span className="font-mono text-[8.5px] leading-none px-1.5 py-[2px] rounded-none bg-[#fffdf8] text-[#171715] font-bold shrink-0">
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
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-[202px] min-h-[48px] sm:min-h-[50px] px-2.5 sm:px-3.5 border border-[#171715] bg-[#ffe79c] text-[#171715] text-[13px] sm:text-[14.5px] font-bold transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ef82bb] whitespace-nowrap"
              >
                <img
                  src="/assets/wally/wally-icon.jpg"
                  alt=""
                  width={26}
                  height={26}
                  aria-hidden="true"
                  className="w-5 h-5 sm:w-[26px] sm:h-[26px] rounded-full object-cover shrink-0"
                />
                <span>Meet Wally AI</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Bottom-Aligned Animated Desk (same laptop AI agent + thermal printer, zero dark backdrop) */}
        <div className="block lg:hidden relative w-full overflow-hidden mt-2" aria-hidden="true">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-[linear-gradient(180deg,#f3efe6_0%,rgba(243,239,230,0)_100%)] z-10" />
          <HeroAnimatedDeskSvg
            idPrefix="mob"
            viewBox="640 240 535 375"
            preserveAspectRatio="xMidYMax slice"
            className="block w-full aspect-[535/375]"
          />
        </div>
      </section>

      {/* Signature Stacked Outcome Card — sits BELOW hero ending on mobile so laptop & printer stay unobstructed */}
      <div className="relative z-20 mx-auto w-[min(560px,calc(100%-32px))] mt-6 lg:-mt-20 mb-8 md:mb-10">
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
    </div>
  );
}
