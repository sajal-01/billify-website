"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play, Sparkles } from "lucide-react";
import type { FeatureVisualMeta } from "@/data/featureVisuals";
import { FeatureAnimatedSvg } from "./FeatureAnimatedSvg";
import { useViewportRestart } from "@/lib/useViewportRestart";

interface Props {
  title: string;
  summary: string;
  visual: FeatureVisualMeta;
}

/**
 * Interactive 3-step animated workflow pipeline shown on every `/features/[slug]` detail page,
 * restarting smoothly when scrolled into view.
 */
export function FeatureDetailAnimatedClient({ title, summary, visual }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [seed, setSeed] = useState(0);

  const onEnter = useCallback(() => {
    setStepIdx(0);
    setManualPaused(false);
    setSeed((s) => s + 1);
  }, []);

  useViewportRestart(stageRef, onEnter, 0.08);

  useEffect(() => {
    if (paused || manualPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const t = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % visual.steps.length);
    }, 3200);
    return () => window.clearInterval(t);
  }, [paused, manualPaused, seed, visual.steps.length]);

  const currentStep = visual.steps[stepIdx] ?? visual.steps[0];

  return (
    <div className="space-y-8">
      {/* Top Hero Story & Visual Stage Card */}
      <div className="rounded-[24px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[6px_6px_0_#171715] grid grid-cols-1 lg:grid-cols-12">
        <div className={`lg:col-span-6 p-6 md:p-8 flex flex-col justify-between ${visual.bandBg} border-b lg:border-b-0 lg:border-r border-[#171715]`}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#171715] bg-[#fffdf8] px-3 py-1 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#171715]" aria-hidden="true" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                {title}
              </span>
            </div>
            <h2 className="text-[clamp(26px,3.2vw,40px)] font-semibold tracking-[-0.04em] leading-[1.08] text-[#171715] m-0">
              <mark
                className="px-1.5 rounded bg-transparent text-[#171715]"
                style={{
                  background: `linear-gradient(180deg, transparent 52%, rgba(255,253,248,0.85) 52% 94%, transparent 94%)`,
                }}
              >
                {visual.leadWord}
              </mark>{" "}
              built for <strong>{visual.boldPhrase}</strong> —{" "}
              <em className="font-serif italic font-medium">{visual.italicOutcome}.</em>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#171715]/85 m-0">
              {summary}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link
              href="/download"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-none border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13px] font-bold hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#00ad68] transition-all"
            >
              Try {title} in Gintee OFFLINE →
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-none border border-[#171715] bg-[#fffdf8] text-[#171715] text-[13px] font-bold hover:bg-[#ffe79c]"
            >
              Open GST &amp; HSN Tools
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[280px] bg-[#e7e1d4]">
          <img
            src={visual.image}
            alt={visual.imageAlt}
            width={1152}
            height={864}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-4 right-4 rounded-2xl border-2 border-[#171715] bg-[#fffdf8] p-2.5 shadow-[4px_4px_0_#171715] flex items-center gap-2.5">
            <FeatureAnimatedSvg kind={visual.svgKind} size="sm" />
            <div className="pr-1">
              <div className="font-mono text-[9.5px] font-bold uppercase text-[#615e57]">ENGINE STATE</div>
              <div className="text-[12.5px] font-bold text-[#171715]">Deterministic &amp; Local</div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated 3-Step Flow Walkthrough */}
      <div
        ref={stageRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="rounded-[24px] border-2 border-[#171715] bg-[#fffdf8] p-6 shadow-[5px_5px_0_#171715]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#171715]/15">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#615e57] before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
              STEP-BY-STEP ANIMATED EXECUTION
            </span>
            <h3 className="text-[20px] font-bold tracking-[-0.02em] mt-1 mb-0">
              How {title} runs inside the desktop engine
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setManualPaused((p) => !p)}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#171715] bg-[#f3efe6] text-[11.5px] font-bold hover:bg-[#ffe79c]"
          >
            {manualPaused ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" /> Resume
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" /> Pause
              </>
            )}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          {visual.steps.map((st, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => {
                  setManualPaused(true);
                  setStepIdx(idx);
                }}
                className={`cursor-pointer text-left rounded-2xl border-2 p-4 transition-all duration-300 ${
                  active
                    ? `border-[#171715] ${visual.bandBg} shadow-[4px_4px_0_#171715] -translate-y-0.5`
                    : "border-[#171715]/20 bg-[#f3efe6]/50 hover:border-[#171715]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full border border-[#171715] bg-[#fffdf8]">
                    STEP {st.step}
                  </span>
                  {active && <span className="w-2.5 h-2.5 rounded-full bg-[#00ad68] border border-[#171715]" aria-hidden="true" />}
                </div>
                <strong className="block text-[15px] text-[#171715]">{st.title}</strong>
                <p className="text-[13px] leading-[1.48] text-[#171715]/80 mt-1.5 m-0">{st.detail}</p>
              </button>
            );
          })}
        </div>

        <div key={currentStep.step} className="animate-card-arrive mt-4 rounded-xl border border-[#171715] bg-[#f3efe6] px-4 py-3 text-[13px]">
          <strong>Active step {currentStep.step}:</strong> {currentStep.title} —{" "}
          <em className="font-serif italic">{currentStep.detail}</em>
        </div>
      </div>
    </div>
  );
}
