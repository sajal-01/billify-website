"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import { FEATURE_MODULES, type AccentColor, type FeatureModule } from "@/data/billify";
import { FEATURE_VISUALS } from "@/data/featureVisuals";
import { ModuleSplitExplorer } from "./ModuleSplitExplorer";
import { TrustFlapGrid } from "./TrustFlapGrid";

const ACCENT_HOVER_SHADOW: Record<AccentColor, string> = {
  green: "hover:shadow-[7px_7px_0_#00ad68,-2px_-2px_0_#171715]",
  sky: "hover:shadow-[7px_7px_0_#9ddcf6,-2px_-2px_0_#171715]",
  yellow: "hover:shadow-[7px_7px_0_#ffc51b,-2px_-2px_0_#171715]",
  pink: "hover:shadow-[7px_7px_0_#ef82bb,-2px_-2px_0_#171715]",
  coral: "hover:shadow-[7px_7px_0_#f36b50,-2px_-2px_0_#171715]",
};

const SHORT_CARD_BULLETS: Record<string, { label: string; text: string }[]> = {
  "gst-billing": [
    { label: "Quotes to RA bills:", text: "one-click conversion with zero double entry." },
    { label: "Live GST accuracy:", text: "auto HSN, CGST/SGST, IGST & cess math." },
    { label: "Immutable history:", text: "trace notes cleanly — never silent edits." },
  ],
  pos: [
    { label: "Rapid barcode flow:", text: "scan, hold & recall rush-hour queues." },
    { label: "Split tenders fast:", text: "Cash, UPI, Card & exchange credits together." },
    { label: "Instant 80 mm print:", text: "offline checkout without Wi-Fi lag." },
  ],
  inventory: [
    { label: "Multi-godown control:", text: "move stock & party price slabs cleanly." },
    { label: "FEFO & serials:", text: "track expiry batches and unit IMEIs." },
    { label: "One-level BOM:", text: "turn raw parts cleanly into finished stock." },
  ],
  accounting: [
    { label: "Live Day Book:", text: "invoices & expenses post double entry." },
    { label: "Bank CSV match:", text: "clear customer receipts & MSME dues fast." },
    { label: "CA-ready reports:", text: "instant Trial Balance, P&L & Balance Sheet." },
  ],
  "gst-reconciliation": [
    { label: "IMS V2.0 matching:", text: "spot supplier mismatches before ITC claims." },
    { label: "GSTR-1 & 3B CSVs:", text: "section tables & pre-filing block alerts." },
    { label: "Human-controlled:", text: "verified NIC JSON ready for portal upload." },
  ],
  wally: [
    { label: "Ask naturally:", text: "query overdue bills, low stock, or GST gaps." },
    { label: "Engine-verified:", text: "numbers run on tested tools — zero guesses." },
    { label: "One-click review:", text: "drafts always pause for human approval." },
  ],
};

const ACCENT_SURFACE: Record<AccentColor, string> = {
  green: "bg-[#b7e8d0]",
  sky: "bg-[#cdebfa]",
  yellow: "bg-[#ffe79c]",
  pink: "bg-[#f8cde3]",
  coral: "bg-[#f9c1b5]",
};

