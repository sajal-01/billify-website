"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Search, ShieldCheck, Percent, CheckCircle2, AlertCircle } from "lucide-react";
import { HSN_SAC_CATALOG, INDIAN_STATE_CODES } from "@/data/tools";

type ToolTab = "gst" | "hsn" | "gstin" | "margin";

const GSTIN_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function validateGstinOffline(raw: string) {
  const gstin = raw.trim().toUpperCase();
  if (!gstin) {
    return { status: "idle" as const, message: "Enter a 15-character GSTIN to validate format, state, PAN, and Mod-36 checksum." };
  }
  const regex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  if (!regex.test(gstin)) {
    return {
      status: "invalid" as const,
      message: "Does not match the standard 15-character Indian GSTIN structure (2 digits state + 10 char PAN + entity + Z + checksum).",
    };
  }
  const stateCode = gstin.slice(0, 2);
  const stateName = INDIAN_STATE_CODES[stateCode] ?? "Other / Special Jurisdiction";
  const pan = gstin.slice(2, 12);

  // Mod-36 checksum verification
  let factor = 2;
  let sum = 0;
  for (let i = gstin.length - 2; i >= 0; i--) {
    const codePoint = GSTIN_CHARSET.indexOf(gstin[i]);
    const digit = factor * codePoint;
    const quotient = Math.floor(digit / 36);
    const remainder = digit % 36;
    sum += quotient + remainder;
    factor = factor === 2 ? 1 : 2;
  }
  const checkCodePoint = (36 - (sum % 36)) % 36;
  const expectedChar = GSTIN_CHARSET[checkCodePoint];
  const checksumValid = expectedChar === gstin[14];

  return {
    status: checksumValid ? ("valid" as const) : ("invalid" as const),
    stateCode,
    stateName,
    pan,
    expectedChar,
    message: checksumValid
      ? "Format and offline Mod-36 checksum are valid."
      : `Format matches, but check digit '${gstin[14]}' failed Mod-36 verification (expected '${expectedChar}').`,
  };
}

