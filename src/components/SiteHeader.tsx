"use client";

import { GinteeWordmark } from "./GinteeWordmark";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { PixelArrow } from "./PixelIcons";

const activeUnderline = "underline decoration-2 underline-offset-[7px]";

export function SiteHeader() {
  const pathname = usePathname();
  const isWithin = (path: string) => pathname === path || pathname.startsWith(`${path}/`);
  const currentPage = (path: string) => pathname === path ? "page" as const : undefined;
  const featuresActive = ["/features", "/offline", "/cloud"].some(isWithin);
  const toolsActive = ["/tools", "/formats", "/gst-guide"].some(isWithin);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const closeMobileMenu = () => setMenuOpen(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-[70] border-b border-[#171715] bg-[#f3efe6]/95 backdrop-blur-md grid grid-cols-[1fr_auto] lg:grid-cols-[auto_1fr_auto] items-center gap-4 min-h-[68px] lg:min-h-[82px] px-4 md:px-[clamp(22px,3vw,52px)] text-[#171715]">
      <Link
        href="/"
        aria-label="Gintee home"
        className="inline-flex items-center w-fit shrink-0"
      >
        <GinteeWordmark className="w-24 lg:w-28" decorative />
      </Link>

      <nav className="hidden lg:flex items-center justify-center gap-[clamp(14px,1.8vw,28px)] text-[14px] font-semibold">
        {/* Features dropdown */}
        <div className="relative group">
          <Link
            href="/features"
            aria-current={currentPage("/features")}
            aria-haspopup="true"
            className="inline-flex items-center py-3 hover:opacity-60 transition-opacity after:content-['▾'] after:ml-1.5 after:text-[9px] after:opacity-55"
          >
            <span className={featuresActive ? activeUnderline : undefined}>Features</span>
          </Link>
          <div className="invisible opacity-0 translate-y-1.5 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute top-full left-1/2 -translate-x-1/2 z-40 w-[390px] rounded-2xl border border-[#171715] bg-[#fffdf8] p-4 shadow-[0_1px_2px_rgba(23,23,21,0.1),0_22px_44px_rgba(23,23,21,0.16)] grid gap-2">
            <div className="grid gap-0.5">
              <Link
                href="/features/gst-billing"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-[#f3efe6] transition-colors group/item"
              >
                <i className="w-2.5 h-2.5 rounded-[3px] border border-[#171715] bg-[#00ad68] shrink-0" aria-hidden="true" />
                <span className="grid min-w-0">
                  <b className="text-[14.5px] font-bold">Billing &amp; Documents</b>
                  <small className="text-[12px] text-[#615e57] font-normal">Invoices, quotes, challans &amp; RA bills</small>
                </span>
                <PixelArrow size={11} className="ml-auto opacity-0 -translate-x-1 group-hover/item:opacity-80 group-hover/item:translate-x-0 transition-all" />
              </Link>
              <Link
                href="/features/pos"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-[#f3efe6] transition-colors group/item"
              >
                <i className="w-2.5 h-2.5 rounded-[3px] border border-[#171715] bg-[#9ddcf6] shrink-0" aria-hidden="true" />
                <span className="grid min-w-0">
                  <b className="text-[14.5px] font-bold">POS &amp; Counter Sales</b>
                  <small className="text-[12px] text-[#615e57] font-normal">Barcode wedge, split tenders, 80 mm receipts</small>
                </span>
                <PixelArrow size={11} className="ml-auto opacity-0 -translate-x-1 group-hover/item:opacity-80 group-hover/item:translate-x-0 transition-all" />
              </Link>
              <Link
                href="/features/inventory"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-[#f3efe6] transition-colors group/item"
              >
                <i className="w-2.5 h-2.5 rounded-[3px] border border-[#171715] bg-[#ffc51b] shrink-0" aria-hidden="true" />
                <span className="grid min-w-0">
                  <b className="text-[14.5px] font-bold">Inventory &amp; Production</b>
                  <small className="text-[12px] text-[#615e57] font-normal">Godowns, batches, serial/IMEI, single-level BOM</small>
                </span>
                <PixelArrow size={11} className="ml-auto opacity-0 -translate-x-1 group-hover/item:opacity-80 group-hover/item:translate-x-0 transition-all" />
              </Link>
              <Link
                href="/features/accounting"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-[#f3efe6] transition-colors group/item"
              >
                <i className="w-2.5 h-2.5 rounded-[3px] border border-[#171715] bg-[#ef82bb] shrink-0" aria-hidden="true" />
                <span className="grid min-w-0">
                  <b className="text-[14.5px] font-bold">Payments &amp; Accounting</b>
                  <small className="text-[12px] text-[#615e57] font-normal">Double-entry books, CSV/XLSX bank matching</small>
                </span>
                <PixelArrow size={11} className="ml-auto opacity-0 -translate-x-1 group-hover/item:opacity-80 group-hover/item:translate-x-0 transition-all" />
              </Link>
              <Link
                href="/features/gst-reconciliation"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-[#f3efe6] transition-colors group/item"
              >
                <i className="w-2.5 h-2.5 rounded-[3px] border border-[#171715] bg-[#f36b50] shrink-0" aria-hidden="true" />
                <span className="grid min-w-0">
                  <b className="text-[14.5px] font-bold">GST Preparation &amp; Recon</b>
                  <small className="text-[12px] text-[#615e57] font-normal">GSTR-1 V2.2 CSVs, 3B tables, IMS V2.0</small>
                </span>
                <PixelArrow size={11} className="ml-auto opacity-0 -translate-x-1 group-hover/item:opacity-80 group-hover/item:translate-x-0 transition-all" />
              </Link>
              <Link
                href="/wally"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-[#f3efe6] transition-colors group/item"
              >
                <i className="w-2.5 h-2.5 rounded-[3px] border border-[#171715] bg-[#9ddcf6] shrink-0" aria-hidden="true" />
                <span className="grid min-w-0">
                  <b className="text-[14.5px] font-bold">Wally Assistant</b>
                  <small className="text-[12px] text-[#615e57] font-normal">Read lookups &amp; human-confirmed drafts</small>
                </span>
                <PixelArrow size={11} className="ml-auto opacity-0 -translate-x-1 group-hover/item:opacity-80 group-hover/item:translate-x-0 transition-all" />
              </Link>
            </div>
            <div className="border-t border-[#171715]/20 pt-3 mt-1 flex flex-wrap items-center gap-1.5 px-2">
              <span className="w-full font-mono text-[9.5px] font-bold tracking-[0.09em] text-[#615e57] mb-1">
                EDITIONS &amp; PLATFORMS
              </span>
              <Link
                href="/offline"
                className="rounded-none border border-[#171715] bg-[#cdebfa] px-3 py-1.5 text-[12px] font-bold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#171715] transition-all"
              >
                OFFLINE
              </Link>
              <Link
                href="/cloud"
                className="rounded-none border border-[#171715] bg-[#ffe79c] px-3 py-1.5 text-[12px] font-bold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#171715] transition-all"
              >
                CLOUD (Roadmap)
              </Link>
              <Link
                href="/download"
                className="rounded-none border border-[#171715] bg-[#b7e8d0] px-3 py-1.5 text-[12px] font-bold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#171715] transition-all"
              >
                Windows &amp; Android
              </Link>
            </div>
          </div>
        </div>

        {/* Industries */}
        <Link href="/industries" aria-current={currentPage("/industries")} className="py-3 whitespace-nowrap hover:opacity-60 transition-opacity">
          <span className={isWithin("/industries") ? activeUnderline : undefined}>Industries</span>
        </Link>

        {/* Tools & Resources dropdown */}
        <div className="relative group">
          <Link
            href="/tools"
            aria-current={currentPage("/tools")}
            aria-haspopup="true"
            className="inline-flex items-center py-3 whitespace-nowrap hover:opacity-60 transition-opacity after:content-['▾'] after:ml-1.5 after:text-[9px] after:opacity-55"
          >
            <span className={toolsActive ? activeUnderline : undefined}>Tools</span>
          </Link>
          <div className="invisible opacity-0 translate-y-1.5 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute top-full left-1/2 -translate-x-1/2 z-40 w-[330px] rounded-2xl border border-[#171715] bg-[#fffdf8] p-3 shadow-[0_1px_2px_rgba(23,23,21,0.1),0_22px_44px_rgba(23,23,21,0.16)] grid gap-1">
            <Link href="/tools" className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-[#f3efe6] transition-colors">
              <span className="grid">
                <b className="text-[14px] font-bold">GST, HSN &amp; Margin Tools</b>
                <small className="text-[11.5px] text-[#615e57]">Free calculator, HSN finder &amp; GSTIN check</small>
              </span>
              <PixelArrow size={10} />
            </Link>
            <Link href="/formats" className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-[#f3efe6] transition-colors">
              <span className="grid">
                <b className="text-[14px] font-bold">Invoice Print Formats</b>
                <small className="text-[11.5px] text-[#615e57]">Classic A4, Modern Banner, 80 mm POS &amp; RA</small>
              </span>
              <PixelArrow size={10} />
            </Link>
            <Link href="/gst-guide" className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-[#f3efe6] transition-colors">
              <span className="grid">
                <b className="text-[14px] font-bold">GST Prep &amp; IMS Guide</b>
                <small className="text-[11.5px] text-[#615e57]">GSTR-1 V2.2, 3B tables &amp; IMS V2.0 steps</small>
              </span>
              <PixelArrow size={10} />
            </Link>
          </div>
        </div>

        {/* Release notes */}
        <Link href="/release-notes" aria-current={currentPage("/release-notes")} className="py-3 whitespace-nowrap hover:opacity-60 transition-opacity">
          <span className={isWithin("/release-notes") ? activeUnderline : undefined}>Release notes</span>
        </Link>

        {/* Join US (scrolls to launch updates form) */}
        <Link href="/#get-started" className="py-3 whitespace-nowrap hover:opacity-60 transition-opacity">
          Join US
        </Link>
      </nav>

      {/* Desktop Actions */}
      <div className="hidden lg:flex items-center gap-3 text-[14px] font-semibold shrink-0">
        <Link
          href="/wally"
          aria-current={currentPage("/wally")}
          className="inline-flex items-center gap-2 h-[42px] px-3.5 rounded-none border border-[#171715] bg-[#ffe79c] whitespace-nowrap shrink-0 shadow-[2px_2px_0_#171715] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#ffc51b] transition-all"
        >
          <img
            src="/assets/wally/wally-icon.jpg"
            alt="Wally AI mascot"
            width={22}
            height={22}
            className="w-[22px] h-[22px] rounded-full object-cover shrink-0"
          />
          <span className={`font-bold text-[#171715] ${isWithin("/wally") ? activeUnderline : ""}`}>Wally AI</span>
        </Link>
        <Link
          href="/download"
          aria-current={currentPage("/download")}
          className="inline-flex items-center gap-2 h-[42px] px-4 rounded-none border border-[#171715] bg-[#171715] text-[#fffdf8] font-bold whitespace-nowrap transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#00ad68]"
        >
          <span className={isWithin("/download") ? activeUnderline : undefined}>Download</span>
          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-none bg-[#fffdf8] text-[#171715] font-bold">
            Stable
          </span>
        </Link>
      </div>

      {/* Mobile & Tablet Header Actions + Full-Screen Overlay Drawer */}
      <div className="flex lg:hidden items-center gap-2">
        <Link
          href="/wally"
          className="inline-flex items-center gap-1.5 h-[42px] px-3 rounded-none border border-[#171715] bg-[#fffdf8] text-[#171715] text-[12.5px] sm:text-[13px] font-bold whitespace-nowrap shadow-[2px_2px_0_#171715] hover:bg-[#ffe79c] transition-colors"
        >
          <img
            src="/assets/wally/wally-icon.jpg"
            alt="Wally AI mascot"
            width={18}
            height={18}
            className="w-[18px] h-[18px] rounded-full object-cover shrink-0"
          />
          <span>Meet Wally</span>
        </Link>
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-hidden={menuOpen}
          tabIndex={menuOpen ? -1 : 0}
          aria-controls="gintee-mobile-drawer"
          onClick={() => setMenuOpen(true)}
          className="cursor-pointer w-[42px] h-[42px] rounded-none border border-[#171715] bg-[#ffe79c] grid place-items-center shadow-[2px_2px_0_#171715]"
        >
          <span className="relative block w-[19px] h-[14px]" aria-hidden="true">
            <i className="block absolute left-0 top-[2px] w-[19px] h-[2px] rounded-full bg-[#171715]" />
            <i className="block absolute left-0 top-[6.5px] w-[19px] h-[2px] rounded-full bg-[#171715]" />
            <i className="block absolute left-0 top-[11px] w-[19px] h-[2px] rounded-full bg-[#171715]" />
          </span>
        </button>

        {mounted &&
          menuOpen &&
          createPortal(
            <div
              id="gintee-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="fixed inset-0 z-[90] w-full h-[100dvh] overflow-y-auto overscroll-contain bg-[linear-gradient(160deg,#f3efe6_0%,#ffe79c_52%,#cdebfa_100%)] text-[#171715] flex flex-col"
            >
              {/* Sticky Full-Screen Top Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between px-5 min-h-[70px] border-b border-[#171715] bg-[#f3efe6]/95 backdrop-blur-md">
                <Link
                  href="/"
                  onClick={closeMobileMenu}
                  aria-label="Gintee home"
                  className="inline-flex items-center"
                >
                  <GinteeWordmark className="w-24" decorative />
                </Link>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={closeMobileMenu}
                  className="cursor-pointer w-11 h-11 rounded-none border-2 border-[#171715] bg-[#ffc51b] text-[#171715] grid place-items-center shadow-[3px_3px_0_#171715]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Full-Screen Staggered Bottom-Rise Navigation Links */}
              <div className="flex-1 px-5 py-6 pb-[max(2.5rem,calc(1.5rem+env(safe-area-inset-bottom)))] max-w-[680px] w-full mx-auto flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    href="/download"
                    onClick={closeMobileMenu}
                    style={{ "--i": 0 } as React.CSSProperties}
                    className="mobile-nav-rise flex items-center justify-between min-h-[52px] px-4 border-2 border-[#171715] bg-[#171715] text-[#fffdf8] text-[14px] font-bold shadow-[4px_4px_0_#00ad68]"
                  >
                    <span>Download Gintee OFFLINE</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/#get-started"
                    onClick={closeMobileMenu}
                    style={{ "--i": 1 } as React.CSSProperties}
                    className="mobile-nav-rise flex items-center justify-between min-h-[52px] px-4 border-2 border-[#171715] bg-[#fffdf8] text-[#171715] text-[14px] font-bold shadow-[4px_4px_0_#ffc51b]"
                  >
                    <span>Launch Updates</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <nav aria-label="Full-screen mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <span className="sm:col-span-2 font-mono text-[10px] font-bold tracking-[0.11em] uppercase text-[#615e57] pt-1">
                    ■ Modules &amp; Wally AI
                  </span>
                  {[
                    { href: "/wally", label: "Wally AI Assistant", icon: "/assets/wally/wally-icon.jpg", bg: "bg-[#ffe79c]" },
                    { href: "/features", label: "All Features", dot: "bg-[#171715]", bg: "bg-[#fffdf8]" },
                    { href: "/features/gst-billing", label: "GST Billing & Docs", dot: "bg-[#00ad68]", bg: "bg-[#fffdf8]" },
                    { href: "/features/pos", label: "Counter POS", dot: "bg-[#9ddcf6]", bg: "bg-[#fffdf8]" },
                    { href: "/features/inventory", label: "Inventory & BOM", dot: "bg-[#ffc51b]", bg: "bg-[#fffdf8]" },
                    { href: "/features/accounting", label: "Accounting & Bank", dot: "bg-[#ef82bb]", bg: "bg-[#fffdf8]" },
                    { href: "/features/gst-reconciliation", label: "GST Prep & IMS", dot: "bg-[#f36b50]", bg: "bg-[#fffdf8]" },
                  ].map((item, idx) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobileMenu}
                      style={{ "--i": idx + 2 } as React.CSSProperties}
                      className={`mobile-nav-rise flex items-center justify-between min-h-[48px] px-4 rounded-none border border-[#171715] ${item.bg} text-[14.5px] font-bold shadow-[2px_2px_0_#171715]`}
                    >
                      <span className="flex items-center gap-2.5">
                        {item.icon ? (
                          <img src={item.icon} alt="" width={22} height={22} className="w-[22px] h-[22px] rounded-full object-cover" aria-hidden="true" />
                        ) : (
                          <i className={`w-2.5 h-2.5 rounded-[3px] border border-[#171715] ${item.dot}`} aria-hidden="true" />
                        )}
                        {item.label}
                      </span>
                      <ArrowUpRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                    </Link>
                  ))}

                  <span className="sm:col-span-2 font-mono text-[10px] font-bold tracking-[0.11em] uppercase text-[#615e57] pt-3">
                    ■ Editions, Industries &amp; Free Tools
                  </span>
                  {[
                    { href: "/industries", label: "Industries (6 Verticals)" },
                    { href: "/offline", label: "Gintee OFFLINE" },
                    { href: "/cloud", label: "Gintee CLOUD Roadmap" },
                    { href: "/tools", label: "Free GST & HSN Tools" },
                    { href: "/formats", label: "Invoice Print Formats" },
                    { href: "/gst-guide", label: "GST Prep & IMS Guide" },
                    { href: "/release-notes", label: "Release Notes" },
                    { href: "/support", label: "Support & Help" },
                  ].map((item, idx) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobileMenu}
                      style={{ "--i": idx + 9 } as React.CSSProperties}
                      className="mobile-nav-rise flex items-center justify-between min-h-[46px] px-4 rounded-none border border-[#171715]/80 bg-[#fffdf8]/90 text-[14px] font-semibold"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                    </Link>
                  ))}
                </nav>
              </div>
            </div>,
            document.body
          )}
      </div>
    </header>
  );
}
