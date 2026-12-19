import Link from "next/link";
import { SubpageShell } from "@/components/SubpageShell";
import { PixelArrow } from "@/components/PixelIcons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Support & Launch Requests",
  description:
    "Get Billify OFFLINE setup assistance, join the Billify CLOUD waitlist, or review hardware and GST preparation guidance.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <SubpageShell
      eyebrow="SUPPORT & ONBOARDING"
      title="Talk to the team"
      emphasis="behind Billify"
      subtitle="Request a walkthrough of GST billing, counter POS, multi-godown stock, construction RA billing, or IMS V2.0 reconciliation."
      badge="PRE-LAUNCH ONBOARDING"
      accent="yellow"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6">
          <h2 className="text-[20px] font-bold mb-2">Request Guided Onboarding or Waitlist Slot</h2>
          <p className="text-[14px] text-[#615e57] leading-[1.5]">
            Use the short Launch Updates form on the homepage. Please do not upload GSTIN certificates, customer lists, or financial files on marketing forms.
          </p>
          <Link
            href="/#get-started"
            className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13px] font-bold"
          >
            Open Launch Updates Form <PixelArrow size={10} />
          </Link>
        </div>

        <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6">
          <h2 className="text-[20px] font-bold mb-2">Hardware &amp; Accountant Guidance</h2>
          <p className="text-[14px] text-[#615e57] leading-[1.5]">
            Keyboard-wedge barcode scanners and 80 mm / A4 / A5 print layouts are supported in desktop billing. Confirm GST return classifications, ITC eligibility, and MSME payables ageing with your Chartered Accountant before portal filing.
          </p>
          <Link
            href="/features/gst-reconciliation"
            className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-bold underline underline-offset-4"
          >
            Review GST preparation scope <PixelArrow size={10} />
          </Link>
        </div>
      </div>
    </SubpageShell>
  );
}
