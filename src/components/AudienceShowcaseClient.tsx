"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import type { AudienceCard } from "@/data/gintee";

const CHIP_TINTS = [
  "bg-[#cdebfa]",
  "bg-[#ffe79c]",
  "bg-[#f9c1b5]",
  "bg-[#f8cde3]",
  "bg-[#b7e8d0]",
];

// Same pastel colors & target routes as the industry pills per respective industry
const INDUSTRY_CARD_META: Record<string, { bg: string; href: string }> = {
  retail: { bg: "bg-[#cdebfa]", href: "/industries/retail" },
  wholesale: { bg: "bg-[#ffe79c]", href: "/industries/wholesale" },
  manufacturing: { bg: "bg-[#b7e8d0]", href: "/industries/manufacturing" },
  contractors: { bg: "bg-[#f8cde3]", href: "/industries/contractors" },
  services: { bg: "bg-[#f9c1b5]", href: "/industries/services" },
  accountants: { bg: "bg-[#ffe79c]", href: "/industries/accountants" },
  hardware: { bg: "bg-[#cdebfa]", href: "/industries/retail" },
  apparel: { bg: "bg-[#b7e8d0]", href: "/industries/retail" },
  "pharma-dist": { bg: "bg-[#ffe79c]", href: "/industries/wholesale" },
};

const DESKTOP_INTERVAL_MS = 2000;
const MOBILE_INTERVAL_MS = DESKTOP_INTERVAL_MS + 3000;
const SWIPE_THRESHOLD_PX = 45;
const ZIG_TOP = 0;
const ZIG_BOTTOM = 36; // clear zig-zag vertical travel

interface Props {
  capabilities: string[];
  cards: AudienceCard[];
}

