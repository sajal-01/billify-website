import React from "react";
import Link from "next/link";
import { ShieldCheck, FileArchive } from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { DownloadClient } from "@/components/DownloadClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Download Billify OFFLINE (v0.1.0)",
  description:
    "Device-detected download page for Billify OFFLINE v0.1.0 with 5-second auto-download, manual trigger, Windows desktop pack, Android status, and GitHub links.",
  path: "/download",
});

export default function DownloadPage() {
  return (
    <SubpageShell
      eyebrow="DEMO & INSTALLER HUB · v0.1.0"
      title="Download Billify"
      emphasis="OFFLINE"
      subtitle="Automatically detects your operating system, prepares the matching OFFLINE v0.1.0 pack with a 5-second timer and manual trigger, and lists all platform builds and GitHub links below."
      badge="5s AUTO · MANUAL · DEVICE DETECTED"
      accent="green"
    >
      <div className="space-y-8">
        <DownloadClient />

        {/* Honest Verification & Offline Architecture Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#00ad68] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-[16px] font-bold m-0 mb-1">Local-First Privacy Guarantee</h3>
              <p className="text-[13px] leading-[1.5] text-[#615e57] m-0">
                Billify OFFLINE stores invoices, party ledgers, and godown stock on your local SQLite installation—zero forced cloud sync or telemetry lock-in.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-5 flex items-start gap-3">
            <FileArchive className="w-5 h-5 text-[#1955d7] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-[16px] font-bold m-0 mb-1">Portable .billify &amp; ZIP Backups</h3>
              <p className="text-[13px] leading-[1.5] text-[#615e57] m-0">
                Export encrypted <code className="font-mono text-[#171715]">.billify</code> archives or portable CSV/JSON ZIPs anytime. Need help or signed installer updates?{" "}
                <Link href="/#get-started" className="font-bold underline text-[#171715]">
                  Subscribe on the homepage
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </SubpageShell>
  );
}
