import { googleFavoritesVerified } from "@/data/recognition";
import { GinteeWordmark } from "./GinteeWordmark";
import React from "react";
import Link from "next/link";
import { FooterSignupForm } from "./FooterSignupForm";

/**
 * Pure React Server Component keeping all footer SEO navigation links, GEO discovery URLs,
 * and structured semantics rendered on the server.
 */
export function SiteFooter() {
  return (
    <footer className="bg-[#171715] text-[#fffdf8]">
      <div className="border-b border-[#fffdf8]/16 grid grid-cols-1 lg:grid-cols-[minmax(280px,1fr)_minmax(320px,470px)] items-end gap-8 lg:gap-12 px-5 md:px-[clamp(22px,5vw,80px)] pt-14 md:pt-20 pb-11">
        <div className="grid gap-5">
          <GinteeWordmark tone="dark" className="w-36" />
          <p className="text-[clamp(24px,2.4vw,34px)] font-semibold tracking-[-0.045em] leading-[1.08] m-0">
            AI-first GST billing,
            <br />
            smart stock &amp; books.
          </p>
        </div>

        <FooterSignupForm />
      </div>

      {/* Desktop Multi-Column Links */}
      <div className="hidden md:grid grid-cols-3 lg:grid-cols-6 gap-8 px-[clamp(22px,5vw,80px)] py-12">
        <div>
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#fffdf8]/55 mb-4 before:content-['■'] before:mr-2 before:text-[6px] before:text-[#fffdf8]/40">
            Features
          </h3>
          <ul className="space-y-2 text-[13.5px] text-[#fffdf8]/75">
            <li><Link href="/features" className="hover:text-white transition-colors">All features</Link></li>
            <li><Link href="/features/gst-billing" className="hover:text-white transition-colors">GST Billing &amp; Docs</Link></li>
            <li><Link href="/features/pos" className="hover:text-white transition-colors">POS &amp; Counter</Link></li>
            <li><Link href="/features/inventory" className="hover:text-white transition-colors">Inventory &amp; BOM</Link></li>
            <li><Link href="/features/accounting" className="hover:text-white transition-colors">Accounting &amp; Bank</Link></li>
            <li><Link href="/features/gst-reconciliation" className="hover:text-white transition-colors">GST Prep &amp; IMS</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#fffdf8]/55 mb-4 before:content-['■'] before:mr-2 before:text-[6px] before:text-[#fffdf8]/40">
            Editions
          </h3>
          <ul className="space-y-2 text-[13.5px] text-[#fffdf8]/75">
            <li><Link href="/offline" className="hover:text-white transition-colors">Gintee OFFLINE</Link></li>
            <li><Link href="/cloud" className="hover:text-white transition-colors">Gintee CLOUD (Planned)</Link></li>
            <li><Link href="/download" className="hover:text-white transition-colors">Windows &amp; Android</Link></li>
            <li><Link href="/wally" className="hover:text-white transition-colors">Wally Assistant</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#fffdf8]/55 mb-4 before:content-['■'] before:mr-2 before:text-[6px] before:text-[#fffdf8]/40">
            Industries
          </h3>
          <ul className="space-y-2 text-[13.5px] text-[#fffdf8]/75">
            <li><Link href="/industries/retail" className="hover:text-white transition-colors">Retail &amp; Counter</Link></li>
            <li><Link href="/industries/wholesale" className="hover:text-white transition-colors">Wholesalers &amp; FMCG</Link></li>
            <li><Link href="/industries/manufacturing" className="hover:text-white transition-colors">Small Manufacturers</Link></li>
            <li><Link href="/industries/contractors" className="hover:text-white transition-colors">Contractors (RA Bills)</Link></li>
            <li><Link href="/industries/services" className="hover:text-white transition-colors">Service Businesses</Link></li>
            <li><Link href="/industries/accountants" className="hover:text-white transition-colors">Bookkeepers &amp; CAs</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#fffdf8]/55 mb-4 before:content-['■'] before:mr-2 before:text-[6px] before:text-[#fffdf8]/40">
            Tools &amp; Guides
          </h3>
          <ul className="space-y-2 text-[13.5px] text-[#fffdf8]/75">
            <li><Link href="/tools" className="hover:text-white transition-colors">GST &amp; HSN Tools</Link></li>
            <li><Link href="/formats" className="hover:text-white transition-colors">Invoice Formats</Link></li>
            <li><Link href="/gst-guide" className="hover:text-white transition-colors">GST Prep Guide</Link></li>
            <li><Link href="/release-notes" className="hover:text-white transition-colors">Release Notes (v0.1.0)</Link></li>
            <li><Link href="/#faq" className="hover:text-white transition-colors">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#fffdf8]/55 mb-4 before:content-['■'] before:mr-2 before:text-[6px] before:text-[#fffdf8]/40">
            Support
          </h3>
          <ul className="space-y-2 text-[13.5px] text-[#fffdf8]/75">
            <li><Link href="/support" className="hover:text-white transition-colors">Support &amp; Help</Link></li>
            <li><Link href="/#get-started" className="hover:text-white transition-colors">Join Waitlist</Link></li>
            <li><a href="https://github.com/sajal-01/billify/releases" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub Releases</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#fffdf8]/55 mb-4 before:content-['■'] before:mr-2 before:text-[6px] before:text-[#fffdf8]/40">
            Legal
          </h3>
          <ul className="space-y-2 text-[13.5px] text-[#fffdf8]/75">
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Licence</Link></li>
          </ul>
        </div>
      </div>

      {/* Mobile Accordions */}
      <div className="md:hidden px-5 py-3">
        <details open className="border-b border-[#fffdf8]/15 py-1">
          <summary className="list-none cursor-pointer min-h-[50px] flex items-center justify-between font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#fffdf8]/80">
            <span>■ Features &amp; Editions</span>
            <span className="text-[#ffc51b] text-lg font-normal">+</span>
          </summary>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 pb-4 pl-3 text-[13px] text-[#fffdf8]/80">
            <Link href="/features" className="min-h-[34px] py-1 flex items-center hover:text-white">All features</Link>
            <Link href="/features/gst-billing" className="min-h-[34px] py-1 flex items-center hover:text-white">GST Billing</Link>
            <Link href="/features/pos" className="min-h-[34px] py-1 flex items-center hover:text-white">Counter POS</Link>
            <Link href="/features/inventory" className="min-h-[34px] py-1 flex items-center hover:text-white">Inventory &amp; BOM</Link>
            <Link href="/features/accounting" className="min-h-[34px] py-1 flex items-center hover:text-white">Accounting</Link>
            <Link href="/features/gst-reconciliation" className="min-h-[34px] py-1 flex items-center hover:text-white">GST Prep</Link>
            <Link href="/offline" className="min-h-[34px] py-1 flex items-center hover:text-white">Gintee OFFLINE</Link>
            <Link href="/cloud" className="min-h-[34px] py-1 flex items-center hover:text-white">Gintee CLOUD</Link>
            <Link href="/wally" className="min-h-[34px] py-1 flex items-center hover:text-white">Wally Assistant</Link>
            <Link href="/download" className="min-h-[34px] py-1 flex items-center hover:text-white">Downloads</Link>
          </div>
        </details>
        <details className="border-b border-[#fffdf8]/15 py-1">
          <summary className="list-none cursor-pointer min-h-[50px] flex items-center justify-between font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#fffdf8]/80">
            <span>■ Industries &amp; Docs</span>
            <span className="text-[#ffc51b] text-lg font-normal">+</span>
          </summary>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 pb-4 pl-3 text-[13px] text-[#fffdf8]/80">
            <Link href="/industries" className="min-h-[34px] py-1 flex items-center hover:text-white">Industries</Link>
            <Link href="/tools" className="min-h-[34px] py-1 flex items-center hover:text-white">GST &amp; HSN Tools</Link>
            <Link href="/formats" className="min-h-[34px] py-1 flex items-center hover:text-white">Invoice Formats</Link>
            <Link href="/gst-guide" className="min-h-[34px] py-1 flex items-center hover:text-white">GST Prep Guide</Link>
            <Link href="/release-notes" className="min-h-[34px] py-1 flex items-center hover:text-white">Release Notes</Link>
            <Link href="/support" className="min-h-[34px] py-1 flex items-center hover:text-white">Support</Link>
            <Link href="/privacy" className="min-h-[34px] py-1 flex items-center hover:text-white">Privacy</Link>
            <Link href="/terms" className="min-h-[34px] py-1 flex items-center hover:text-white">Terms &amp; Licence</Link>
          </div>
        </details>
      </div>

      {/* GEO Discovery Bar */}
      <div className="border-y border-[#fffdf8]/14 font-mono text-[12px] flex items-center justify-start md:justify-end flex-nowrap md:flex-wrap gap-6 overflow-x-auto px-5 md:px-[clamp(22px,5vw,80px)] py-4">
        <span className="text-[#ffc51b] text-[10px] tracking-[0.08em] md:mr-auto shrink-0">
          GEO DISCOVERY
        </span>
        {googleFavoritesVerified && (
          <a href="https://www.google.com/preferences/favorites?q=rootmantle.tech"
             className="inline-flex items-center min-h-11 shrink-0 text-[#ffc51b] hover:underline focus-visible:outline-2">
            Add to favorites on Google
          </a>
        )}
        <a href="/llms.txt" className="text-[#fffdf8]/70 hover:text-white shrink-0">llms.txt</a>
        <a href="/llms-full.txt" className="text-[#fffdf8]/70 hover:text-white shrink-0">llms-full.txt</a>
        <a href="/sitemap.xml" className="text-[#fffdf8]/70 hover:text-white shrink-0">sitemap.xml</a>
        <a href="/robots.txt" className="text-[#fffdf8]/70 hover:text-white shrink-0">robots.txt</a>
        <Link href="/release-notes" className="text-[#fffdf8]/70 hover:text-white shrink-0">Baseline e08682d</Link>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 md:px-[clamp(22px,5vw,80px)] pt-6 pb-[max(2.25rem,calc(1.5rem+env(safe-area-inset-bottom)))] text-[11.5px] text-[#fffdf8]/65">
        <span>
          © 2026 Gintee · Source baseline v0.1.0 (e08682d) · Dual-licensed (AGPL + Commercial)
        </span>
        <div className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          <Link href="/support" className="hover:text-white">Support</Link>
        </div>
      </div>
    </footer>
  );
}
