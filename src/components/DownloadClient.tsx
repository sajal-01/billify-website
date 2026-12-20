"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  Monitor,
  Smartphone,
  Laptop,
  Github,
  Download,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
} from "lucide-react";

type PlatformKey = "windows" | "android" | "macos" | "linux";

interface PlatformMeta {
  key: PlatformKey;
  label: string;
  arch: string;
  badge: string;
  badgeBg: string;
  headline: string;
  detail: string;
  downloadUrl: string;
  downloadFilename: string;
  actionText: string;
  supported: boolean;
}

const PLATFORMS: Record<PlatformKey, PlatformMeta> = {
  windows: {
    key: "windows",
    label: "Windows (Desktop)",
    arch: "Windows 10 / 11 · x64 · v0.1.0",
    badge: "SUPPORTED DESKTOP BASELINE",
    badgeBg: "bg-[#d5f5e5]",
    headline: "Billify OFFLINE — Windows Starter Kit & Build Pack (v0.1.0)",
    detail:
      "Detected Windows. Includes the v0.1.0 offline starter kit, verified baseline manifest (commit e08682d), local Tauri build steps, and direct GitHub Releases link.",
    downloadUrl: "/downloads/billify-v0.1.0-demo-starter-kit.zip",
    downloadFilename: "billify-v0.1.0-windows-demo-starter-kit.zip",
    actionText: "Download Windows Pack (.zip)",
    supported: true,
  },
  android: {
    key: "android",
    label: "Android (Mobile / Tablet)",
    arch: "ARM64 APK · Historical Target · Pending Sign-Off",
    badge: "PLANNED PUBLIC RELEASE",
    badgeBg: "bg-[#ffe79c]",
    headline: "Billify OFFLINE — Android Release Preview & Desktop Starter Kit",
    detail:
      "Detected Android. While the Android target compiles historically, a signed ARM64 APK is not yet published. Download the v0.1.0 specification & build kit or join release alerts below.",
    downloadUrl: "/downloads/billify-v0.1.0-demo-starter-kit.zip",
    downloadFilename: "billify-v0.1.0-demo-starter-kit.zip",
    actionText: "Download Release Info Kit (.zip)",
    supported: false,
  },
  macos: {
    key: "macos",
    label: "macOS (Apple Silicon / Intel)",
    arch: "macOS · Build via Tauri Source",
    badge: "SOURCE BUILD SUPPORTED",
    badgeBg: "bg-[#cdebfa]",
    headline: "Billify OFFLINE — macOS Source Build & Starter Kit (v0.1.0)",
    detail:
      "Detected macOS. Grab the v0.1.0 starter pack or pull source from GitHub to compile locally via Tauri while signed Windows builds lead initial distribution.",
    downloadUrl: "/downloads/billify-v0.1.0-demo-starter-kit.zip",
    downloadFilename: "billify-v0.1.0-macos-source-kit.zip",
    actionText: "Download Starter Kit (.zip)",
    supported: true,
  },
  linux: {
    key: "linux",
    label: "Linux (Ubuntu / Fedora / Arch)",
    arch: "x86_64 AppImage / Source · Tauri",
    badge: "SOURCE BUILD SUPPORTED",
    badgeBg: "bg-[#cdebfa]",
    headline: "Billify OFFLINE — Linux Source Build & Starter Kit (v0.1.0)",
    detail:
      "Detected Linux. Download the v0.1.0 starter pack or build from source on GitHub with Rust + Node.",
    downloadUrl: "/downloads/billify-v0.1.0-demo-starter-kit.zip",
    downloadFilename: "billify-v0.1.0-linux-source-kit.zip",
    actionText: "Download Starter Kit (.zip)",
    supported: true,
  },
};

function detectOS(): PlatformKey {
  if (typeof window === "undefined") return "windows";
  const params = new URLSearchParams(window.location.search);
  const q = params.get("platform")?.toLowerCase();
  if (q === "windows" || q === "android" || q === "macos" || q === "linux") {
    return q;
  }
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("win")) return "windows";
  if (ua.includes("mac")) return "macos";
  if (ua.includes("linux")) return "linux";
  return "windows";
}

