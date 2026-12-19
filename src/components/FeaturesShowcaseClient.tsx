"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { FEATURE_MODULES, type AccentColor, type FeatureModule } from "@/data/billify";
import { FEATURE_VISUALS } from "@/data/featureVisuals";
import { FeatureAnimatedSvg } from "./FeatureAnimatedSvg";
import { ModuleSplitExplorer } from "./ModuleSplitExplorer";
import { PixelArrow } from "./PixelIcons";

const ACCENT_SURFACE: Record<AccentColor, string> = {
  green: "bg-[#b7e8d0]",
  sky: "bg-[#cdebfa]",
  yellow: "bg-[#ffe79c]",
  pink: "bg-[#f8cde3]",
  coral: "bg-[#f9c1b5]",
};

function FeatureModuleCard({
  mod,
  truncateDesktop,
  isExpanded,
  onToggleExpand,
}: {
  mod: FeatureModule;
  truncateDesktop: boolean;
  isExpanded: boolean;
  onToggleExpand?: () => void;
}) {
  const vis = FEATURE_VISUALS[mod.slug] ?? FEATURE_VISUALS["gst-billing"];

  return (
    <div
      className={
        truncateDesktop
          ? "relative md:h-[530px]"
          : "snap-center shrink-0 w-[86vw] sm:w-[74vw]"
      }
    >
      <article
        className={`rounded-[22px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden flex flex-col justify-between transition-shadow duration-200 ${
          truncateDesktop
            ? isExpanded
              ? "md:absolute md:inset-x-0 md:top-0 md:z-20 md:h-auto shadow-[10px_10px_0_#171715]"
              : "h-full shadow-[5px_5px_0_#171715]"
            : "h-full shadow-[5px_5px_0_#171715]"
        }`}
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
            <span
              className={`absolute top-3 right-3 font-mono text-[9.5px] font-bold uppercase px-2.5 py-1 rounded-full border border-[#171715] ${ACCENT_SURFACE[mod.accent]}`}
            >
              {mod.status}
            </span>
            {/* Floating Animated SVG Widget */}
            <div className="absolute -bottom-0 right-3 translate-y-2 rounded-2xl border-2 border-[#171715] bg-[#fffdf8] p-1.5 shadow-[3px_3px_0_#171715]">
              <FeatureAnimatedSvg kind={vis.svgKind} size="sm" />
            </div>
          </div>

          {/* Colored Title Band */}
          <div className={`px-5 py-3.5 border-b border-[#171715] ${vis.bandBg}`}>
            <h2 className="text-[21px] font-bold tracking-[-0.03em] m-0 text-[#171715]">
              {mod.title}
            </h2>
            <p className="font-mono text-[11px] font-semibold text-[#171715]/75 mt-1 m-0">
              {mod.subtitle}
            </p>
          </div>

          {/* Rich Highlighted Body — truncated with blur + floating "View more" on desktop; fully disclosed on mobile */}
          <div
            className={`relative px-5 pt-4 ${
              truncateDesktop && !isExpanded ? "h-[168px] overflow-hidden" : "pb-2"
            }`}
          >
            <div className="space-y-3.5">
              <p className="text-[14px] leading-[1.52] text-[#171715] m-0">
                <mark
                  className="font-bold text-[#171715] px-1 rounded bg-transparent"
                  style={{
                    background: `linear-gradient(180deg, transparent 52%, ${vis.highlightHex} 52% 95%, transparent 95%)`,
                  }}
                >
                  {vis.leadWord}
                </mark>{" "}
                built for <strong>{vis.boldPhrase}</strong> —{" "}
                <em className="font-serif italic font-medium text-[15px]">{vis.italicOutcome}.</em>{" "}
                {mod.summary}
              </p>

              <ul className="space-y-2 m-0 p-0 list-none">
                {mod.highlights.slice(0, 3).map((item, idx) => {
                  const splitIdx = item.indexOf(":");
                  const boldHead = splitIdx > 0 && splitIdx < 45 ? item.slice(0, splitIdx + 1) : null;
                  const rest = boldHead ? item.slice(splitIdx + 1) : item;
                  return (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[12.8px] leading-[1.45] text-[#171715]/85"
                    >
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

            {/* Seamless masked blur + multi-stop cream fade + floating "View more" button on desktop */}
            {truncateDesktop && !isExpanded && onToggleExpand && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 flex items-end justify-center pb-1.5">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 backdrop-blur-[3px]"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 42%, black 78%)",
                    maskImage:
                      "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 42%, black 78%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,253,248,0)_0%,rgba(255,253,248,0.35)_34%,rgba(255,253,248,0.84)_68%,#fffdf8_100%)]"
                />
                <button
                  type="button"
                  onClick={onToggleExpand}
                  aria-expanded={false}
                  className="pointer-events-auto relative z-10 cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#171715] bg-[#ffe79c] hover:bg-[#ffc51b] px-4 py-1.5 text-[12px] font-bold text-[#171715] shadow-[2px_2px_0_#171715] transition-colors"
                >
                  <span>View more</span>
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Collapse control when expanded overlay is open */}
            {truncateDesktop && isExpanded && onToggleExpand && (
              <div className="pt-3 flex justify-center">
                <button
                  type="button"
                  onClick={onToggleExpand}
                  aria-expanded={true}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#171715] bg-[#f3efe6] hover:bg-[#ffe79c] px-4 py-1.5 text-[12px] font-bold text-[#171715] shadow-[2px_2px_0_#171715] transition-colors"
                >
                  <span>View less</span>
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="p-5 pt-3.5 mt-2 border-t border-[#171715]/12 flex items-center justify-between gap-2 bg-[#fffdf8]">
          <Link
            href={mod.href}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#171715] bg-[#171715] text-[#fffdf8] text-[12.5px] font-bold hover:bg-[#00ad68] hover:text-[#171715] transition-colors"
          >
            {mod.ctaLabel} <PixelArrow size={10} />
          </Link>
          <span className="font-mono text-[10px] font-bold text-[#615e57]">BASELINE e08682d</span>
        </div>
      </article>
    </div>
  );
}

export function FeaturesShowcaseClient() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!expandedSlug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedSlug(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expandedSlug]);

  return (
    <div className="space-y-10">
      <h1 className="sr-only">Billify Features — Six Connected Business Modules</h1>

      {/* Top Component: Interactive Module Specification Explorer before all module cards */}
      <ModuleSplitExplorer />

      {/* Mobile: Horizontal Snap-Scroll Carousel with 100% fully disclosed cards */}
      <div className="md:hidden">
        <div
          aria-label="Billify feature cards carousel"
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 px-1 scroll-smooth"
        >
          {FEATURE_MODULES.map((mod) => (
            <FeatureModuleCard
              key={`mob-${mod.slug}`}
              mod={mod}
              truncateDesktop={false}
              isExpanded={true}
            />
          ))}
        </div>
        <p className="text-center font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#615e57] mt-1 mb-0">
          Swipe horizontally to explore all 6 modules →
        </p>
      </div>

      {/* Desktop: Unified 6-Card Grid */}
      <div className="hidden md:grid md:grid-cols-3 md:gap-4 lg:gap-6">
        {FEATURE_MODULES.map((mod) => (
          <FeatureModuleCard
            key={`card-${mod.slug}`}
            mod={mod}
            truncateDesktop={true}
            isExpanded={expandedSlug === mod.slug}
            onToggleExpand={() =>
              setExpandedSlug((prev) => (prev === mod.slug ? null : mod.slug))
            }
          />
        ))}
      </div>
    </div>
  );
}
