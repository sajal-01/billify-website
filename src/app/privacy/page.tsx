import { SubpageShell } from "@/components/SubpageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Notice",
  description:
    "How Billify OFFLINE stores business data locally and how launch-update forms handle contact details.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <SubpageShell
      eyebrow="PRIVACY"
      title="Local-first data"
      emphasis="handling"
      subtitle="Billify OFFLINE stores your invoices, stock, parties, and accounting books locally on your installation. Hosted Billify CLOUD privacy and retention terms will be finalized before Cloud launch."
      accent="sky"
    >
      <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6 md:p-8 space-y-5 text-[14.5px] leading-[1.6] max-w-[820px]">
        <section>
          <h2 className="text-[19px] font-bold mb-2">1. Billify OFFLINE Storage &amp; Backups</h2>
          <p className="text-[#615e57] m-0">
            Business data resides in your local SQLite database. Manual `.billify` backups support optional passphrase encryption, while live SQLite files and rolling automatic backups are not individually encrypted on disk—store recovery copies in a protected location.
          </p>
        </section>
        <section>
          <h2 className="text-[19px] font-bold mb-2">2. Optional External Lookups &amp; Sharing</h2>
          <p className="text-[#615e57] m-0">
            Licensed HTTPS GSTIN lookup is off by default and only connects when configured by the user. Sharing PDFs via WhatsApp or email opens drafts in your own local client.
          </p>
        </section>
        <section>
          <h2 className="text-[19px] font-bold mb-2">3. Website Waitlist &amp; Update Forms</h2>
          <p className="text-[#615e57] m-0">
            Launch update and waitlist forms collect only email, business type, intended edition/platform, and optional workflow notes—never GSTINs or financial documents.
          </p>
        </section>
      </div>
    </SubpageShell>
  );
}
