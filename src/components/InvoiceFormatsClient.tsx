"use client";

import React, { useState } from "react";
import { Printer, CheckCircle2 } from "lucide-react";
import { SAMPLE_FORMATS } from "@/data/tools";

export function InvoiceFormatsClient() {
  const [selectedId, setSelectedId] = useState(SAMPLE_FORMATS[0].id);
  const current = SAMPLE_FORMATS.find((f) => f.id === selectedId) ?? SAMPLE_FORMATS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 items-start">
      {/* Selector List */}
      <div className="grid gap-3">
        {SAMPLE_FORMATS.map((fmt) => {
          const active = fmt.id === current.id;
          return (
            <button
              key={fmt.id}
              type="button"
              onClick={() => setSelectedId(fmt.id)}
              aria-pressed={active}
              className={`text-left rounded-2xl border border-[#171715] p-4 cursor-pointer transition-all ${
                active
                  ? "bg-[#ffe79c] shadow-[4px_4px_0_#171715] -translate-x-0.5 -translate-y-0.5"
                  : "bg-[#fffdf8] hover:bg-[#fffdf8]/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <b className="text-[16px] font-bold">{fmt.name}</b>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#171715] bg-[#fffdf8] whitespace-nowrap shrink-0">
                  {fmt.size}
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-[#615e57] block mt-1">{fmt.category}</span>
              <p className="text-[13px] text-[#171715]/85 mt-2 mb-0 leading-[1.42]">{fmt.summary}</p>
            </button>
          );
        })}
      </div>

      {/* Live Sample Print Preview */}
      <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] overflow-hidden shadow-[0_16px_36px_rgba(23,23,21,0.1)]">
        <div className="border-b border-[#171715] bg-[#f3efe6] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase text-[#615e57] block">
              SAMPLE PRINT LAYOUT · {current.size}
            </span>
            <b className="text-[16px]">{current.name}</b>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[12.5px] font-bold cursor-pointer hover:shadow-[3px_3px_0_#4285f4]"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" /> Print sample
          </button>
        </div>

        <div className="p-5 md:p-7 bg-[#f3efe6]/45">
          {current.id === "thermal-80mm" ? (
            <div className="mx-auto max-w-[300px] border border-dashed border-[#171715] bg-white p-4 font-mono text-[11px] leading-[1.45] shadow-sm">
              <div className="text-center border-b border-dashed border-[#171715]/40 pb-2 mb-2">
                <b className="text-[13px] block">SHAKTI TRADERS (SAMPLE)</b>
                <span>GSTIN: 27AABCS1429B1Z5</span>
                <span className="block">POS BILL: POS-0881 · 18 Dec 2026</span>
              </div>
              <div className="space-y-1 border-b border-dashed border-[#171715]/40 pb-2 mb-2">
                <div className="flex justify-between"><span>1x Router AX1800 (18%)</span><span>₹1,888.00</span></div>
                <div className="flex justify-between"><span>1x Cat6 Patch 5m (18%)</span><span>₹592.00</span></div>
              </div>
              <div className="space-y-0.5 border-b border-dashed border-[#171715]/40 pb-2 mb-2">
                <div className="flex justify-between"><span>Taxable</span><span>₹2,101.69</span></div>
                <div className="flex justify-between"><span>CGST 9% + SGST 9%</span><span>₹378.31</span></div>
                <div className="flex justify-between font-bold text-[12.5px]"><span>TOTAL</span><span>₹2,480.00</span></div>
              </div>
              <div className="text-[10px] text-[#615e57]">
                <div>Cash: ₹1,500.00 · UPI (Manual): ₹980.00</div>
                <div className="text-center mt-2">Thank you! Linked return by bill no.</div>
              </div>
            </div>
          ) : current.id === "construction-ra" ? (
            <div className="border border-[#171715] bg-white p-5 text-[12px] grid gap-3">
              <div className="flex justify-between items-start border-b border-[#171715] pb-3">
                <div>
                  <b className="text-[15px] block">METRO CIVIL INFRA (SAMPLE)</b>
                  <span className="text-[#615e57]">Project: Depot Package · WO-2026-19</span>
                </div>
                <span className="font-mono text-[10px] font-bold bg-[#b7e8d0] border border-[#171715] px-2 py-0.5 rounded">
                  RA BILL #RA-04
                </span>
              </div>
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="border-b border-[#171715] font-mono text-[9.5px] text-[#615e57]">
                    <th className="py-1.5">BOQ Work Item</th>
                    <th className="py-1.5">Prev Qty</th>
                    <th className="py-1.5">Curr Qty</th>
                    <th className="py-1.5">Cum Qty</th>
                    <th className="py-1.5 text-right">Curr Amt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171715]/10">
                  <tr>
                    <td className="py-1.5">RCC Footing Grade M30 · SAC 9954</td>
                    <td>120 m³</td>
                    <td>50 m³</td>
                    <td>170 m³</td>
                    <td className="text-right font-mono font-bold">₹4,50,000</td>
                  </tr>
                  <tr>
                    <td className="py-1.5">Reinforcement Steel Fixing (Variation)</td>
                    <td>10 MT</td>
                    <td>5 MT</td>
                    <td>15 MT</td>
                    <td className="text-right font-mono font-bold">₹4,00,000</td>
                  </tr>
                </tbody>
              </table>
              <div className="border-t border-[#171715]/20 pt-2 text-[11.5px] grid gap-1 text-right">
                <div>Gross Current RA: <b>₹8,50,000</b> · GST on Gross (18%): <b>₹1,53,000</b></div>
                <div className="text-[#f36b50]">Less 5% Retention: -₹42,500 · Advance Recovery: -₹50,000</div>
                <div className="font-pixel text-[17px] text-[#171715]">Net Payable ₹9,10,500</div>
              </div>
            </div>
          ) : (
            <div className="border border-[#171715] bg-white p-5 text-[12px] grid gap-3">
              <div
                className={`p-3 rounded-lg border border-[#171715] flex flex-wrap justify-between gap-2 ${
                  current.id === "modern-banner"
                    ? "bg-[#ffc51b]"
                    : current.id === "proforma-quote"
                      ? "bg-[#f8cde3]/65"
                      : "bg-[#f3efe6]"
                }`}
              >
                <div>
                  <b className="text-[15px] block">NARMADA ELECTRICALS (SAMPLE)</b>
                  <span className="text-[11px] text-[#171715]/80">GSTIN: 27AABCN9912K1Z8 · State: Maharashtra (27)</span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[10px] font-bold uppercase block">
                    {current.id === "proforma-quote" ? "PRO FORMA / PAYMENT REQUEST (NON-TAX)" : "TAX INVOICE · ORIGINAL FOR RECIPIENT"}
                  </span>
                  <b className="font-mono">
                    {current.id === "proforma-quote" ? "PF-2627-0032" : "INV-2627-0148"} · 18 Dec 2026
                  </b>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] border-b border-[#171715]/15 pb-2">
                <div>
                  <span className="font-mono text-[9.5px] text-[#615e57] block">BILL TO</span>
                  <b>Kaveri Electricals · GSTIN 29AABCK4421M1Z2</b>
                </div>
                <div className="sm:text-right">
                  <span className="font-mono text-[9.5px] text-[#615e57] block">PLACE OF SUPPLY</span>
                  <b>Karnataka (29) · IGST 18%</b>
                </div>
              </div>

              <table className="w-full text-left border-collapse text-[11.5px]">
                <thead>
                  <tr className="border-b border-[#171715] font-mono text-[9.5px] text-[#615e57]">
                    <th className="py-1.5">Item · HSN</th>
                    <th className="py-1.5">Qty</th>
                    <th className="py-1.5">Rate</th>
                    <th className="py-1.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171715]/10">
                  <tr>
                    <td className="py-1.5">MCB Distribution Box · HSN 8537</td>
                    <td>4 pcs</td>
                    <td>₹2,000.00</td>
                    <td className="text-right font-mono font-bold">₹9,440.00</td>
                  </tr>
                  <tr>
                    <td className="py-1.5">Copper Armoured Cable · HSN 8544</td>
                    <td>1 roll</td>
                    <td>₹4,000.00</td>
                    <td className="text-right font-mono font-bold">₹4,720.00</td>
                  </tr>
                </tbody>
              </table>

              <div className="flex flex-wrap justify-between items-center gap-2 border-t border-[#171715]/20 pt-2.5 text-[11px]">
                <span className="text-[#615e57]">UPI QR · Logo · Authorised Signature · Imported GST QR supported</span>
                <b className="font-pixel text-[17px]">Total ₹14,160.00</b>
              </div>
            </div>
          )}

          <ul className="mt-4 space-y-1.5 m-0 p-0 list-none">
            {current.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-[12.5px] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00ad68] shrink-0" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
