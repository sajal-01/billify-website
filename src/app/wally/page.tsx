import React from "react";
import Link from "next/link";
import { WallyPersonalityBanner } from "@/components/WallyPersonalityBanner";
import { WallyShowcaseClient } from "@/components/WallyShowcaseClient";
import { PixelArrow } from "@/components/PixelIcons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Wally AI — Autonomous Billing Assistant",
  description:
    "Meet Wally in Billify: live ledger & stock lookups, human-confirmed document drafts, deterministic GST math, and 9 Indian languages roadmap.",
  path: "/wally",
});

export default function WallyPage() {
  return (
    <div className="bg-[#f3efe6] text-[#171715] min-h-screen">
      {/* Top Personality Hero Section (replacing duplicate banner above it) */}
      <section className="border-b border-[#171715] bg-[#ffe79c]/45 px-5 md:px-[clamp(22px,5vw,80px)] pt-8 pb-12 md:pt-10 md:pb-14">
        <div className="max-w-[1220px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#171715]/80 hover:text-[#171715]"
            >
              <PixelArrow size={10} className="rotate-180" /> Back to Billify Overview
            </Link>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8]">
              LOOKUPS · DRAFTS · 9 LANGUAGES
            </span>
          </div>

          <WallyPersonalityBanner
            headingAs="h1"
            secondaryHref="#wally-simulator"
            secondaryLabel="Try Interactive Simulator"
          />
        </div>
      </section>

      <div className="px-5 md:px-[clamp(22px,5vw,80px)] py-12 md:py-16">
        <div className="max-w-[1220px] mx-auto">
          <WallyShowcaseClient />
        </div>
      </div>
    </div>
  );
}
