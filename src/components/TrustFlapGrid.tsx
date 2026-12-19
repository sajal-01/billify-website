"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, FileText } from "lucide-react";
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
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback for light-dismiss when closedBy is not supported
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }
  }, []);

  const openInvoicePreview = () => {
    dialogRef.current?.showModal();
  };

  return (
    <section
      id="trust"
      aria-labelledby="resources-title"
      className="cv-auto border-b border-[#171715] bg-[#f3efe6] px-5 md:px-[clamp(22px,5vw,80px)] py-[clamp(58px,6.5vw,92px)]"
    >
      <div className="text-center max-w-[780px] mx-auto mb-8">
        <p className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase mb-3 before:content-['■'] before:mr-2 before:text-[7px] before:align-[2px]">
          TRUST, RECOVERY &amp; PROOF
        </p>
        <h2
          id="resources-title"
          className="text-[clamp(34px,3.55vw,56px)] font-semibold tracking-[-0.045em] leading-none text-balance m-0"
        >
          Engineered for accurate books,{" "}
          <em className="font-serif italic font-medium">not guesswork</em>.
        </h2>
        <p className="mt-3 text-[16px] text-[#171715]/68 leading-[1.35]">
          Local role gates, `.billify` encrypted backups, baseline test evidence, and honest GST boundaries—with zero fabricated badges or customer counts.
        </p>
      </div>

      {/* 6-Card Split-Flap Inspired Grid */}
      <div className="max-w-[1260px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2 rounded-[18px] shadow-[0_18px_48px_rgba(23,23,21,0.07)]">
        {TRUST_CARDS.map((card, idx) => {
          const isBig = idx === 0 || idx === 5;
          const gridPlacement =
            idx === 0
              ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[250px] lg:min-h-[360px]"
              : idx === 5
                ? "sm:col-span-2 lg:col-start-5 lg:col-span-2 lg:row-start-1 lg:row-span-2 min-h-[250px] lg:min-h-[360px]"
                : "lg:col-span-1 min-h-[176px]";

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
                  isBig ? "p-5 md:p-6 pb-9" : "p-3.5 pb-7"
                }`}
              >
                <div
                  className={`relative overflow-hidden ${ART_BG[card.kind]} ${
                    isBig ? "-mx-5 md:-mx-6 -mt-5 md:-mt-6 h-[126px] mb-4" : "-mx-3.5 -mt-3.5 h-[54px] mb-2.5"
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
                  <span className="absolute bottom-2 left-3 font-mono text-[9px] font-bold tracking-[0.07em] uppercase rounded-full bg-[#fffdf8]/90 px-2 py-0.5">
                    {card.tag}
                  </span>
                </div>

                <div>
                  {card.stat && (
                    <b
                      className={`font-pixel font-normal block leading-none mb-2 transition-transform duration-300 ${
                        isFlipped ? "scale-[1.03]" : ""
                      } ${isBig ? "text-[34px] md:text-[42px]" : "text-[20px]"}`}
                    >
                      {card.stat}
                    </b>
                  )}
                  <h3 className={`font-bold tracking-[-0.02em] leading-[1.15] m-0 ${isBig ? "text-[20px]" : "text-[14px]"}`}>
                    {card.title}
                  </h3>
                  <p className={`text-[#615e57] mt-1.5 m-0 leading-[1.42] ${isBig ? "text-[13.5px] line-clamp-4" : "text-[11.5px] line-clamp-2"}`}>
                    {card.description}
                  </p>
                </div>

                <span className="absolute bottom-2.5 right-3 opacity-75">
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

      {/* Sample Branded GST Invoice & Conversion Utilities */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={openInvoicePreview}
          className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[#171715] bg-[#fffdf8] text-[13.5px] font-bold cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ffc51b]"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          Preview sample branded GST invoice (Sample data)
        </button>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[#171715] bg-[#cdebfa] text-[13.5px] font-bold transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#171715]"
        >
          Free GST &amp; HSN Tools <PixelArrow size={11} />
        </Link>
        <Link
          href="/formats"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[#171715] bg-[#ffe79c] text-[13.5px] font-bold transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#171715]"
        >
          Invoice Formats
        </Link>
        <Link
          href="/gst-guide"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[#171715] bg-[#fffdf8] text-[13.5px] font-bold transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#00ad68]"
        >
          GST Prep Guide
        </Link>
      </div>

      {/* Native Modal Dialog for Sample Branded Invoice */}
      <dialog
        ref={dialogRef}
        aria-labelledby="sample-invoice-title"
        className="m-auto w-[min(760px,calc(100vw-24px))] max-h-[calc(100dvh-32px)] rounded-2xl border border-[#171715] bg-[#fffdf8] p-0 text-[#171715] shadow-[0_32px_100px_rgba(23,23,21,0.3)] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#171715] bg-[#f3efe6] px-5 py-4">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#615e57]">
              SAMPLE PRINT LAYOUT · MODERN BANNER · SAMPLE DATA
            </span>
            <h2 id="sample-invoice-title" className="text-[19px] font-bold tracking-[-0.02em] m-0">
              Tax Invoice Preview (A4 PDF)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close sample invoice preview"
            className="w-9 h-9 rounded-full border border-[#171715] bg-[#fffdf8] grid place-items-center cursor-pointer hover:bg-[#ffc51b]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 md:p-7 overflow-y-auto max-h-[calc(100dvh-140px)] grid gap-4 text-[12.5px]">
          <div className="rounded-xl border border-[#171715] p-4 bg-white grid gap-4">
            <div className="flex flex-wrap justify-between gap-4 border-b border-[#171715]/20 pb-3">
              <div>
                <b className="text-[15px] block">Narmada Electricals &amp; Hardware (Sample)</b>
                <span className="text-[#615e57] block">GSTIN: 27AABCN9912K1Z8 · Maharashtra (27)</span>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] uppercase bg-[#cdebfa] border border-[#171715] px-2 py-0.5 rounded">
                  TAX INVOICE · ORIGINAL FOR RECIPIENT
                </span>
                <b className="block mt-1 font-mono">INV-2627-0148 · 18 Dec 2026</b>
              </div>
            </div>

            <table className="w-full text-left border-collapse text-[12px]">
              <thead>
                <tr className="border-b border-[#171715] font-mono text-[10px] text-[#615e57]">
                  <th className="py-2">Item &amp; HSN</th>
                  <th className="py-2">Qty</th>
                  <th className="py-2">Rate</th>
                  <th className="py-2">GST</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171715]/10">
                <tr>
                  <td className="py-2">MCB Distribution Box 8-Way · HSN 8537</td>
                  <td className="py-2">4 pcs</td>
                  <td className="py-2">₹2,000.00</td>
                  <td className="py-2">18%</td>
                  <td className="py-2 text-right font-mono font-bold">₹9,440.00</td>
                </tr>
                <tr>
                  <td className="py-2">Copper Armoured Cable 90m · HSN 8544</td>
                  <td className="py-2">1 roll</td>
                  <td className="py-2">₹4,000.00</td>
                  <td className="py-2">18%</td>
                  <td className="py-2 text-right font-mono font-bold">₹4,720.00</td>
                </tr>
              </tbody>
            </table>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#171715]/20 pt-3">
              <div className="text-[11px] text-[#615e57]">
                Bank / UPI QR · Authorised Signatory · Imported Signed GST QR supported where available
              </div>
              <div className="text-right">
                <span className="text-[#615e57] mr-3">Taxable ₹12,000 + CGST/SGST ₹2,160</span>
                <b className="font-pixel text-[18px]">Total ₹14,160.00</b>
              </div>
            </div>
          </div>
          <p className="font-mono text-[10.5px] text-[#615e57] m-0">
            Note: Templates change presentation only—financial history remains immutable. Corrections use linked credit/debit notes or cancellation.
          </p>
        </div>
      </dialog>
    </section>
  );
}
