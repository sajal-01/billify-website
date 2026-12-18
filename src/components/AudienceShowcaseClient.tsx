"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, RotateCw } from "lucide-react";
import type { AudienceCard } from "@/data/billify";
import { useViewportRestart } from "@/lib/useViewportRestart";

const CHIP_TINTS = [
  "bg-[#cdebfa]",
  "bg-[#ffe79c]",
  "bg-[#f9c1b5]",
  "bg-[#f8cde3]",
  "bg-[#b7e8d0]",
];

const CARD_W = 268;
const CARD_GAP = 20;
const STEP_X = CARD_W + CARD_GAP; // 288px per horizontal step
const ZIG_TOP = 0;
const ZIG_BOTTOM = 42; // clear zig-zag vertical travel

interface Props {
  capabilities: string[];
  cards: AudienceCard[];
}

export function AudienceShowcaseClient({ capabilities, cards }: Props) {
  const N = cards.length;
  const containerRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const stepRef = useRef(0);
  const [leavingIdx, setLeavingIdx] = useState<number | null>(null);
  const [silentIdx, setSilentIdx] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [marqueeSeed, setMarqueeSeed] = useState(0);

  const advanceTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const clearMotionTimers = useCallback(() => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (settleTimerRef.current) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  const performTick = useCallback(() => {
    const currentStep = stepRef.current;
    const headIdx = currentStep % N;
    const nextStep = currentStep + 1;
    stepRef.current = nextStep;
    setLeavingIdx(headIdx);
    setSilentIdx(null);
    setStep(nextStep);

    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      // Silently park the exited leftmost card behind the rightmost slot off-stage
      setSilentIdx(headIdx);
      setLeavingIdx(null);
      requestAnimationFrame(() => {
        setTimeout(() => setSilentIdx(null), 30);
      });
    }, 540);
  }, [N]);

  // Restart both marquee and 2s clock zig-zag carousel immediately when section enters screen
  const handleViewportEnter = useCallback(() => {
    clearMotionTimers();
    setSilentIdx(null);
    setLeavingIdx(null);
    stepRef.current = 0;
    setStep(0);
    setMarqueeSeed((s) => s + 1);
  }, [clearMotionTimers]);

  useViewportRestart(containerRef, handleViewportEnter, 0.14);

  // Strict 2-second periodic clockwork motion: move ~520ms, rest ~1480ms, repeat every 2000ms
  useEffect(() => {
    if (paused || manualPaused || reducedMotion) return;

    const timer = window.setInterval(() => {
      performTick();
    }, 2000);

    return () => {
      window.clearInterval(timer);
    };
  }, [paused, manualPaused, reducedMotion, performTick, marqueeSeed]);

  useEffect(() => clearMotionTimers, [clearMotionTimers]);

  const activeLead = cards[step % N];

  return (
    <div ref={containerRef}>
      {/* Capability Marquee — restarts cleanly on intersection entry */}
      <div
        aria-label="Verified Billify capabilities and supported workflows"
        className="marquee-wrap max-w-[1280px] mx-auto overflow-hidden"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
        }}
      >
        <div key={marqueeSeed} className="animate-marquee flex w-max">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex items-center gap-6 md:gap-10 pr-6 md:pr-10"
            >
              {capabilities.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[12px] font-bold text-[#171715]/80 px-3.5 py-1.5 rounded-full border border-[#171715]/25 bg-[#fffdf8]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ad68]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Clockwork 2s Zig-Zag Card Marquee Header Controls */}
      <div className="max-w-[1320px] mx-auto mt-10 mb-3 px-1 flex flex-wrap items-center justify-between gap-3 text-[12px]">
        <div className="flex items-center gap-2.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#615e57]">
          <span
            className={`w-2 h-2 rounded-full border border-[#171715] ${
              paused || manualPaused ? "bg-[#ffc51b]" : "bg-[#00ad68] animate-pulse"
            }`}
            aria-hidden="true"
          />
          <span>
            2s Clockwork Zig-Zag Deck · Card {(step % N) + 1}/{N}: {activeLead?.role}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setManualPaused((p) => !p)}
            aria-pressed={manualPaused}
            className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#171715]/30 bg-[#fffdf8] text-[11px] font-bold text-[#171715] hover:border-[#171715]"
          >
            {manualPaused ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" /> Resume 2s Tick
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" /> Pause
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => performTick()}
            className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#171715]/30 bg-[#fffdf8] text-[11px] font-bold text-[#171715] hover:border-[#171715]"
          >
            Next Card <RotateCw className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Snappy Zig-Zag Clockwork Marquee Stage (hover on a card pauses horizontal tick without trapping page scroll) */}
      <div
        className="relative max-w-[1320px] mx-auto overflow-hidden h-[380px] pt-2 pb-4"
        style={{
          maskImage: "linear-gradient(90deg, transparent 0%, #000 3%, #000 95%, transparent 100%)",
        }}
      >
        <div className="relative h-full">
          {cards.map((card, idx) => {
            const isLeaving = leavingIdx === idx;
            const isSilent = silentIdx === idx;
            const slot = (idx - (step % N) + N) % N;

            // Leaving card glides cleanly left & down off-edge; others glide along alternating zig-zag slots
            const x = isLeaving ? -STEP_X : slot * STEP_X;
            const y = isLeaving ? ZIG_BOTTOM : slot % 2 === 0 ? ZIG_TOP : ZIG_BOTTOM;
            const isVisibleOffStageWrap = isSilent && slot === N - 1;

            return (
              <figure
                key={card.id}
                style={{
                  width: `${CARD_W}px`,
                  transform: `translate3d(${x}px, ${y}px, 0)`,
                  opacity: isLeaving || isVisibleOffStageWrap ? 0 : slot >= 5 ? 0.96 : 1,
                  transition: isSilent
                    ? "none"
                    : "transform 520ms cubic-bezier(0.22, 1.18, 0.36, 1), opacity 380ms ease",
                  zIndex: isLeaving ? 0 : 10 - slot,
                }}
                className="absolute left-0 top-0 h-[312px] m-0"
              >
                <article
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  className="h-full rounded-[18px] bg-[#fffdf8] border border-[#171715] p-5 flex flex-col shadow-[4px_4px_0_#171715]"
                >
                  <div className="shrink-0 flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[10px] font-bold tracking-[0.1em] text-[#b5371c]">
                      {card.tag}
                    </span>
                    <span className="font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#f3efe6] border border-[#171715]/20 text-[#615e57]">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Full-height non-blocking copy — fits cleanly without scrollbars or trapping page wheel */}
                  <div className="flex-1 min-h-0 pr-1 pb-1">
                    <p className="font-serif text-[14.5px] leading-[1.45] text-[#171715] m-0">
                      {card.quote}
                    </p>
                  </div>

                  <figcaption className="shrink-0 mt-3 pt-3 border-t border-[#171715]/12 flex items-start justify-between gap-2 bg-[#fffdf8]">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <i
                        aria-hidden="true"
                        className={`w-[30px] h-[30px] rounded-[9px] ${CHIP_TINTS[idx % CHIP_TINTS.length]} border border-[#171715]/20 grid place-items-center text-[11px] font-extrabold not-italic shrink-0`}
                      >
                        {card.initials}
                      </i>
                      <div className="min-w-0 leading-tight">
                        <b className="block text-[12.5px] font-bold tracking-[-0.01em] text-[#171715]">
                          {card.role}
                        </b>
                        <small className="block text-[10.5px] text-[#615e57] mt-0.5">
                          {card.verticals}
                        </small>
                      </div>
                    </div>
                    <Link
                      href={card.workflowSlug}
                      aria-label={`Explore ${card.role} features`}
                      className="w-7 h-7 shrink-0 rounded-full border border-[#171715]/30 bg-[#f3efe6] text-[#171715] grid place-items-center hover:bg-[#171715] hover:text-[#fffdf8] transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </figcaption>
                </article>
              </figure>
            );
          })}
        </div>
      </div>
    </div>
  );
}
