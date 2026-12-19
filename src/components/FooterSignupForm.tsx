"use client";

import React, { useState } from "react";
import { PixelMail } from "./PixelIcons";

export function FooterSignupForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <form onSubmit={handleQuickSubmit} className="grid gap-2.5" aria-label="Release updates signup">
      <label htmlFor="footer-updates-email" className="inline-flex items-center gap-2.5 text-[13.5px] font-bold">
        <i
          aria-hidden="true"
          className="w-[26px] h-[26px] rounded-[8px] border border-[#fffdf8]/30 bg-[#fffdf8]/6 text-[#ffc51b] grid place-items-center -rotate-4"
        >
          <PixelMail size={14} />
        </i>
        Get Windows &amp; Android release updates.
      </label>
      <div className="grid grid-cols-[1fr_auto] gap-2 p-1.5 rounded-full border border-[#fffdf8]/32 focus-within:border-[#fffdf8]/70 transition-colors">
        <input
          id="footer-updates-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="owner@yourbusiness.in"
          autoComplete="email"
          className="min-w-0 h-[42px] px-4 rounded-full bg-transparent text-white placeholder:text-[#fffdf8]/45 text-[16px] outline-none"
        />
        <button
          type="submit"
          className="min-h-[42px] px-5 rounded-full bg-[#ffc51b] text-[#171715] text-[13.5px] font-bold cursor-pointer hover:-translate-y-0.5 transition-transform"
        >
          Notify me
        </button>
      </div>
      <span role="status" aria-live="polite" className="text-[12px] text-[#fffdf8]/65 leading-snug">
        {submitted
          ? "Recorded in preview session. Use the Launch Updates form above to register your business type and edition preference."
          : "Release notes for Billify OFFLINE (Windows/Android) and Billify CLOUD waitlist. No GSTINs collected."}
      </span>
    </form>
  );
}
