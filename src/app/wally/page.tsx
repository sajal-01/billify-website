import React from "react";
import { WallyPersonalityBanner } from "@/components/WallyPersonalityBanner";
import { WallyShowcaseClient } from "@/components/WallyShowcaseClient";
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
