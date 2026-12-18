import React from "react";
import Link from "next/link";
import { FAQ_ITEMS } from "@/data/billify";
import { LaunchUpdateForm } from "./LaunchUpdateForm";
import { FaqAccordionClient } from "./FaqAccordionClient";

/**
 * Pure React Server Component rendering SEO FAQ items, schema-matched text,
 * and closing product copy directly in SSR HTML.
 */
export function FaqAndClosing() {
  return (
    <>
      {/* FAQ Section */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="cv-auto border-b border-[#171715] bg-[#f3efe6] px-5 md:px-[clamp(22px,5vw,80px)] py-[clamp(58px,6.5vw,92px)]"
      >
        <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-3 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
              QUESTIONS &amp; CAVEATS
            </p>
            <h2
              id="faq-title"
              className="text-[clamp(34px,3.8vw,56px)] font-semibold tracking-[-0.055em] leading-[0.98] m-0"
            >
              Answers before{" "}
              <em className="font-serif italic font-medium">you switch</em>.
            </h2>
            <p className="mt-4 text-[16px] text-[#615e57] leading-[1.45] max-w-[420px]">
              Clear status on offline usage, Windows &amp; Android builds, GST preparation limits, Wally boundaries, backups, and POS hardware.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-[13px] font-bold underline underline-offset-4">
              <Link href="/download">Download OFFLINE v0.1.0</Link>
              <Link href="/release-notes">Release notes (v0.1.0)</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms &amp; Licence</Link>
            </div>
          </div>

          <FaqAccordionClient items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Vibrant Editorial Closing + Launch Updates / Demo Form */}
      <section
        id="get-started"
        aria-labelledby="closing-title"
        className="relative isolate border-b border-[#171715] bg-[#64ca9d] text-[#171715] px-5 md:px-[clamp(22px,5vw,80px)] py-[clamp(64px,7vw,96px)] overflow-hidden"
      >
        <img
          src="/assets/editorial/closing-art.jpg"
          alt=""
          aria-hidden="true"
          width={1344}
          height={756}
          loading="lazy"
          className="pointer-events-none absolute inset-0 -z-30 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(243,239,230,0.97)_0%,rgba(243,239,230,0.93)_48%,rgba(243,239,230,0.72)_76%,rgba(243,239,230,0.42)_100%),radial-gradient(60%_74%_at_50%_52%,rgba(243,239,230,0.55)_0%,rgba(243,239,230,0)_80%)]"
        />
        <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 -z-10 opacity-20 mix-blend-overlay" />

        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_minmax(340px,490px)] gap-10 lg:gap-12 items-center">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-5 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
              LAUNCH UPDATES &amp; DEMOS
            </p>
            <h2
              id="closing-title"
              className="text-[clamp(44px,5.6vw,84px)] font-semibold tracking-[-0.06em] leading-[0.95] text-balance m-0"
            >
              Put Billify to work.{" "}
              <em className="font-serif italic font-normal block mt-1">Locally first.</em>
            </h2>
            <p className="mt-5 text-[16.5px] md:text-[18px] font-medium max-w-[460px] leading-[1.45]">
              Download the offline demo starter pack now, request a guided walkthrough, or join the Billify CLOUD waitlist for shared multi-branch sync.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13.5px] font-bold hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#ffc51b] transition-all"
              >
                Download OFFLINE v0.1.0 →
              </Link>
              <Link
                href="/wally"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 border border-[#171715] bg-[#ffe79c] text-[#171715] text-[13.5px] font-bold hover:-translate-y-0.5 transition-all"
              >
                Explore Wally AI
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-[12px]">
              <span><b>v0.1.0</b> baseline e08682d</span>
              <span className="w-px h-3.5 bg-[#171715]/30" aria-hidden="true" />
              <span><b>2</b> editions: OFFLINE &amp; CLOUD</span>
              <span className="w-px h-3.5 bg-[#171715]/30" aria-hidden="true" />
              <span><b>9</b> Indian workflows in deck</span>
            </div>
          </div>

          <LaunchUpdateForm />
        </div>
      </section>
    </>
  );
}
