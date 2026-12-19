"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TRUST_CARDS, type TrustCardItem } from "@/data/billify";
import { PixelArrow } from "./PixelIcons";

const KIND_BG: Record<TrustCardItem["kind"], string> = {
  safety: "bg-[#cdebfa]/40",
  audit: "bg-[#ffe79c]/40",
  gst: "bg-[#f9c1b5]/40",
  license: "bg-[#fffdf8]",
};

const ART_BG: Record<TrustCardItem["kind"], string> = {
  safety: "bg-[#cdebfa]",
  audit: "bg-[#ffe79c]",
  gst: "bg-[#f9c1b5]",
  license: "bg-[#f8cde3]",
};

const ART_IMG: Record<string, string> = {
  backups: "/assets/editorial/edition-offline.jpg",
  roles: "/assets/editorial/hero-workspace.jpg",
  engine: "/assets/editorial/closing-art.jpg",
  "gst-caveat": "/assets/editorial/edition-cloud.jpg",
  tests: "/assets/editorial/hero-workspace.jpg",
  license: "/assets/editorial/closing-art.jpg",
};

export function TrustFlapGrid() {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  return (
    <div id="trust" className="mt-10 md:mt-14">
      {/* Compact 6-Card Split-Flap Bento Grid (2-col compact bento on mobile, 6-col bento on desktop) */}
      <div className="max-w-[1260px] mx-auto grid grid-cols-2 lg:grid-cols-6 gap-2 rounded-[18px] shadow-[0_18px_48px_rgba(23,23,21,0.07)]">
        {TRUST_CARDS.map((card, idx) => {
          const isBig = idx === 0 || idx === 5;
          const gridPlacement =
            idx === 0
              ? "col-span-2 lg:col-span-2 lg:row-span-2 min-h-[168px] lg:min-h-[360px]"
              : idx === 5
                ? "col-span-2 lg:col-start-5 lg:col-span-2 lg:row-start-1 lg:row-span-2 min-h-[154px] lg:min-h-[360px]"
                : "col-span-1 lg:col-span-1 min-h-[146px] lg:min-h-[176px]";

          const isFlipped = flippedIndex === idx;

          return (
            <div
              key={card.id}
              className={`relative rounded-[14px] border border-[#171715]/15 bg-[#fffdf8] overflow-hidden ${gridPlacement}`}
              onMouseEnter={() => setFlippedIndex(idx)}
              onMouseLeave={() => setFlippedIndex(null)}
            >
              <Link
                href={card.href}
                className={`h-full flex flex-col justify-between ${KIND_BG[card.kind]} transition-transform duration-200 hover:-translate-y-0.5 ${
                  isBig ? "p-3.5 pb-6 sm:p-5 md:p-6 lg:pb-9" : "p-2.5 pb-6 sm:p-3.5 lg:pb-7"
                }`}
              >
                <div
                  className={`relative overflow-hidden ${ART_BG[card.kind]} ${
                    isBig
                      ? "-mx-3.5 -mt-3.5 h-[84px] mb-2.5 sm:-mx-5 sm:-mt-5 sm:h-[120px] md:-mx-6 md:-mt-6 lg:h-[205px] lg:mb-3.5"
                      : "-mx-2.5 -mt-2.5 h-[46px] mb-2 sm:-mx-3.5 sm:-mt-3.5 lg:h-[62px] lg:mb-2.5"
                  }`}
                >
                  <img
                    src={ART_IMG[card.id] ?? "/assets/editorial/hero-workspace.jpg"}
                    alt=""
                    aria-hidden="true"
                    width={640}
                    height={360}
                    loading="lazy"
                    className="w-full h-full object-cover object-center mix-blend-multiply opacity-85"
                  />
                  <div aria-hidden="true" className="grain-overlay absolute inset-0 opacity-35 mix-blend-overlay" />
                  <span className="absolute bottom-1.5 left-2.5 lg:bottom-2 lg:left-3 font-mono text-[8.5px] lg:text-[9px] font-bold tracking-[0.07em] uppercase rounded-full bg-[#fffdf8]/90 px-2 py-0.5">
                    {card.tag}
                  </span>
                </div>

                <div>
                  {card.stat && (
                    <b
                      className={`font-pixel font-normal block leading-none mb-1.5 lg:mb-2 transition-transform duration-300 ${
                        isFlipped ? "scale-[1.03]" : ""
                      } ${isBig ? "text-[24px] sm:text-[32px] lg:text-[42px]" : "text-[15px] lg:text-[20px]"}`}
                    >
                      {card.stat}
                    </b>
                  )}
                  <h3 className={`font-bold tracking-[-0.02em] leading-[1.15] m-0 ${isBig ? "text-[16px] sm:text-[18px] lg:text-[20px]" : "text-[12px] lg:text-[14px]"}`}>
                    {card.title}
                  </h3>
                  <p className={`text-[#615e57] mt-1 lg:mt-1.5 m-0 leading-[1.38] lg:leading-[1.42] ${isBig ? "text-[12px] lg:text-[13.5px] line-clamp-3 lg:line-clamp-4" : "text-[10.5px] lg:text-[11.5px] line-clamp-2"}`}>
                    {card.description}
                  </p>
                </div>

                <span className="absolute bottom-2 right-2.5 lg:bottom-2.5 lg:right-3 opacity-75">
                  <PixelArrow size={11} />
                </span>
              </Link>

              {/* Mechanical Split-Flap Hinge Tabs */}
              <i
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 inset-x-0 -translate-y-1/2 h-3 flex justify-between px-0.5"
              >
                <span className="w-[3px] h-1.5 rounded-full bg-[#fffdf8]/80 shadow-xs" />
                <span className="w-[3px] h-1.5 rounded-full bg-[#fffdf8]/80 shadow-xs" />
              </i>
            </div>
          );
        })}
      </div>

      {/* 2 Conversion Utility Buttons on a single line */}
      <div className="mt-7 md:mt-8 flex flex-nowrap items-center justify-center gap-2.5 sm:gap-3">
        <Link
          href="/tools"
          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-3 sm:px-5 border border-[#171715] bg-[#cdebfa] text-[12.5px] sm:text-[13.5px] font-bold whitespace-nowrap transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#171715]"
        >
          Free GST &amp; HSN Tools <PixelArrow size={11} />
        </Link>
        <Link
          href="/gst-guide"
          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-3 sm:px-5 border border-[#171715] bg-[#fffdf8] text-[12.5px] sm:text-[13.5px] font-bold whitespace-nowrap transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#00ad68]"
        >
          GST Prep Guide
        </Link>
      </div>
    </div>
  );
}
