"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Download, ExternalLink, Laptop, Monitor, Smartphone } from "lucide-react";
import { LATEST_RELEASE_URL, REPOSITORY_URL, type InstallerPlatform, type StableRelease } from "@/lib/releases";

type Platform = InstallerPlatform | "macos" | "linux";

const platforms = {
  windows: { label: "Windows", detail: "Windows 10 / 11 · x64", icon: Monitor },
  android: { label: "Android", detail: "Android 7.0+ · ARM64 · Compatible System WebView", icon: Smartphone },
  macos: { label: "macOS", detail: "No official installer", icon: Laptop },
  linux: { label: "Linux", detail: "No official installer", icon: Laptop },
} satisfies Record<Platform, { label: string; detail: string; icon: typeof Monitor }>;

function detectPlatform(userAgent: string, touchPoints: number): Platform | null {
  if (/Android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod/i.test(userAgent) || (/Macintosh/i.test(userAgent) && touchPoints > 1)) return null;
  if (/Windows/i.test(userAgent)) return "windows";
  if (/Macintosh|Mac OS X/i.test(userAgent)) return "macos";
  if (/Linux/i.test(userAgent) && !/CrOS/i.test(userAgent)) return "linux";
  return null;
}

function installerFor(release: StableRelease | null, platform: Platform | null) {
  return platform === "windows" || platform === "android" ? release?.installers[platform] : undefined;
}

const linkStyle = "inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#171715] px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1955d7]";

