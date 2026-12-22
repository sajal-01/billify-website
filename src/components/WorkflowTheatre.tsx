"use client";

import { GinteeWordmark } from "./GinteeWordmark";
import React, { useEffect, useRef, useState } from "react";
import { WORKFLOW_DEMOS, type AccentColor } from "@/data/gintee";
import { PixelArrow, PixelArrowDown, PixelCheck } from "./PixelIcons";

const FIELD_BG: Record<AccentColor, string> = {
  coral: "bg-[#f38067]",
  sky: "bg-[#a7def5]",
  yellow: "bg-[#ffce3a]",
  green: "bg-[#5ac899]",
  pink: "bg-[#f295c4]",
};

export function WorkflowTheatre({ embedded = false }: { embedded?: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (stopped || paused || reducedMotion) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % WORKFLOW_DEMOS.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [stopped, paused, reducedMotion]);

  const selectTab = (index: number, focus = false) => {
    setStopped(true);
    setActive(index);
    if (focus) {
      tabRefs.current[index]?.focus();
      tabRefs.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const map: Record<string, number> = {
      ArrowRight: (index + 1) % WORKFLOW_DEMOS.length,
      ArrowLeft: (index - 1 + WORKFLOW_DEMOS.length) % WORKFLOW_DEMOS.length,
      Home: 0,
      End: WORKFLOW_DEMOS.length - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      selectTab(map[e.key], true);
    }
  };

  const current = WORKFLOW_DEMOS[active];

  const stageBox = (
    <div
      ref={sectionRef}
      id={embedded ? "workflows" : undefined}
      className={`border border-[#171715] bg-[#fffdf8] max-w-[1440px] mx-auto w-full min-w-0 overflow-hidden ${embedded ? "mt-10" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
        {/* Tablist */}
        <div
          role="tablist"
          aria-label="Gintee workflow previews"
          className="no-scrollbar border-b border-[#171715] flex md:grid md:grid-cols-5 overflow-x-auto scroll-smooth"
        >
          {WORKFLOW_DEMOS.map((demo, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={demo.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`workflow-tab-${demo.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative shrink-0 w-[195px] md:w-auto flex items-center gap-2.5 min-h-[60px] md:min-h-[64px] px-3.5 py-3 text-left text-[13.5px] md:text-[14px] font-bold leading-tight border-r border-[#171715] last:border-r-0 cursor-pointer transition-colors ${
                  isSelected
                    ? `${FIELD_BG[demo.accent]} text-[#171715] after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-[#171715]`
                    : "bg-transparent text-[#171715] hover:bg-[#f3efe6]/70"
                }`}
              >
                <span className="font-pixel text-[11px] font-normal">{demo.tabNumber}</span>
                <span>{demo.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Panel */}
        <div
          role="tabpanel"
          id={`workflow-panel-${current.id}`}
          aria-labelledby={`workflow-tab-${current.id}`}
          tabIndex={0}
          className={`${FIELD_BG[current.accent]} min-h-[560px] flex flex-col justify-between gap-7 p-5 md:p-[clamp(26px,3vw,46px)] transition-colors duration-300`}
        >
          {/* Stage Head */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div>
              <span className="inline-block font-mono text-[9.5px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-full border border-[#171715] bg-[#fffdf8] mb-3">
                {current.badgeNote}
              </span>
              <h3 className="text-[clamp(28px,3.1vw,46px)] font-semibold tracking-[-0.045em] leading-[1.24] max-w-[600px] m-0">
                <span className="bg-[#fffdf8] px-3.5 py-1 box-decoration-clone">
                  {current.headline}{" "}
                  <em className="font-serif italic font-medium">{current.emphasis}</em>
                </span>
              </h3>
            </div>

          {/* Playful Organic Speech Bubble */}
            <div className="relative w-fit max-w-full sm:max-w-[500px] mt-2 bg-[#fffcf2] rounded-[28px_36px_30px_38px/32px_26px_40px_24px] px-5 sm:px-6 py-3.5 sm:py-4 shadow-[0_2px_4px_rgba(23,23,21,0.05),0_16px_34px_rgba(23,23,21,0.1)] animate-card-arrive">
              <small className="absolute -top-3 left-5 sm:left-6 -rotate-2 rounded-full border border-[#171715] bg-[#ef82bb] text-[#171715] px-3.5 py-1 text-[11px] font-extrabold tracking-[0.01em] shadow-[0_6px_14px_rgba(23,23,21,0.16)]">
                gintee flow
              </small>
              <span className="font-serif text-[15.5px] md:text-[17.5px] font-medium leading-[1.35] text-[#171715]">
                {current.wallyAsk}
              </span>
            </div>
          </div>

          {/* Interactive Stage Visuals per Tab */}
          <div key={current.id} className="my-auto min-w-0 w-full">
            {current.id === "pos-sale" && (
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_42px_1.15fr_48px_1fr] items-center gap-3.5 lg:gap-0 min-w-0 w-full">
                {/* Card 1: Counter Scan */}
                <article className="min-w-0 animate-idle-drift rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]">
                  <div className="rounded-xl h-24 mb-3 relative overflow-hidden bg-[radial-gradient(80%_110%_at_10%_100%,#ffc51b_0%,transparent_55%),radial-gradient(110%_120%_at_96%_4%,#ef82bb_0%,transparent_58%),radial-gradient(120%_150%_at_50%_40%,#f36b50_0%,#8a3d2a_100%)] grid place-items-center">
                    <span className="font-pixel text-[#fffdf8] text-[12px] sm:text-[14px] tracking-[0.16em] sm:tracking-[0.22em]">BARCODE WEDGE</span>
                    <span className="absolute bottom-2 left-2 rounded-full bg-[#1c0d0a]/35 backdrop-blur-sm text-[#fffdf8] px-2.5 py-0.5 text-[10px] font-semibold">
                      Cart #04 · Walk-in
                    </span>
                  </div>
                  <b className="text-[15px] font-bold block">2 items scanned</b>
                  <small className="text-[12px] text-[#615e57] block mt-0.5">
                    Router AX1800 + Cat6 Patch 5m
                  </small>
                  <p className="mt-2 font-mono text-[11px] font-bold text-[#006c4d]">
                    Subtotal ₹2,101.69 + 18% GST
                  </p>
                </article>

                {/* Flow Arrow */}
                <span className="hidden lg:block relative h-4" aria-hidden="true">
                  <i className="animate-lane-h absolute top-1/2 -mt-px left-0 right-3 h-[2px]" />
                  <PixelArrow size={14} className="absolute top-1/2 -translate-y-1/2 right-0 text-[#171715]" />
                </span>

                {/* Card 2: Split Tender */}
                <article
                  style={{ "--i": 1 } as React.CSSProperties}
                  className="animate-card-arrive relative rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]"
                >
                  <span className="animate-float-up font-pixel text-[15px] text-[#006c4d] bg-[#fffdf8] border border-[#171715] px-2 py-0.5 rounded-md absolute -top-3 right-4 pointer-events-none shadow-xs">
                    ₹2,480
                  </span>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#615e57] pb-2 border-b border-dashed border-[#171715]/20">
                    SPLIT TENDER · MANUAL CONFIRM
                  </h4>
                  <div className="divide-y divide-dashed divide-[#171715]/20 mt-1 text-[12.5px]">
                    <div className="py-2 flex items-center justify-between">
                      <span>Cash tender</span>
                      <b className="font-mono">₹1,500.00</b>
                    </div>
                    <div className="py-2 flex items-center justify-between">
                      <span>UPI (Manual confirmation)</span>
                      <b className="font-mono">₹980.00</b>
                    </div>
                    <div className="py-2 flex items-center justify-between">
                      <span>Change due</span>
                      <b className="font-mono text-[#006c4d]">₹0.00</b>
                    </div>
                  </div>
                  <span className="animate-stamp-pop mt-2 inline-flex items-center gap-1.5 rounded-md border border-[#00ad68] bg-[#eafff3] px-2.5 py-1 text-[10.5px] font-bold text-[#006c4d]">
                    <PixelCheck size={10} /> Retry-safe posted
                  </span>
                </article>

                {/* Flow Arrow */}
                <span className="hidden lg:block relative h-4" aria-hidden="true">
                  <i className="animate-lane-h absolute top-1/2 -mt-px left-0 right-3 h-[2px]" />
                  <PixelArrow size={14} className="absolute top-1/2 -translate-y-1/2 right-0 text-[#171715]" />
                </span>

                {/* Card 3: 80mm Receipt & Linked Credit Note */}
                <div className="grid gap-3">
                  <article
                    style={{ "--i": 2 } as React.CSSProperties}
                    className="animate-card-arrive rounded-2xl border border-[#171715] bg-[#fffdf8] p-3.5 shadow-[0_14px_28px_rgba(23,23,21,0.13)]"
                  >
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#615e57] mb-1">
                      80 MM THERMAL PRINT
                    </h4>
                    <p className="text-[12.5px] font-bold">POS-0881 · Tax Invoice Printed</p>
                    <p className="text-[11px] text-[#615e57] mt-0.5">
                      Godown stock &amp; cash ledger updated together.
                    </p>
                  </article>
                  <article
                    style={{ "--i": 3 } as React.CSSProperties}
                    className="animate-card-arrive rounded-2xl border border-[#171715] bg-[#fffdf8] p-3.5 shadow-[0_14px_28px_rgba(23,23,21,0.13)]"
                  >
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#615e57] mb-1">
                      LINKED RETURN FLOW
                    </h4>
                    <p className="text-[12.5px] font-bold">CN-0019 · Credit Note on POS-0881</p>
                    <p className="text-[11px] text-[#615e57] mt-0.5">
                      Restores qty cleanly without editing issued sale.
                    </p>
                  </article>
                </div>
              </div>
            )}

            {current.id === "order-dispatch" && (
              <div className="grid justify-items-center gap-3 min-w-0 w-full">
                <div className="flex flex-wrap justify-center gap-2 min-w-0 max-w-full">
                  {[
                    "SO-1042 · Approved",
                    "Party price list",
                    "Quantity slab (-5%)",
                    "Godown: Bhiwandi",
                    "Stock reserved: 0 GST posted",
                  ].map((chip, i) => (
                    <span
                      key={chip}
                      style={{ "--i": i } as React.CSSProperties}
                      className="animate-chip-drop rounded-full border border-[#171715] bg-[#fffdf8] px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-[11.5px] font-bold"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <span className="relative w-4 h-7 block" aria-hidden="true">
                  <i className="animate-lane-v absolute top-0 bottom-2.5 left-1/2 -ml-px w-[2px]" />
                  <PixelArrowDown size={14} className="absolute bottom-0 left-1/2 -translate-x-1/2" />
                </span>
                <article className="relative w-full max-w-[700px] min-w-0 rounded-2xl border border-[#171715] bg-[#fffdf8] p-3 sm:p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]">
                  <span className="animate-scrap-pop absolute -top-3 right-2 sm:right-3.5 border border-[#171715] bg-[#fffdf8] font-mono text-[9.5px] sm:text-[10px] px-2 sm:px-2.5 py-0.5 sm:py-1 shadow-[2px_3px_0_rgba(23,23,21,0.14)]">
                    partial fulfilment
                  </span>
                  <h4 className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.05em] text-[#615e57] mb-2 pr-24 break-words">
                    SO-1042 → DC-319 → INV-2627-0151
                  </h4>
                  <div className="w-full overflow-x-auto no-scrollbar">
                  <div className="grid grid-cols-[minmax(0,1.25fr)_auto_auto_auto] gap-x-2 sm:gap-x-3 gap-y-2 text-[11px] sm:text-[11.5px] border-t border-[#171715]/15 pt-2 items-center">
                    <span className="font-mono text-[9px] text-[#615e57]">ITEM</span>
                    <span className="font-mono text-[9px] text-[#615e57]">ORD</span>
                    <span className="font-mono text-[9px] text-[#615e57]">DC</span>
                    <span className="font-mono text-[9px] text-[#615e57]">PROG</span>
                    <b className="truncate">LED Panel 24W</b><span className="whitespace-nowrap">100</span><span className="whitespace-nowrap">60</span>
                    <span className="flex items-center gap-1 font-mono text-[10.5px] whitespace-nowrap">
                      <span className="w-7 sm:w-10 h-1.5 rounded bg-[#171715]/10 overflow-hidden"><i className="animate-bar-grow block h-full w-[60%] bg-[#00ad68]" /></span>
                      60%
                    </span>
                    <b className="truncate">Driver 24V</b><span className="whitespace-nowrap">50</span><span className="whitespace-nowrap">50</span>
                    <span className="flex items-center gap-1 font-mono text-[10.5px] whitespace-nowrap">
                      <span className="w-7 sm:w-10 h-1.5 rounded bg-[#171715]/10 overflow-hidden"><i className="animate-bar-grow block h-full w-full bg-[#00ad68]" /></span>
                      100%
                    </span>
                  </div>
                  </div>
                </article>
                <div className="flex flex-wrap justify-center gap-2 mt-1">
                  {["Stock moved once at Challan", "Invoice linked (no double move)", "Party balance updated", "PDF + WhatsApp draft"].map((dest) => (
                    <span
                      key={dest}
                      className="rounded-full bg-[#171715]/10 backdrop-blur-sm px-3 py-1.5 text-[11.5px] font-semibold"
                    >
                      {dest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {current.id === "gst-recon" && (
              <div className="grid grid-cols-1 lg:grid-cols-[1.04fr_36px_0.86fr_36px_0.96fr] items-center gap-3.5 lg:gap-0 min-w-0 w-full">
                <div className="grid gap-2.5 min-w-0">
                  {[
                    { t: "IMS Offline Utility V2.0 JSON", sub: "Imported supplier invoices", tag: "42 docs" },
                    { t: "Purchase Register v2.4 XLSX", sub: "Books register preset", tag: "41 bills" },
                    { t: "GSTR-1 V2.2 & 3B Tables", sub: "Section drill-down & blocking checks", tag: "V2.2 CSV" },
                  ].map((row, idx) => (
                    <div
                      key={row.t}
                      style={{ "--i": idx } as React.CSSProperties}
                      className="animate-card-arrive rounded-2xl border border-[#171715] bg-[#fffdf8] px-4 py-3 flex items-center justify-between gap-2 shadow-[0_10px_22px_rgba(23,23,21,0.1)]"
                    >
                      <div>
                        <b className="text-[13px] block">{row.t}</b>
                        <small className="font-mono text-[9.5px] text-[#615e57]">{row.sub}</small>
                      </div>
                      <span className="rounded-full bg-[#171715]/8 px-2.5 py-1 text-[10px] font-bold shrink-0">{row.tag}</span>
                    </div>
                  ))}
                </div>

                <span className="hidden lg:block relative h-4" aria-hidden="true">
                  <i className="animate-lane-h absolute top-1/2 -mt-px left-0 right-3 h-[2px]" />
                  <PixelArrow size={14} className="absolute top-1/2 -translate-y-1/2 right-0" />
                </span>

                <article
                  style={{ "--i": 1 } as React.CSSProperties}
                  className="animate-card-arrive relative rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]"
                >
                  <span className="animate-float-up font-pixel text-[14px] text-[#006c4d] bg-[#fffdf8] border border-[#171715] px-2 py-0.5 rounded-md absolute -top-3 right-3 pointer-events-none shadow-xs">
                    +39 matched
                  </span>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#615e57] pb-2 border-b border-dashed border-[#171715]/20">
                    RECON THRESHOLDS
                  </h4>
                  <div className="divide-y divide-dashed divide-[#171715]/20 text-[12px]">
                    <div className="py-2 flex justify-between"><span className="text-[#615e57]">Exact match</span><b>39 bills</b></div>
                    <div className="py-2 flex justify-between"><span className="text-[#615e57]">Tax mismatch</span><b className="text-[#f36b50]">2 bills (ITC at risk)</b></div>
                    <div className="py-2 flex justify-between"><span className="text-[#615e57]">Duplicate watch</span><b>1 flagged</b></div>
                  </div>
                </article>

                <span className="hidden lg:block relative h-4" aria-hidden="true">
                  <i className="animate-lane-h absolute top-1/2 -mt-px left-0 right-3 h-[2px]" />
                  <PixelArrow size={14} className="absolute top-1/2 -translate-y-1/2 right-0" />
                </span>

                <article
                  style={{ "--i": 2 } as React.CSSProperties}
                  className="animate-card-arrive relative rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]"
                >
                  <span className="animate-scrap-pop absolute -top-3 right-3 border border-[#171715] bg-[#fffdf8] font-mono text-[9.5px] px-2 py-0.5">
                    for CA review
                  </span>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#615e57] mb-2">
                    EXPORT PACK
                  </h4>
                  <div className="rounded-lg border border-[#171715]/20 bg-white p-3 text-[11.5px]">
                    <b className="block mb-1">7-Sheet Recon + IMS Decision JSON</b>
                    <p className="text-[#615e57] text-[10.5px] m-0">
                      Accept / reject / pending prepared for manual operator upload. Does not auto-file on portal.
                    </p>
                  </div>
                </article>
              </div>
            )}

            {current.id === "ra-billing" && (
              <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_40px_0.86fr_40px_0.92fr] items-center gap-3.5 lg:gap-0 min-w-0 w-full">
                <article className="min-w-0 animate-card-arrive rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#615e57] mb-2">
                    PROJECT &amp; WORK ORDER
                  </h4>
                  <div className="grid gap-2 text-[11.5px]">
                    <div className="rounded-md border border-[#171715]/20 bg-[#f3efe6] px-2.5 py-1.5 font-semibold">
                      Project: Metro Depot Civil Package
                    </div>
                    <div className="rounded-md border border-[#171715]/20 bg-[#f3efe6] px-2.5 py-1.5 font-semibold">
                      RA Bill No: RA-04 · WO-2026-19
                    </div>
                    <div className="rounded-md border border-[#171715]/20 bg-[#f3efe6] px-2.5 py-1.5 font-semibold">
                      Work Group: Foundation + Variations
                    </div>
                  </div>
                </article>

                <span className="hidden lg:block relative h-4" aria-hidden="true">
                  <i className="animate-lane-h absolute top-1/2 -mt-px left-0 right-3 h-[2px]" />
                  <PixelArrow size={14} className="absolute top-1/2 -translate-y-1/2 right-0" />
                </span>

                <article
                  style={{ "--i": 1 } as React.CSSProperties}
                  className="animate-card-arrive rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]"
                >
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#615e57] pb-2 border-b border-dashed border-[#171715]/20">
                    BOQ &amp; DEDUCTIONS
                  </h4>
                  <div className="divide-y divide-dashed divide-[#171715]/20 text-[12px]">
                    <div className="py-2 flex justify-between"><span>Gross current RA</span><b>₹8,50,000</b></div>
                    <div className="py-2 flex justify-between"><span>GST on gross (18%)</span><b>₹1,53,000</b></div>
                    <div className="py-2 flex justify-between"><span>Retention (5%)</span><b className="text-[#f36b50]">-₹42,500</b></div>
                  </div>
                </article>

                <span className="hidden lg:block relative h-4" aria-hidden="true">
                  <i className="animate-lane-h absolute top-1/2 -mt-px left-0 right-3 h-[2px]" />
                  <PixelArrow size={14} className="absolute top-1/2 -translate-y-1/2 right-0" />
                </span>

                <article
                  style={{ "--i": 2 } as React.CSSProperties}
                  className="animate-card-arrive rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]"
                >
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#615e57] mb-2">
                    CONSTRUCTION LAYOUT PDF
                  </h4>
                  <p className="text-[12.5px] font-bold">Previous / Current / Cumulative Columns</p>
                  <p className="text-[11px] text-[#615e57] mt-1">
                    Posts receivable &amp; retention ledger cleanly. Does not move godown stock.
                  </p>
                </article>
              </div>
            )}

            {current.id === "wally-spotlight" && (
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_40px_1fr] items-center gap-4 lg:gap-0 min-w-0 w-full">
                <article className="min-w-0 animate-card-arrive rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]">
                  <div className="flex items-center gap-2 mb-3">
                    <GinteeWordmark className="w-14" decorative />
                    <b className="text-[13px]">Wally · Committed Baseline (P13)</b>
                  </div>
                  <div className="grid gap-2.5 text-[12px]">
                    <p className="m-0 ml-auto rounded-2xl rounded-br-sm bg-[#cdebfa] px-3.5 py-2 font-medium max-w-[90%]">
                      Find overdue B2B invoices above ₹25,000 and draft a quote for Kaveri Hardware.
                    </p>
                    <div className="rounded-2xl rounded-bl-sm bg-[#f3efe6] border border-[#171715]/15 p-3">
                      <span className="font-mono text-[9.5px] font-bold uppercase text-[#006c4d] block mb-1">
                        READ LOOKUP · AGEING SOURCE
                      </span>
                      <p className="m-0 text-[12px]">
                        Found <b>3 overdue invoices</b> (₹1,14,200 total). Prepared <b>Draft Quote QT-209</b> via the business engine.
                      </p>
                    </div>
                  </div>
                </article>

                <span className="hidden lg:block relative h-4" aria-hidden="true">
                  <i className="animate-lane-h absolute top-1/2 -mt-px left-0 right-3 h-[2px]" />
                  <PixelArrow size={14} className="absolute top-1/2 -translate-y-1/2 right-0" />
                </span>

                <article
                  style={{ "--i": 1 } as React.CSSProperties}
                  className="min-w-0 animate-card-arrive rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_14px_28px_rgba(23,23,21,0.13)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="rounded-full border border-[#171715] bg-[#ffe79c] px-2.5 py-0.5 font-mono text-[9.5px] font-bold">
                      ASSISTANT-CREATED DRAFT
                    </span>
                    <span className="font-mono text-[10px] text-[#615e57]">Human confirmation required</span>
                  </div>
                  <p className="text-[12.5px] font-bold m-0">QT-209 · Kaveri Hardware (Draft)</p>
                  <p className="text-[11.5px] text-[#615e57] mt-1">
                    Tax &amp; totals computed by Rust business services. Open in editor to review &amp; issue.
                  </p>
                  <p className="font-mono text-[10px] text-[#615e57] border-t border-dashed border-[#171715]/20 pt-2 mt-3 mb-0">
                    Roadmap (AGENT-MEGA): Ask for approval · Approve for me · Full access (deletes &amp; backups stay user-only).
                  </p>
                </article>
              </div>
            )}
          </div>

          <p className="font-mono text-[10.5px] font-semibold tracking-[0.04em] text-[#171715] m-0">
            {current.periph}
          </p>
        </div>
      </div>
  );

  if (embedded) {
    return stageBox;
  }

  return (
    <section
      id="workflows"
      aria-labelledby="use-cases-title"
      className="cv-auto border-b border-[#171715] bg-[#f3efe6] px-3 md:px-[clamp(12px,3vw,48px)] pt-[clamp(42px,5.4vw,76px)] pb-[clamp(70px,8vw,112px)]"
    >
      <div className="text-center max-w-[1040px] mx-auto mb-10">
        <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-4 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
          WORKFLOW PREVIEWS
        </p>
        <h2
          id="use-cases-title"
          className="text-[clamp(34px,4vw,62px)] font-semibold tracking-[-0.055em] leading-[0.98] text-balance m-0"
        >
          See a transaction flow{" "}
          <em className="font-serif italic font-medium">end to end</em>.
        </h2>
      </div>
      {stageBox}
    </section>
  );
}