function FeatureModuleCard({
  mod,
  isMobileCarousel,
  truncateDesktop,
  isExpanded,
  onToggleExpand,
}: {
  mod: FeatureModule;
  isMobileCarousel: boolean;
  truncateDesktop: boolean;
  isExpanded: boolean;
  onToggleExpand?: () => void;
}) {
  const vis = FEATURE_VISUALS[mod.slug] ?? FEATURE_VISUALS["gst-billing"];
  const bullets = SHORT_CARD_BULLETS[mod.slug] ?? [];

  return (
    <div
      data-carousel-item={isMobileCarousel ? "true" : undefined}
      className={
        isMobileCarousel
          ? "snap-center snap-always shrink-0 w-full px-2.5"
          : truncateDesktop
          ? "relative md:h-[470px]"
          : "h-full"
      }
    >
      <article
        className={`relative cursor-pointer group rounded-[22px] border-2 border-[#171715] bg-[#fffdf8] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${ACCENT_HOVER_SHADOW[mod.accent]} ${
          !isMobileCarousel && truncateDesktop && isExpanded
            ? "md:absolute md:inset-x-0 md:top-0 md:z-20 md:h-auto shadow-[10px_10px_0_#171715]"
            : "h-full shadow-[5px_5px_0_#171715]"
        }`}
      >
        <div>
          {/* Photorealistic Image Header with subtle zoom on card hover */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#171715] bg-[#e7e1d4]">
            <img
              src={vis.image}
              alt={vis.imageAlt}
              width={1152}
              height={864}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#171715]/35 via-transparent to-transparent pointer-events-none"
            />
            <span className="absolute top-3 left-3 font-pixel text-[15px] px-2.5 py-1 border border-[#171715] bg-[#fffdf8] shadow-[2px_2px_0_#171715]">
              {mod.code}
            </span>
          </div>

          {/* Colored Title Band with underlined clickable heading + animated ↗ icon */}
          <div className={`px-5 py-3.5 border-b border-[#171715] ${vis.bandBg}`}>
            <h2 className="text-[21px] font-bold tracking-[-0.03em] m-0 text-[#171715]">
              <Link
                href={mod.href}
                className="group/title inline-flex items-center gap-1.5 underline decoration-[#171715]/60 underline-offset-4 hover:decoration-[#171715] text-[#171715] after:content-[''] after:absolute after:inset-0 after:z-10"
              >
                <span>{mod.title}</span>
                <ArrowUpRight
                  className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </h2>
            <p className="font-mono text-[11px] font-semibold text-[#171715]/75 mt-1 m-0">
              {mod.subtitle}
            </p>
          </div>

          {/* Concise Highlighted Body — generous bottom padding on all cards */}
          <div
            className={`relative px-5 pt-4 ${
              truncateDesktop && !isExpanded ? "h-[132px] overflow-hidden" : "pb-6"
            }`}
          >
            <div className="space-y-3">
              <p className="text-[14px] leading-[1.45] text-[#171715] m-0">
                <mark
                  className="font-bold text-[#171715] px-1 rounded bg-transparent"
                  style={{
                    background: `linear-gradient(180deg, transparent 52%, ${vis.highlightHex} 52% 95%, transparent 95%)`,
                  }}
                >
                  {vis.leadWord}
                </mark>{" "}
                for <strong>{vis.boldPhrase}</strong> —{" "}
                <em className="font-serif italic font-medium text-[15px]">{vis.italicOutcome}.</em>
              </p>

              <ul className="space-y-1.5 m-0 p-0 list-none">
                {bullets.map((b) => (
                  <li
                    key={b.label}
                    className="flex items-start gap-2 text-[12.8px] leading-[1.4] text-[#171715]/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00ad68] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-[#171715]">{b.label}</strong> {b.text}
                    </span>
                  </li>
                ))}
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
                  className="pointer-events-auto relative z-20 cursor-pointer inline-flex items-center gap-1.5 rounded-none border border-[#171715] bg-[#ffe79c] hover:bg-[#ffc51b] px-4 py-1.5 text-[12px] font-bold text-[#171715] shadow-[2px_2px_0_#171715] transition-colors"
                >
                  <span>View more</span>
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Collapse control when expanded overlay is open */}
            {truncateDesktop && isExpanded && onToggleExpand && (
              <div className="relative z-20 pt-3 flex justify-center">
                <button
                  type="button"
                  onClick={onToggleExpand}
                  aria-expanded={true}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-none border border-[#171715] bg-[#f3efe6] hover:bg-[#ffe79c] px-4 py-1.5 text-[12px] font-bold text-[#171715] shadow-[2px_2px_0_#171715] transition-colors"
                >
                  <span>View less</span>
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export function FeatureCardsGrid({
  truncateOnDesktop = true,
}: {
  truncateOnDesktop?: boolean;
}) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [activeMobIdx, setActiveMobIdx] = useState(0);
  const [autoStopped, setAutoStopped] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!expandedSlug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedSlug(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expandedSlug]);

  // Continuous 5-second auto-scroll on mobile until user clicks Previous or Next
  useEffect(() => {
    if (autoStopped) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = window.setInterval(() => {
      if (window.innerWidth >= 768) return;
      setActiveMobIdx((prev) => {
        const next = (prev + 1) % FEATURE_MODULES.length;
        const el = carouselRef.current;
        if (el) {
          const cards = el.querySelectorAll<HTMLElement>("[data-carousel-item='true']");
          const targetCard = cards[next];
          if (targetCard) {
            el.scrollTo({ left: targetCard.offsetLeft, behavior: "smooth" });
          }
        }
        return next;
      });
    }, 5000);
    return () => window.clearInterval(id);
  }, [autoStopped]);

  const handleMobileScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-carousel-item='true']"));
    if (!cards.length) return;
    const centerX = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - centerX);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    if (closest !== activeMobIdx) {
      setActiveMobIdx(closest);
    }
  };

  const scrollToCard = (targetIdx: number, manual = false) => {
    if (manual) setAutoStopped(true);
    const clamped = Math.max(0, Math.min(FEATURE_MODULES.length - 1, targetIdx));
    setActiveMobIdx(clamped);
    const el = carouselRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-carousel-item='true']");
    const targetCard = cards[clamped];
    if (targetCard) {
      el.scrollTo({ left: targetCard.offsetLeft, behavior: "smooth" });
    }
  };

  const prevMod = activeMobIdx > 0 ? FEATURE_MODULES[activeMobIdx - 1] : null;
  const nextMod = activeMobIdx < FEATURE_MODULES.length - 1 ? FEATURE_MODULES[activeMobIdx + 1] : null;

  return (
    <>
      {/* Mobile: Centered 1-at-a-Time Horizontal Carousel (5s auto-scroll until nav click, top padding prevents hover crop) */}
      <div className="md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleMobileScroll}
          aria-label="Billify feature cards carousel"
          className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory pt-2.5 pb-5 scroll-smooth"
        >
          {FEATURE_MODULES.map((mod) => (
            <FeatureModuleCard
              key={`mob-${mod.slug}`}
              mod={mod}
              isMobileCarousel={true}
              truncateDesktop={false}
              isExpanded={true}
            />
          ))}
        </div>

        {/* Navigation Controls: Smooth animated width/opacity transition on Previous to prevent layout jump/flicker */}
        <div className="mt-2 flex items-center gap-3 px-2.5">
          <div
            className={`shrink-0 overflow-hidden transition-[width,opacity,margin] duration-300 ease-out ${
              activeMobIdx > 0
                ? "w-11 opacity-100 mr-0"
                : "w-0 opacity-0 -mr-3 pointer-events-none"
            }`}
          >
            <button
              type="button"
              tabIndex={activeMobIdx > 0 ? 0 : -1}
              onClick={() => scrollToCard(activeMobIdx - 1, true)}
              aria-label={prevMod ? `Previous card: ${prevMod.shortTitle}` : "Previous card"}
              className="cursor-pointer w-11 h-[50px] shrink-0 rounded-none border border-[#171715] bg-[#fffdf8] text-[#171715] grid place-items-center shadow-[3px_3px_0_#171715] hover:bg-[#ffe79c] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            disabled={!nextMod}
            onClick={() => scrollToCard(activeMobIdx + 1, true)}
            aria-label={nextMod ? `Next card: ${nextMod.shortTitle}` : "Reached last card"}
            className={`cursor-pointer disabled:cursor-not-allowed flex-1 h-[50px] flex items-center justify-between gap-2 rounded-none border border-[#171715] px-4 text-left transition-all duration-300 min-w-0 ${
              nextMod
                ? "bg-[#ffc51b] hover:bg-[#ffce3a] text-[#171715] shadow-[3px_3px_0_#171715]"
                : "bg-[#e7e1d4]/70 border-[#171715]/30 text-[#615e57] opacity-45 shadow-none"
            }`}
          >
            <div className="min-w-0 leading-tight flex-1 overflow-hidden">
              <span className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#171715]/75">
                Next
              </span>
              <span
                key={nextMod ? nextMod.slug : "end"}
                className="block text-[12.5px] font-bold truncate animate-card-arrive"
              >
                {nextMod ? nextMod.shortTitle : "All modules"}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop: Unified 6-Card Grid */}
      <div className="hidden md:grid md:grid-cols-3 md:gap-4 lg:gap-6">
        {FEATURE_MODULES.map((mod) => (
          <FeatureModuleCard
            key={`card-${mod.slug}`}
            mod={mod}
            isMobileCarousel={false}
            truncateDesktop={truncateOnDesktop}
            isExpanded={!truncateOnDesktop || expandedSlug === mod.slug}
            onToggleExpand={
              truncateOnDesktop
                ? () => setExpandedSlug((prev) => (prev === mod.slug ? null : mod.slug))
                : undefined
            }
          />
        ))}
      </div>
    </>
  );
}

export function FeaturesShowcaseClient() {
  return (
    <div className="space-y-10">
      <h1 className="sr-only">Billify Features — Six Connected Business Modules</h1>

      {/* Mobile Only: Bento Trust Grid replacing ModuleSplitExplorer */}
      <div className="md:hidden">
        <TrustFlapGrid />
      </div>

      {/* Desktop / Tablet: Interactive Module Specification Explorer */}
      <div className="hidden md:block">
        <ModuleSplitExplorer />
      </div>

      <FeatureCardsGrid />
    </div>
  );
}