export function DownloadClient({ release, children }: { release: StableRelease | null; children?: ReactNode }) {
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [attempted, setAttempted] = useState(false);
  const downloadLink = useRef<HTMLAnchorElement>(null);
  const autoConfigured = useRef(false);
  const autoAttempted = useRef(false);
  const current = platform ? platforms[platform] : null;
  const installer = installerFor(release, platform);
  const releaseUrl = release?.url ?? LATEST_RELEASE_URL;

  useEffect(() => {
    if (autoConfigured.current) return;
    autoConfigured.current = true;
    const detected = detectPlatform(navigator.userAgent, navigator.maxTouchPoints);
    const requested = new URLSearchParams(window.location.search).get("platform")?.toLowerCase();
    const selected = requested && Object.hasOwn(platforms, requested) ? requested as Platform : detected;
    setPlatform(selected);
    if (selected === detected && installerFor(release, selected)) setCountdown(5);
  }, [release]);

  useEffect(() => {
    if (countdown === null || !installer) return;
    const timer = window.setTimeout(() => {
      if (countdown > 1) {
        setCountdown(countdown - 1);
      } else if (!autoAttempted.current) {
        autoAttempted.current = true;
        downloadLink.current?.click();
      }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [countdown, installer]);

  function markDownloadAttempt() {
    autoAttempted.current = true;
    setCountdown(null);
    setAttempted(true);
  }

  function selectPlatform(next: Platform) {
    setPlatform(next);
    setCountdown(null);
    setAttempted(false);
  }

  return (
    <div className="bg-[#f3efe6] text-[#171715]">
      <section className="relative overflow-hidden border-b border-[#171715]">
        <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply" />
        <div className="relative mx-auto max-w-[1260px] px-5 py-12 md:px-[clamp(22px,5vw,80px)] md:py-16">
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs font-bold uppercase tracking-wider">
            <span>Installer hub</span>
            {release && <a href={releaseUrl} className="rounded-full border border-[#171715] bg-[#b7e8d0] px-2.5 py-1 underline underline-offset-2">{release.tag} stable</a>}
          </div>
          <h1 className="m-0 max-w-[18ch] text-balance text-[clamp(36px,4.5vw,66px)] font-semibold leading-[0.96] tracking-[-0.055em]">
            Download Gintee <em className="font-serif font-medium italic">OFFLINE</em>
          </h1>
          <div aria-labelledby="download-stage-title" className="mt-8 space-y-4 rounded-[24px] border border-[#171715] bg-[#fffdf8] p-6 shadow-[6px_6px_0_#171715] sm:p-8">
            <h2 id="download-stage-title" className="m-0 text-[26px] font-semibold tracking-tight">
              {current ? `Gintee for ${current.label}` : "Choose your platform"}
            </h2>
            <p className="m-0 text-sm text-[#615e57]">
              {!release ? "The latest release is unavailable here. Check GitHub for installers."
                : installer && current ? `${current.detail} · ${(installer.size / 1048576).toFixed(1)} MiB`
                : platform ? `No ${current?.label} installer is attached to this stable release.`
                : "Select Windows or Android below, or browse the release on GitHub."}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {installer ? (
                <a
                  ref={downloadLink}
                  href={installer.url}
                  onClick={markDownloadAttempt}
                  className={`${linkStyle} bg-[#ffc51b] shadow-[3px_3px_0_#171715] hover:bg-[#ffce3a]`}
                >
                  <Download aria-hidden="true" size={16} /> Download {platform === "windows" ? "Windows installer (.exe)" : "Android APK (.apk)"}
                </a>
              ) : (
                <a href={releaseUrl} className={`${linkStyle} bg-[#ffc51b]`}>Open GitHub release <ExternalLink aria-hidden="true" size={14} /></a>
              )}
              {countdown !== null && (
                <button type="button" onClick={() => setCountdown(null)} className={`${linkStyle} cursor-pointer bg-[#fffdf8] hover:bg-[#f3efe6]`}>
                  Cancel auto-download
                </button>
              )}
            </div>
            {countdown !== null && <p aria-hidden="true" className="m-0 text-sm text-[#615e57]">Starting automatically in {countdown}s…</p>}
            <p role="status" className="m-0 text-sm text-[#615e57]">
              {attempted ? "If your download didn’t start, use the download link above."
                : countdown !== null ? "Auto-download is scheduled. You can cancel or download manually."
                : ""}
            </p>
            {platform === "android" && installer && <p className="m-0 text-sm text-[#615e57]">Android may ask you to approve installation from your browser or file manager.</p>}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1260px] space-y-8 px-5 py-12 md:px-[clamp(22px,5vw,80px)] md:py-16">
        <section aria-labelledby="builds-title" className="space-y-5 rounded-[24px] border border-[#171715] bg-[#fffdf8] p-6 shadow-[6px_6px_0_#171715] sm:p-8">
          <h2 id="builds-title" className="m-0 text-lg font-bold">Choose a platform</h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(platforms) as Platform[]).map((key) => {
              const { label, detail, icon: Icon } = platforms[key];
              const selected = platform === key;
              const asset = installerFor(release, key);
              return (
                <div key={key} className={`flex flex-col justify-between gap-3 rounded-xl border border-[#171715] p-4 ${selected ? "bg-[#d5f5e5]" : "bg-[#f3efe6]/55"}`}>
                  <div>
                    <h3 className="m-0 flex items-center gap-2 text-sm font-bold"><Icon aria-hidden="true" size={16} /> {label}</h3>
                    <p className="mb-0 mt-1 text-xs text-[#615e57]">{detail}</p>
                  </div>
                  {asset ? (
                    <a href={asset.url} onClick={() => { setPlatform(key); markDownloadAttempt(); }} className={`${linkStyle} rounded-lg bg-[#fffdf8] hover:bg-[#cdebfa]`}>
                      Download for {label}
                    </a>
                  ) : (
                    <button type="button" aria-pressed={selected} onClick={() => selectPlatform(key)} className={`${linkStyle} cursor-pointer rounded-lg bg-[#fffdf8] hover:bg-[#cdebfa]`}>
                      {selected ? `${label} selected` : `${label} availability`}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={releaseUrl} className={`${linkStyle} bg-[#171715] text-[#fffdf8]`}>GitHub release <ExternalLink aria-hidden="true" size={14} /></a>
            <a href={REPOSITORY_URL} className={`${linkStyle} bg-[#fffdf8] hover:bg-[#cdebfa]`}>Source repository <ExternalLink aria-hidden="true" size={14} /></a>
          </div>
        </section>
        {children}
      </div>
    </div>
  );
}
