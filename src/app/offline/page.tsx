import { Monitor, Smartphone, ShieldCheck } from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Billify OFFLINE Edition",
  description:
    "Run day-to-day GST billing, inventory, POS, and double-entry accounting on your own installation with local storage and encrypted .billify backups.",
  path: "/offline",
});

export default function OfflinePage() {
  return (
    <SubpageShell
      eyebrow="EDITION 01 OF 02"
      title="Billify OFFLINE"
      emphasis="local-first workspace"
      subtitle="Run day-to-day billing, stock, and bookkeeping on your own installation with business data stored locally—without depending on an always-on internet connection."
      badge="LOCAL DESKTOP IMPLEMENTED · v0.1.0"
      accent="sky"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6">
          <h2 className="text-[18px] font-bold flex items-center gap-2 mb-3">
            <Monitor className="w-5 h-5" aria-hidden="true" /> Windows Platform
          </h2>
          <p className="text-[14px] leading-[1.5] text-[#615e57] m-0">
            The Windows desktop build exists at baseline e08682d (v0.1.0). Public download enables once the signed Windows setup and upgrade path are accepted and hosted.
          </p>
        </div>

        <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6">
          <h2 className="text-[18px] font-bold flex items-center gap-2 mb-3">
            <Smartphone className="w-5 h-5" aria-hidden="true" /> Android Platform
          </h2>
          <p className="text-[14px] leading-[1.5] text-[#615e57] m-0">
            Android is the target mobile platform for approved local workflows. Historical project compilation is recorded, while device acceptance and a signed public APK are pending.
          </p>
        </div>

        <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6">
          <h2 className="text-[18px] font-bold flex items-center gap-2 mb-3">
            <ShieldCheck className="w-5 h-5 text-[#00ad68]" aria-hidden="true" /> Data &amp; Backups
          </h2>
          <p className="text-[14px] leading-[1.5] text-[#615e57] m-0">
            One active business per installation with local role enforcement, `.billify` passphrase-encrypted backups, staged restore safety copies, and portable ZIP exports.
          </p>
        </div>
      </div>
    </SubpageShell>
  );
}
