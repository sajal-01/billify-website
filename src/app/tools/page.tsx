import Link from "next/link";
import { SubpageShell } from "@/components/SubpageShell";
import { GstToolsClient } from "@/components/GstToolsClient";
import { PixelArrow } from "@/components/PixelIcons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Free GST Calculator, HSN Finder & GSTIN Check",
  description:
    "Free Indian business tools: CGST/SGST/IGST calculator, HSN/SAC quick finder, offline GSTIN Mod-36 checksum validator, and margin calculator.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <SubpageShell
      eyebrow="FREE WEBSITE UTILITIES"
      title="GST, HSN & Margin"
      emphasis="calculators"
      subtitle="Quick browser-based calculators for Indian traders, accountants, and billing counters—running locally in your browser without storing GSTINs or business records."
      badge="WEBSITE CONVERSION TOOLS"
      accent="yellow"
    >
      <GstToolsClient />

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6">
          <h2 className="text-[19px] font-bold mb-2">Want these calculations wired into your books?</h2>
          <p className="text-[14px] text-[#615e57] leading-[1.5]">
            In Billify OFFLINE, the same deterministic business engine computes invoice tax splits, weighted-average stock cost, and GSTR-1 V2.2 / GSTR-3B working tables from one transaction.
          </p>
          <Link
            href="/features/gst-reconciliation"
            className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold underline underline-offset-4"
          >
            Explore GST Preparation in Billify <PixelArrow size={10} />
          </Link>
        </div>
        <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6">
          <h2 className="text-[19px] font-bold mb-2">Explore Sample Print &amp; Invoice Formats</h2>
          <p className="text-[14px] text-[#615e57] leading-[1.5]">
            Inspect Classic A4, Modern Banner, 80 mm thermal POS receipts, Construction RA bills, and Pro Forma layouts supported in Billify.
          </p>
          <Link
            href="/formats"
            className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold underline underline-offset-4"
          >
            View GST Invoice Formats <PixelArrow size={10} />
          </Link>
        </div>
      </div>
    </SubpageShell>
  );
}
