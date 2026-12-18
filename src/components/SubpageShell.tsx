import React from "react";
import Link from "next/link";
import { PixelArrow } from "./PixelIcons";

interface SubpageShellProps {
  eyebrow: string;
  title: string;
  emphasis?: string;
  subtitle: string;
  badge?: string;
  accent?: "coral" | "sky" | "yellow" | "green" | "pink";
  children: React.ReactNode;
}

const ACCENT_MAP = {
  coral: "bg-[#f9c1b5]",
  sky: "bg-[#cdebfa]",
  yellow: "bg-[#ffe79c]",
  green: "bg-[#b7e8d0]",
  pink: "bg-[#f8cde3]",
};

export function SubpageShell({
  eyebrow,
  title,
  emphasis,
  subtitle,
  badge,
  accent = "sky",
  children,
}: SubpageShellProps) {
  return (
    <div className="bg-[#f3efe6] text-[#171715]">
      <section className="border-b border-[#171715] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="grain-overlay absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
        />
        <div className="relative z-10 max-w-[1260px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase before:content-['■'] before:mr-2 before:text-[7px]">
              {eyebrow}
            </span>
            {badge && (
              <span className={`font-mono text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border border-[#171715] ${ACCENT_MAP[accent]}`}>
                {badge}
              </span>
            )}
          </div>

          <h1 className="text-[clamp(36px,4.5vw,66px)] font-semibold tracking-[-0.055em] leading-[0.96] max-w-[18ch] text-balance m-0">
            {title}{" "}
            {emphasis && <em className="font-serif italic font-medium">{emphasis}</em>}
          </h1>

          <p className="mt-4 max-w-[680px] text-[17px] md:text-[18.5px] leading-[1.48] text-[#615e57]">
            {subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#get-started"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13.5px] font-bold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#4285f4] transition-all"
            >
              Get launch updates <PixelArrow size={11} />
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 border border-[#171715] bg-[#fffdf8] text-[#171715] text-[13.5px] font-bold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ffc51b] transition-all"
            >
              All features
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1260px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] py-12 md:py-16">
        {children}
      </div>
    </div>
  );
}
