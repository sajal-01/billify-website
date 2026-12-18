import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play, ShieldCheck, Globe2 } from "lucide-react";

interface WallyPersonalityBannerProps {
  headingAs?: "h1" | "h2";
  headingId?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  lazyImage?: boolean;
  variant?: "home" | "wally-page";
}

/**
 * Shared server-rendered Wally personality showcase banner used as the primary
 * top hero on `/wally` and the featured spotlight header on `/`.
 */
export function WallyPersonalityBanner({
  headingAs = "h2",
  headingId,
  secondaryHref = "#wally-simulator",
  secondaryLabel = "Try Interactive Simulator",
  lazyImage = false,
  variant = "wally-page",
}: WallyPersonalityBannerProps) {
  const HeadingTag = headingAs;

  return (
    <div className="rounded-[24px] border border-[#171715] bg-[#ffe79c] overflow-hidden shadow-[6px_6px_0_#171715]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-6 sm:p-8 md:p-10 flex flex-col justify-between bg-[linear-gradient(135deg,#ffe79c_0%,#fff3c4_55%,#f7c5df_100%)] border-b lg:border-b-0 lg:border-r border-[#171715]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#171715] bg-[#fffdf8] px-3 py-1 mb-5">
              <img
                src="/assets/wally/wally-icon.jpg"
                alt="Wally mascot avatar"
                width={24}
                height={24}
                className="w-6 h-6 rounded-full object-cover"
              />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#171715]">
                Wally Autonomous AI Agent
              </span>
            </div>

            <HeadingTag id={headingId} className="text-[clamp(30px,3.6vw,48px)] font-semibold tracking-[-0.04em] leading-[1.05] text-[#171715] m-0">
              Friendly face on top.{" "}
              <em className="font-serif italic font-medium">Deterministic engine underneath.</em>
            </HeadingTag>

            <p className="mt-4 text-[15.5px] leading-[1.6] text-[#171715]/85 m-0">
              Wally is Billify’s built-in assistant—accessible right from the floating chat launcher or full-page
              command workspace. Unlike generic chatbots that guess invoice totals, Wally invokes Billify’s tested
              billing &amp; GST engine and asks for your confirmation before posting anything permanent.
            </p>
          </div>

          {variant === "home" ? (
            <div className="mt-7 space-y-4">
              <div className="inline-flex flex-wrap items-center gap-4 text-[13px] font-semibold text-[#171715]/85">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#006c4d]" aria-hidden="true" /> Source-cited lookups
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#1955d7]" aria-hidden="true" /> 9 Indian languages roadmap
                </span>
              </div>
              <div>
                <Link
                  href="/wally"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] pl-3 pr-5 border-2 border-[#171715] bg-[#9ddcf6] text-[#171715] text-[14.5px] font-bold shadow-[4px_4px_0_#171715] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#00ad68]"
                >
                  <img
                    src="/assets/wally/wally-icon.jpg"
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                    className="w-[26px] h-[26px] rounded-full object-cover"
                  />
                  <span>Explore Full Wally AI Page</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13px] font-bold hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#00ad68] transition-all"
              >
                Try Wally in OFFLINE v0.1.0 <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#171715] bg-[#fffdf8] text-[#171715] text-[13px] font-bold hover:bg-[#cdebfa] transition-colors"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" /> {secondaryLabel}
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 relative bg-[#fffdf8] min-h-[300px]">
          <img
            src="/assets/wally/wally-personality.jpg"
            alt="Four colorful Wally plush characters representing lookup, draft, tax verification, and regional language assistance"
            width={1344}
            height={756}
            loading={lazyImage ? "lazy" : "eager"}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
            <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#171715] bg-[#cdebfa] text-[#171715]">
              Committed P13: Lookups + Drafts
            </span>
            <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#171715] bg-[#d5f5e5] text-[#171715]">
              468 Verified Engine Tests
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
