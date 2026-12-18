"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PixelArrow } from "./PixelIcons";

export function LaunchUpdateForm() {
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("Retail / Counter");
  const [edition, setEdition] = useState<"OFFLINE" | "CLOUD">("OFFLINE");
  const [device, setDevice] = useState<"Windows" | "Android">("Windows");
  const [useCase, setUseCase] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid work or business email address.");
      return;
    }
    if (!consent) {
      setErrorMsg("Please confirm consent so we can send launch updates or demo follow-up.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-5 md:p-6 shadow-[6px_6px_0_#171715]">
      {submitted ? (
        <div role="status" aria-live="polite" className="py-6 grid gap-3">
          <span className="inline-block w-fit font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#eafff3] border border-[#00ad68] text-[#006c4d]">
            REQUEST RECORDED
          </span>
          <h3 className="text-[22px] font-bold tracking-[-0.03em] m-0">
            You’re on the Billify {edition} list.
          </h3>
          <p className="text-[14px] text-[#615e57] leading-[1.45] m-0">
            Recorded preference for <b>{businessType}</b> on <b>{device}</b> ({email}). Our release owner follows up directly once signed builds or demo slots open.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setEmail("");
              setUseCase("");
              setConsent(false);
            }}
            className="mt-2 w-fit px-4 py-2 border border-[#171715] bg-[#f3efe6] text-[13px] font-bold cursor-pointer hover:bg-[#ffc51b]"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate aria-label="Billify launch updates and demo request" className="grid gap-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[18px] font-bold tracking-[-0.02em] m-0">
              Get launch updates / Request demo
            </h3>
            <img src="/icons/32x32.png" alt="" width={24} height={24} aria-hidden="true" />
          </div>

          <div>
            <label htmlFor="lead-email" className="block text-[12px] font-bold mb-1">
              Email address <span aria-hidden="true" className="text-[#f36b50]">*</span>
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="accounts@yourbusiness.in"
              className="w-full min-h-[44px] px-3 rounded-lg border border-[#171715]/40 bg-white text-[14px] focus:border-[#171715] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="lead-business" className="block text-[12px] font-bold mb-1">
                Business type
              </label>
              <select
                id="lead-business"
                name="businessType"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full min-h-[44px] px-2.5 rounded-lg border border-[#171715]/40 bg-white text-[13.5px]"
              >
                <option>Retail / Counter</option>
                <option>Wholesale / Distribution</option>
                <option>Small Manufacturing</option>
                <option>Contractor (RA Billing)</option>
                <option>Services</option>
                <option>Bookkeeper / CA</option>
              </select>
            </div>

            <div>
              <label htmlFor="lead-device" className="block text-[12px] font-bold mb-1">
                Intended platform
              </label>
              <select
                id="lead-device"
                name="device"
                value={device}
                onChange={(e) => setDevice(e.target.value as "Windows" | "Android")}
                className="w-full min-h-[44px] px-2.5 rounded-lg border border-[#171715]/40 bg-white text-[13.5px]"
              >
                <option value="Windows">Windows Desktop</option>
                <option value="Android">Android (Planned updates)</option>
              </select>
            </div>
          </div>

          <fieldset className="m-0 p-0 border-0">
            <legend className="text-[12px] font-bold mb-1.5">Intended edition</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["OFFLINE", "CLOUD"] as const).map((ed) => (
                <label
                  key={ed}
                  className={`flex items-center gap-2 min-h-[42px] px-3 rounded-lg border cursor-pointer text-[13px] font-bold ${
                    edition === ed
                      ? "border-[#171715] bg-[#cdebfa]"
                      : "border-[#171715]/30 bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="edition"
                    value={ed}
                    checked={edition === ed}
                    onChange={() => setEdition(ed)}
                    className="accent-[#171715]"
                  />
                  Billify {ed}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="lead-usecase" className="block text-[12px] font-bold mb-1">
              Primary workflow (optional)
            </label>
            <input
              id="lead-usecase"
              name="useCase"
              type="text"
              maxLength={140}
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
              placeholder="e.g. Multi-godown billing, IMS recon, RA bills"
              className="w-full min-h-[42px] px-3 rounded-lg border border-[#171715]/40 bg-white text-[13.5px]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-[11.5px] text-[#615e57] cursor-pointer leading-[1.35]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#171715] shrink-0"
            />
            <span>
              Send me Billify launch updates or demo follow-up. No GSTINs or financial files are collected here. See{" "}
              <Link href="/privacy" className="underline text-[#171715]">Privacy</Link>.
            </span>
          </label>

          {errorMsg && (
            <p role="alert" className="text-[12px] font-bold text-[#c5221f] m-0">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="min-h-[48px] px-5 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[14px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#4285f4]"
          >
            {edition === "OFFLINE" ? "Get Windows / offline updates" : "Join the Cloud waitlist"}
            <PixelArrow size={12} />
          </button>
        </form>
      )}
    </div>
  );
}
