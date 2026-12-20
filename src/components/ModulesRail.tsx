"use client";

import React from "react";
import { FeatureCardsGrid } from "./FeaturesShowcaseClient";
import { WorkflowTheatre } from "./WorkflowTheatre";

export function ModulesRail() {
  return (
    <section
      id="features"
      aria-labelledby="products-title"
      className="cv-auto overflow-x-clip border-b border-[#171715] bg-[#f3efe6] px-5 md:px-[clamp(22px,5vw,80px)] pt-[clamp(56px,7vw,100px)] pb-[clamp(70px,8vw,112px)]"
    >
      <div className="text-center max-w-[940px] mx-auto mb-9">
        <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-4 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
          BUILT FOR GROWING BUSINESSES
        </p>
        <h2
          id="products-title"
          className="text-[clamp(36px,4vw,62px)] font-semibold tracking-[-0.055em] leading-[0.98] text-balance m-0"
        >
          Built for shops, traders &amp; teams,{" "}
          <em className="font-serif italic font-medium">ready from day one</em>.
        </h2>
        <p className="mt-4 text-[17px] md:text-[18px] text-[#615e57] leading-[1.45] max-w-[740px] mx-auto">
          From retail counters and wholesale distributors to manufacturers, civil contractors, service agencies, and bookkeepers or CAs.
        </p>
      </div>

      <div className="max-w-[1260px] mx-auto">
        {/* Copied 6-Card Feature Grid (full height visible on Homepage, no View more/less) */}
        <FeatureCardsGrid truncateOnDesktop={false} />

        {/* Embedded Interactive Workflow Stage directly below */}
        <WorkflowTheatre embedded />
      </div>
    </section>
  );
}