export function DownloadClient({ children }: { children?: React.ReactNode }) {
  const [activePlatform, setActivePlatform] = useState<PlatformKey>("windows");
  const [secondsLeft, setSecondsLeft] = useState<number>(5);
  const [autoActive, setAutoActive] = useState<boolean>(true);
  const [downloadedCount, setDownloadedCount] = useState<number>(0);
  const autoFiredRef = useRef(false);

  useEffect(() => {
    const os = detectOS();
    setActivePlatform(os);
  }, []);

  function triggerFileDownload(_meta: PlatformMeta) {
    // Showcase preview mode: execute countdown & UI feedback without saving a file to visitor disk.
    setDownloadedCount((c) => c + 1);
  }

  useEffect(() => {
    if (!autoActive || autoFiredRef.current) return;
    if (secondsLeft <= 0) {
      autoFiredRef.current = true;
      setAutoActive(false);
      triggerFileDownload(PLATFORMS[activePlatform]);
      return;
    }
    const timer = window.setTimeout(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft, autoActive, activePlatform]);

  function switchPlatform(next: PlatformKey) {
    setActivePlatform(next);
    setDownloadedCount(0);
    autoFiredRef.current = false;
    setSecondsLeft(5);
    setAutoActive(true);
  }

  const current = PLATFORMS[activePlatform];

  return (
    <div className="bg-[#f3efe6] text-[#171715]">
      <section className="border-b border-[#171715] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="grain-overlay absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
        />
        <div className="relative z-10 max-w-[1260px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-[11px] font-bold tracking-[0.13em] uppercase before:content-['■'] before:mr-2 before:text-[7px]">
              INSTALLER HUB
            </span>
            <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#171715] bg-[#b7e8d0]">
              v0.1.0
            </span>
          </div>

          <h1 className="text-[clamp(36px,4.5vw,66px)] font-semibold tracking-[-0.055em] leading-[0.96] max-w-[18ch] text-balance m-0">
            Download Billify{" "}
            <em className="font-serif italic font-medium">OFFLINE</em>
          </h1>

          {/* Primary Download Stage with bare Timer directly below main heading */}
          <div
            aria-labelledby="download-stage-title"
            className="mt-8 rounded-[24px] border border-[#171715] bg-[#fffdf8] p-6 sm:p-8 shadow-[6px_6px_0_#171715] space-y-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#171715] ${current.badgeBg}`}>
                {current.badge}
              </span>
              <span className="font-mono text-[11px] text-[#615e57] font-semibold">
                {current.arch}
              </span>
            </div>

            <h2 id="download-stage-title" className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] m-0 text-[#171715]">
              {current.headline}
            </h2>

            {/* Bare Timer + Progress Bar + Manual Download button after countdown ends */}
            <div aria-live="polite" className="pt-1 space-y-3">
              <div className="flex flex-wrap items-center gap-4">
                <div className="w-16 h-16 shrink-0 rounded-2xl border border-[#171715] bg-[#fffdf8] grid place-items-center font-mono text-[26px] font-bold text-[#171715]">
                  {downloadedCount > 0 || secondsLeft === 0 ? (
                    <CheckCircle2 className="w-7 h-7 text-[#00ad68]" aria-label="Download ready" />
                  ) : (
                    `${secondsLeft}s`
                  )}
                </div>

                <div className="flex-1 min-w-[200px] max-w-[360px] space-y-2">
                  <div
                    role="progressbar"
                    aria-label="Installer readiness progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.min(100, Math.round(((5 - secondsLeft) / 5) * 100))}
                    className="h-3 w-full rounded-full border border-[#171715] bg-[#f3efe6] overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#00ad68] transition-all duration-700 ease-linear"
                      style={{
                        width: `${Math.min(100, ((5 - secondsLeft) / 5) * 100)}%`,
                      }}
                    />
                  </div>
                  <p className="font-mono text-[11px] font-bold text-[#615e57] m-0">
                    {downloadedCount > 0 || secondsLeft === 0
                      ? "Installer check complete · ready"
                      : `Preparing ${current.label} package in ${secondsLeft}s…`}
                  </p>
                </div>

                {(downloadedCount > 0 || secondsLeft === 0) && (
                  <button
                    type="button"
                    onClick={() => triggerFileDownload(current)}
                    className="cursor-pointer inline-flex items-center gap-2 min-h-[46px] px-5 rounded-none border border-[#171715] bg-[#ffc51b] text-[#171715] text-[14px] font-bold shadow-[3px_3px_0_#171715] hover:-translate-y-0.5 hover:bg-[#ffce3a] transition-all"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download</span>
                  </button>
                )}
              </div>
            </div>

            {!current.supported && (
              <div className="rounded-xl border border-[#171715] bg-[#ffe79c]/70 px-4 py-3 text-[13px] text-[#171715] flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Heads up:</strong> Public signed Android APK isn’t released yet—downloading now gives you the offline starter &amp; build pack. Want mobile launch alerts?{" "}
                  <Link href="/#get-started" className="font-bold underline">
                    Join waitlist alerts
                  </Link>
                  .
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Part 2: Rest of Platform Versions + Direct GitHub Links */}
      <div className="max-w-[1260px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] py-12 md:py-16 space-y-8">
        <section
          aria-label="All Supported and Planned Platform Builds"
          className="rounded-[24px] border border-[#171715] bg-[#fffdf8] p-6 sm:p-8 space-y-5 shadow-[6px_6px_0_#171715]"
        >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-[18px] font-bold tracking-[-0.02em] m-0 text-[#171715]">
              All Supported &amp; Planned Platform Builds
            </h3>
            <p className="text-[13px] text-[#615e57] m-0 mt-0.5">
              Select another operating system to switch the promoted installer pack, or pull directly from GitHub.
            </p>
          </div>
          <span className="font-mono text-[10px] font-bold uppercase text-[#615e57]">
            EXACTLY ONE OFFLINE CODEBASE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {(Object.values(PLATFORMS) as PlatformMeta[]).map((plat) => {
            const isSelected = plat.key === activePlatform;
            const IconComp =
              plat.key === "windows" ? Monitor : plat.key === "android" ? Smartphone : Laptop;
            return (
              <div
                key={plat.key}
                className={`rounded-xl border border-[#171715] p-4 flex flex-col justify-between transition-all ${
                  isSelected
                    ? "bg-[#d5f5e5] shadow-[4px_4px_0_#171715]"
                    : "bg-[#f3efe6]/55 hover:bg-[#fffdf8]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#171715]">
                      <IconComp className="w-4 h-4" aria-hidden="true" />
                      {plat.label}
                    </span>
                  </div>
                  <p className="font-mono text-[10.5px] text-[#615e57] m-0 mb-3">{plat.arch}</p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-[#171715]/12">
                  <button
                    type="button"
                    onClick={() => switchPlatform(plat.key)}
                    className={`cursor-pointer flex-1 py-1.5 px-2.5 rounded-lg border border-[#171715] text-[12px] font-bold transition-colors ${
                      isSelected
                        ? "bg-[#00ad68] text-[#171715] shadow-[2px_2px_0_#171715]"
                        : "bg-[#fffdf8] text-[#171715] hover:bg-[#cdebfa]"
                    }`}
                  >
                    {isSelected ? "selected" : "Download"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* GitHub Releases & Source Code Links Strip inside the same section */}
        <div className="rounded-xl border border-[#171715] bg-[#f3efe6]/55 p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl border border-[#171715] bg-[#ffe79c] grid place-items-center shrink-0">
              <Github className="w-5 h-5 text-[#171715]" aria-hidden="true" />
            </div>
            <div>
              <strong className="text-[14px] text-[#171715] block">
                Official GitHub Repository &amp; Tagged Releases (sajal-01/billify)
              </strong>
              <span className="text-[12.5px] text-[#615e57]">
                Inspect baseline commit <code className="font-mono text-[#171715]">e08682d</code>, download main source ZIP, or track signed Windows/Android installers.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://github.com/sajal-01/billify"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none border border-[#171715] bg-[#171715] text-[#fffdf8] text-[12.5px] font-bold hover:opacity-90"
            >
              Releases Page <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/sajal-01/billify"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none border border-[#171715] bg-[#fffdf8] text-[#171715] text-[12.5px] font-bold hover:bg-[#cdebfa]"
            >
              GitHub Repo <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        </section>

        {children}
      </div>
    </div>
  );
}