export function AudienceShowcaseClient({ capabilities, cards }: Props) {
  const N = cards.length;

  const [step, setStep] = useState(0);
  const stepRef = useRef(0);
  const [leavingIdx, setLeavingIdx] = useState<number | null>(null);
  const [silentIdx, setSilentIdx] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [desktopHovered, setDesktopHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [touching, setTouching] = useState(false);
  const gestureRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClickUntil = useRef(0);

  const settleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);

    const mobileMq = window.matchMedia("(max-width: 639px)");
    setIsMobile(mobileMq.matches);
    const onMobileChange = () => setIsMobile(mobileMq.matches);
    mobileMq.addEventListener("change", onMobileChange);

    return () => {
      mq.removeEventListener("change", onChange);
      mobileMq.removeEventListener("change", onMobileChange);
    };
  }, []);

  const clearMotionTimers = useCallback(() => {
    if (settleTimerRef.current) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  const moveDeck = useCallback((direction: 1 | -1) => {
    if (N < 2) return;
    const headIdx = stepRef.current;
    const nextStep = (headIdx + direction + N) % N;
    stepRef.current = nextStep;
    clearMotionTimers();
    setStep(nextStep);

    if (reducedMotion) {
      setLeavingIdx(null);
      setSilentIdx(null);
      return;
    }

    if (direction === -1) {
      // Wrap the last card to the front without sliding it across the deck.
      setLeavingIdx(null);
      setSilentIdx(nextStep);
      settleTimerRef.current = window.setTimeout(() => setSilentIdx(null), 35);
      return;
    }

    setLeavingIdx(headIdx);
    setSilentIdx(null);
    settleTimerRef.current = window.setTimeout(() => {
      setSilentIdx(headIdx);
      setLeavingIdx(null);
      settleTimerRef.current = window.setTimeout(() => setSilentIdx(null), 35);
    }, 520);
  }, [N, clearMotionTimers, reducedMotion]);

  useEffect(() => {
    if (N < 2 || paused || desktopHovered || reducedMotion || touching) return;
    const timer = window.setInterval(
      () => { if (!gestureRef.current) moveDeck(1); },
      isMobile ? MOBILE_INTERVAL_MS : DESKTOP_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [N, paused, desktopHovered, reducedMotion, touching, isMobile, moveDeck]);

  function startSwipe(event: React.PointerEvent<HTMLDivElement>) {
    if (!isMobile || event.pointerType !== "touch" || !event.isPrimary) return;
    gestureRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    suppressClickUntil.current = 0;
    setTouching(true);
  }

  function finishSwipe(event: React.PointerEvent<HTMLDivElement>, canceled = false) {
    const start = gestureRef.current;
    if (!start || start.id !== event.pointerId) return;
    gestureRef.current = null;
    setTouching(false);
    if (canceled || !isMobile) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) return;

    // A swipe can finish on a linked card; don't treat it as a tap.
    suppressClickUntil.current = Date.now() + 500;
    moveDeck(dx < 0 ? 1 : -1);
  }

  useEffect(() => clearMotionTimers, [clearMotionTimers]);

  // On mobile: left card fits completely (232px) leaving ~1/3rd of next card visible at right edge
  const cardW = isMobile ? 232 : 268;
  const cardGap = isMobile ? 16 : 20;
  const stepX = cardW + cardGap;

  return (
    <div>
      {/* Capability Marquee — continuous non-stop auto-scroll */}
      <div
        aria-label="Verified Gintee capabilities and supported workflows"
        className="max-w-[1280px] mx-auto overflow-hidden py-2"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
        }}
      >
        <div className="animate-marquee flex w-max py-0.5 will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-3 pr-3" aria-hidden={dup === 1}>
              {capabilities.map((cap, idx) => (
                <span
                  key={`${dup}-${cap}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#171715]/80 bg-[#fffdf8] px-3.5 py-2 text-[12.5px] font-semibold whitespace-nowrap"
                >
                  <span className={`w-2 h-2 rounded-full border border-[#171715] ${CHIP_TINTS[idx % CHIP_TINTS.length]}`} />
                  {cap}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Snappy Zig-Zag Clockwork Deck — pauses only deck motion on desktop hover; marquee above keeps running */}
      <div className="relative max-w-[1320px] mx-auto mt-9">
        <div
          onMouseEnter={() => {
            if (!isMobile) setDesktopHovered(true);
          }}
          onMouseLeave={() => setDesktopHovered(false)}
          onPointerDown={startSwipe}
          onPointerUp={finishSwipe}
          onPointerCancel={(event) => finishSwipe(event, true)}
          onClickCapture={(event) => {
            if (event.detail && Date.now() < suppressClickUntil.current) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
          className="relative overflow-hidden h-[358px] pt-2 pb-3 max-sm:[touch-action:pan-y_pinch-zoom]"
          style={
            isMobile
              ? undefined
              : {
                  maskImage: "linear-gradient(90deg, #000 0%, #000 94%, transparent 100%)",
                }
          }
        >
          <div className="relative h-full">
            {cards.map((card, idx) => {
              const isLeaving = leavingIdx === idx;
              const isSilent = silentIdx === idx;
              const slot = (idx - (step % N) + N) % N;

              const x = isLeaving ? -(stepX + 24) : slot * stepX;
              const y = isLeaving ? ZIG_BOTTOM : slot % 2 === 0 ? ZIG_TOP : ZIG_BOTTOM;
              const isVisibleOffStageWrap = isSilent && slot === N - 1;

              const cardMeta = INDUSTRY_CARD_META[card.id] ?? {
                bg: CHIP_TINTS[idx % CHIP_TINTS.length],
                href: card.workflowSlug,
              };

              return (
                <figure
                  key={card.id}
                  style={{
                    width: `${cardW}px`,
                    transform: `translate3d(${x}px, ${y}px, 0)`,
                    opacity: isLeaving || isVisibleOffStageWrap ? 0 : 1,
                    transition: reducedMotion || isSilent
                      ? "none"
                      : "transform 500ms cubic-bezier(0.22, 1.18, 0.36, 1), opacity 300ms ease",
                    zIndex: isLeaving ? 0 : 20 - slot,
                  }}
                  className="absolute left-0 top-0 h-[306px] m-0"
                >
                  <Link
                    href={cardMeta.href}
                    aria-label={`Explore ${card.role} (${card.tag})`}
                    className={`group h-full rounded-[18px] ${cardMeta.bg} border border-[#171715] p-4 sm:p-5 flex flex-col shadow-[4px_4px_0_#171715] cursor-pointer transition-transform duration-150 hover:-translate-y-1`}
                  >
                    <div className="shrink-0 flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[10px] font-bold tracking-[0.1em] text-[#171715]/85">
                        {card.tag}
                      </span>
                      <span className="font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#fffdf8] border border-[#171715]/25 text-[#171715]">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex-1 min-h-0 pr-1 pb-1">
                      <p className="font-serif text-[14px] sm:text-[14.5px] leading-[1.44] text-[#171715] m-0">
                        {card.quote}
                      </p>
                    </div>

                    <figcaption className="shrink-0 mt-3 pt-3 border-t border-[#171715]/20 flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <i
                          aria-hidden="true"
                          className="w-8 h-8 rounded-[9px] border border-[#171715] bg-[#fffdf8] grid place-items-center font-pixel text-[11px] shrink-0 mt-0.5 text-[#171715]"
                        >
                          {card.initials}
                        </i>
                        <div className="min-w-0 text-left">
                          <b className="block text-[12.5px] font-bold text-[#171715] leading-snug">
                            {card.role}
                          </b>
                          <span className="block text-[11px] text-[#171715]/75 leading-snug">
                            {card.verticals}
                          </span>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full border border-[#171715] bg-[#fffdf8] grid place-items-center shrink-0 mt-0.5 group-hover:bg-[#171715] group-hover:text-[#fffdf8] transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </figcaption>
                  </Link>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Pause Icon Button (left) & Yellow Circular Right-Arrow Button positioned below cards */}
        <div className="mt-2 flex items-center justify-end gap-2.5 pr-1 sm:pr-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Resume industry cards auto-scroll" : "Pause industry cards auto-scroll"}
            className="cursor-pointer w-11 h-11 rounded-none border-2 border-[#171715] bg-[#fffdf8] text-[#171715] shadow-[3px_3px_0_#171715] grid place-items-center transition-transform duration-150 hover:scale-105 hover:bg-[#ffe79c] active:translate-y-0.5"
          >
            {paused ? (
              <Play className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Pause className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => moveDeck(-1)}
            aria-label="Previous industry card"
            className="grid h-11 w-11 cursor-pointer place-items-center border-2 border-[#171715] bg-[#fffdf8] text-[#171715] shadow-[3px_3px_0_#171715] sm:hidden"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => moveDeck(1)}
            aria-label="Next industry card"
            className="cursor-pointer w-11 h-11 rounded-none border-2 border-[#171715] bg-[#ffc51b] text-[#171715] shadow-[3px_3px_0_#171715] grid place-items-center transition-transform duration-150 hover:scale-105 hover:bg-[#ffe79c] active:translate-y-0.5"
          >
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
