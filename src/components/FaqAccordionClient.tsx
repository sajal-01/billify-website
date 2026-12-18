"use client";

import React, { useState } from "react";
import type { FaqItem } from "@/data/billify";

interface Props {
  items: FaqItem[];
}

/**
 * Keeps all FAQ questions & answers rendered in initial SSR DOM for SEO
 * while driving smooth CSS grid-row disclose & collapse transitions with yellow +/- controls.
 */
export function FaqAccordionClient({ items }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.num}
            className="border-b border-[#171715]/25 last:border-b-0 py-1"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.num}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full cursor-pointer py-4 flex items-center gap-3.5 text-left font-bold text-[16px] md:text-[17.5px] tracking-[-0.015em] text-[#171715] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171715] rounded-lg"
            >
              <span className="font-pixel text-[12px] text-[#615e57] font-normal shrink-0">
                {item.num}
              </span>
              <span className="flex-1">{item.question}</span>
              <span
                aria-hidden="true"
                className={`w-8 h-8 rounded-full border border-[#171715] grid place-items-center text-[18px] font-bold leading-none shrink-0 shadow-[2px_2px_0_#171715] transition-all duration-200 ${
                  isOpen ? "bg-[#ffc51b] rotate-0" : "bg-[#ffe79c] hover:bg-[#ffc51b]"
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>

            <div
              id={`faq-panel-${item.num}`}
              className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <p className="pl-8 pr-4 pb-5 pt-0.5 text-[14.5px] leading-[1.58] text-[#171715]/85 m-0">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
