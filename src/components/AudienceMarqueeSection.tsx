import React from "react";
import { AUDIENCE_CARDS, CAPABILITY_MARQUEE } from "@/data/billify";
import { AudienceShowcaseClient } from "./AudienceShowcaseClient";
import { TrustFlapGrid } from "./TrustFlapGrid";

/**
 * Server Component wrapper keeping all SEO headings and audience workflow copy
 * rendered server-side while delegating clockwork zig-zag motion & scroll to the island.
 */
export function AudienceMarqueeSection() {
  return (
    <section
      id="audiences"
      aria-labelledby="trust-title"
      className="cv-auto border-b border-[#171715] bg-[#f3efe6] px-5 md:px-[clamp(22px,5vw,80px)] pt-[clamp(48px,6.2vw,88px)] pb-[clamp(56px,6.5vw,92px)]"
    >
      <div className="text-center max-w-[1040px] mx-auto mb-10 md:mb-12">
        <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-4 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
          Industry Ready Features
        </p>
        <h2
          id="trust-title"
          className="text-[clamp(34px,3.6vw,58px)] font-semibold tracking-[-0.055em] leading-[0.98] text-balance m-0"
        >
          From counter sales to godown stock and{" "}
          <em className="font-serif italic font-medium pr-1.5">CA-ready</em> books.
        </h2>
      </div>

      <AudienceShowcaseClient capabilities={CAPABILITY_MARQUEE} cards={AUDIENCE_CARDS} />
      <TrustFlapGrid />
    </section>
  );
}