export function GstToolsClient() {
  const [activeTab, setActiveTab] = useState<ToolTab>("gst");

  // 1. GST Calculator state
  const [amountStr, setAmountStr] = useState("10000");
  const [gstRate, setGstRate] = useState(18);
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [supplyType, setSupplyType] = useState<"intra" | "inter">("intra");

  // 2. HSN / SAC Finder state
  const [hsnQuery, setHsnQuery] = useState("");
  const [hsnCategory, setHsnCategory] = useState("All");

  // 3. GSTIN Checksum state
  const [gstinInput, setGstinInput] = useState("29AABCK4421M1ZD");

  // 4. Margin Calculator state
  const [costStr, setCostStr] = useState("800");
  const [sellStr, setSellStr] = useState("1000");

  const gstCalc = useMemo(() => {
    const val = Math.max(0, Number.parseFloat(amountStr) || 0);
    const rate = gstRate / 100;
    const base = mode === "exclusive" ? val : val / (1 + rate);
    const tax = mode === "exclusive" ? val * rate : val - base;
    const total = base + tax;
    return {
      base,
      tax,
      cgst: supplyType === "intra" ? tax / 2 : 0,
      sgst: supplyType === "intra" ? tax / 2 : 0,
      igst: supplyType === "inter" ? tax : 0,
      total,
    };
  }, [amountStr, gstRate, mode, supplyType]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(HSN_SAC_CATALOG.map((item) => item.category)))],
    []
  );

  const filteredHsn = useMemo(() => {
    const q = hsnQuery.trim().toLowerCase();
    return HSN_SAC_CATALOG.filter((item) => {
      const catMatch = hsnCategory === "All" || item.category === hsnCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [hsnQuery, hsnCategory]);

  const gstinCheck = useMemo(() => validateGstinOffline(gstinInput), [gstinInput]);

  const marginCalc = useMemo(() => {
    const cost = Math.max(0, Number.parseFloat(costStr) || 0);
    const sell = Math.max(0, Number.parseFloat(sellStr) || 0);
    const profit = sell - cost;
    const marginPct = sell > 0 ? (profit / sell) * 100 : 0;
    const markupPct = cost > 0 ? (profit / cost) * 100 : 0;
    return { profit, marginPct, markupPct };
  }, [costStr, sellStr]);

  const formatInr = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

  return (
    <div className="border border-[#171715] bg-[#fffdf8] rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(23,23,21,0.08)]">
      {/* Tool Selector Tabs */}
      <div
        role="tablist"
        aria-label="Free GST and accounting web tools"
        className="border-b border-[#171715] flex md:grid md:grid-cols-4 overflow-x-auto"
      >
        {[
          { id: "gst" as const, label: "GST Calculator", icon: Calculator, bg: "bg-[#cdebfa]" },
          { id: "hsn" as const, label: "HSN / SAC Finder", icon: Search, bg: "bg-[#ffe79c]" },
          { id: "gstin" as const, label: "GSTIN Checksum", icon: ShieldCheck, bg: "bg-[#b7e8d0]" },
          { id: "margin" as const, label: "Margin Calculator", icon: Percent, bg: "bg-[#f8cde3]" },
        ].map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`relative shrink-0 w-[180px] md:w-auto flex items-center gap-2.5 min-h-[58px] px-4 text-[14px] font-bold border-r border-[#171715] last:border-r-0 cursor-pointer transition-colors ${
                selected
                  ? `${tab.bg} after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-[#171715]`
                  : "bg-[#f3efe6]/50 hover:bg-[#f3efe6]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tool Panels */}
      <div className="p-6 md:p-8">
        {activeTab === "gst" && (
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
            <div className="grid gap-4">
              <div>
                <label htmlFor="gst-amount" className="block text-[13px] font-bold mb-1.5">
                  Amount (₹)
                </label>
                <input
                  id="gst-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={amountStr}
                  onChange={(e) => setAmountStr(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#171715] bg-white font-mono text-[16px]"
                />
              </div>

              <div>
                <span className="block text-[13px] font-bold mb-1.5">GST Rate</span>
                <div className="flex flex-wrap gap-2">
                  {[0, 5, 12, 18, 28].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setGstRate(r)}
                      className={`min-h-[40px] px-4 rounded-lg border border-[#171715] font-mono text-[13px] font-bold cursor-pointer ${
                        gstRate === r ? "bg-[#ffc51b]" : "bg-[#f3efe6]"
                      }`}
                    >
                      {r}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <fieldset className="m-0 p-0 border-0">
                  <legend className="text-[13px] font-bold mb-1.5">Price mode</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {(["exclusive", "inclusive"] as const).map((m) => (
                      <label
                        key={m}
                        className={`flex items-center justify-center min-h-[42px] rounded-lg border border-[#171715] cursor-pointer text-[13px] font-bold capitalize ${
                          mode === m ? "bg-[#cdebfa]" : "bg-white"
                        }`}
                      >
                        <input
                          type="radio"
                          name="gst-mode"
                          checked={mode === m}
                          onChange={() => setMode(m)}
                          className="sr-only"
                        />
                        {m}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="m-0 p-0 border-0">
                  <legend className="text-[13px] font-bold mb-1.5">Supply type</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: "intra" as const, label: "Intra (CGST+SGST)" },
                      { id: "inter" as const, label: "Inter (IGST)" },
                    ].map((s) => (
                      <label
                        key={s.id}
                        className={`flex items-center justify-center text-center min-h-[42px] px-2 rounded-lg border border-[#171715] cursor-pointer text-[12px] font-bold ${
                          supplyType === s.id ? "bg-[#b7e8d0]" : "bg-white"
                        }`}
                      >
                        <input
                          type="radio"
                          name="supply-type"
                          checked={supplyType === s.id}
                          onChange={() => setSupplyType(s.id)}
                          className="sr-only"
                        />
                        {s.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>

            <div className="rounded-2xl border border-[#171715] bg-[#f3efe6] p-5 grid gap-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#615e57]">
                TAX BREAKDOWN (WEBSITE UTILITY)
              </span>
              <div className="divide-y divide-[#171715]/15 text-[14px]">
                <div className="py-2.5 flex justify-between">
                  <span className="text-[#615e57]">Taxable value</span>
                  <b className="font-mono">{formatInr(gstCalc.base)}</b>
                </div>
                {supplyType === "intra" ? (
                  <>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#615e57]">CGST ({gstRate / 2}%)</span>
                      <b className="font-mono">{formatInr(gstCalc.cgst)}</b>
                    </div>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#615e57]">SGST ({gstRate / 2}%)</span>
                      <b className="font-mono">{formatInr(gstCalc.sgst)}</b>
                    </div>
                  </>
                ) : (
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#615e57]">IGST ({gstRate}%)</span>
                    <b className="font-mono">{formatInr(gstCalc.igst)}</b>
                  </div>
                )}
                <div className="py-2.5 flex justify-between">
                  <span className="text-[#615e57]">Total GST</span>
                  <b className="font-mono text-[#006c4d]">{formatInr(gstCalc.tax)}</b>
                </div>
                <div className="pt-3 flex justify-between items-baseline">
                  <span className="font-bold text-[15px]">Invoice Total</span>
                  <b className="font-pixel text-[24px]">{formatInr(gstCalc.total)}</b>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "hsn" && (
          <div className="grid gap-5">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label htmlFor="hsn-search" className="sr-only">
                  Search HSN or SAC code or item description
                </label>
                <input
                  id="hsn-search"
                  type="search"
                  value={hsnQuery}
                  onChange={(e) => setHsnQuery(e.target.value)}
                  placeholder="Search e.g. 8517, cable, construction, garment, router..."
                  className="w-full min-h-[46px] px-4 rounded-lg border border-[#171715] bg-white text-[14.5px]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setHsnCategory(cat)}
                    className={`min-h-[42px] px-3 rounded-lg border border-[#171715] text-[12px] font-bold cursor-pointer ${
                      hsnCategory === cat ? "bg-[#ffe79c]" : "bg-[#f3efe6]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto border border-[#171715] rounded-xl">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[#171715] bg-[#f3efe6] font-mono text-[10px] uppercase text-[#615e57]">
                    <th className="py-2.5 px-3.5">Code</th>
                    <th className="py-2.5 px-3.5">Type</th>
                    <th className="py-2.5 px-3.5">Category</th>
                    <th className="py-2.5 px-3.5">Description</th>
                    <th className="py-2.5 px-3.5">Typical Slab</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171715]/15">
                  {filteredHsn.map((item) => (
                    <tr key={item.code} className="bg-white">
                      <td className="py-2.5 px-3.5 font-mono font-bold">{item.code}</td>
                      <td className="py-2.5 px-3.5 font-mono text-[11px]">{item.type}</td>
                      <td className="py-2.5 px-3.5 font-semibold">{item.category}</td>
                      <td className="py-2.5 px-3.5 text-[#615e57]">{item.description}</td>
                      <td className="py-2.5 px-3.5 font-mono font-bold text-[#006c4d]">{item.typicalRate}</td>
                    </tr>
                  ))}
                  {filteredHsn.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-[#615e57]">
                        No matching sample entries found. Try another keyword or category.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="font-mono text-[11px] text-[#615e57] m-0">
              Website quick-reference subset only. Always verify applicable 4/6/8-digit HSN/SAC rates and current CBIC notifications with your CA before filing.
            </p>
          </div>
        )}

        {activeTab === "gstin" && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-start">
            <div className="grid gap-3">
              <label htmlFor="gstin-input" className="text-[13px] font-bold">
                15-Character GSTIN (Offline format &amp; Mod-36 check)
              </label>
              <input
                id="gstin-input"
                type="text"
                maxLength={15}
                value={gstinInput}
                onChange={(e) => setGstinInput(e.target.value)}
                placeholder="e.g. 29AABCK4421M1ZD"
                className="w-full min-h-[48px] px-4 rounded-lg border border-[#171715] bg-white font-mono text-[16px] uppercase tracking-[0.06em]"
              />
              <p className="text-[12.5px] text-[#615e57] m-0 leading-[1.45]">
                Mirrors Billify OFFLINE’s offline GSTIN checksum and state/PAN extraction. Does not query the government portal or store any GSTIN you type.
              </p>
            </div>

            <div className="rounded-2xl border border-[#171715] bg-[#f3efe6] p-5 grid gap-3">
              <div className="flex items-center gap-2">
                {gstinCheck.status === "valid" ? (
                  <CheckCircle2 className="w-5 h-5 text-[#00ad68]" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-[#f36b50]" aria-hidden="true" />
                )}
                <b className="text-[15px]">
                  {gstinCheck.status === "valid"
                    ? "Valid GSTIN Format & Checksum"
                    : gstinCheck.status === "invalid"
                      ? "Check Failed"
                      : "Waiting for GSTIN"}
                </b>
              </div>
              <p className="text-[13px] text-[#171715]/85 m-0">{gstinCheck.message}</p>
              {"stateCode" in gstinCheck && (
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#171715]/15 text-[12.5px]">
                  <div>
                    <span className="font-mono text-[10px] text-[#615e57] block">STATE CODE</span>
                    <b>{gstinCheck.stateCode} · {gstinCheck.stateName}</b>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#615e57] block">EXTRACTED PAN</span>
                    <b className="font-mono">{gstinCheck.pan}</b>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "margin" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="margin-cost" className="block text-[13px] font-bold mb-1.5">
                  Landing / Cost Price (₹)
                </label>
                <input
                  id="margin-cost"
                  type="number"
                  min="0"
                  step="0.01"
                  value={costStr}
                  onChange={(e) => setCostStr(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#171715] bg-white font-mono text-[16px]"
                />
              </div>
              <div>
                <label htmlFor="margin-sell" className="block text-[13px] font-bold mb-1.5">
                  Selling Price (₹)
                </label>
                <input
                  id="margin-sell"
                  type="number"
                  min="0"
                  step="0.01"
                  value={sellStr}
                  onChange={(e) => setSellStr(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#171715] bg-white font-mono text-[16px]"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#171715] bg-[#f3efe6] p-5 grid grid-cols-3 gap-3 text-center">
              <div>
                <span className="font-mono text-[10px] text-[#615e57] block">PROFIT</span>
                <b className="font-pixel text-[20px]">{formatInr(marginCalc.profit)}</b>
              </div>
              <div>
                <span className="font-mono text-[10px] text-[#615e57] block">GROSS MARGIN</span>
                <b className="font-pixel text-[20px] text-[#006c4d]">{marginCalc.marginPct.toFixed(1)}%</b>
              </div>
              <div>
                <span className="font-mono text-[10px] text-[#615e57] block">MARKUP</span>
                <b className="font-pixel text-[20px]">{marginCalc.markupPct.toFixed(1)}%</b>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
