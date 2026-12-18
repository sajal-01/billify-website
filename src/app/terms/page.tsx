import { SubpageShell } from "@/components/SubpageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms & Dual Licensing",
  description:
    "Overview of Billify's dual licensing (AGPL + commercial option), distinction from OFFLINE and CLOUD editions, and pre-launch status.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <SubpageShell
      eyebrow="TERMS & LICENCE"
      title="Dual licensing &"
      emphasis="edition clarity"
      subtitle="The Billify repository is dual-licensed (AGPL plus additional terms or a separate commercial licence). Source licensing is distinct from product editions and does not set commercial pricing."
      accent="yellow"
    >
      <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6 md:p-8 space-y-5 text-[14.5px] leading-[1.6] max-w-[820px]">
        <section>
          <h2 className="text-[19px] font-bold mb-2">1. Repository Dual Licence</h2>
          <p className="text-[#615e57] m-0">
            Billify’s codebase is available under AGPL (with additional terms) or an optional separate commercial licence. This does not imply any finalized subscription price or free-tier entitlement for Billify CLOUD.
          </p>
        </section>
        <section>
          <h2 className="text-[19px] font-bold mb-2">2. GST &amp; Accounting Responsibility</h2>
          <p className="text-[#615e57] m-0">
            Billify prepares GST working summaries, section CSVs, and reconciliation files to assist operators. Businesses and their Chartered Accountants remain responsible for verifying taxability, ITC eligibility, and final portal filings.
          </p>
        </section>
        <section>
          <h2 className="text-[19px] font-bold mb-2">3. Pre-Launch Roadmap Disclaimers</h2>
          <p className="text-[#615e57] m-0">
            Features marked Planned or Conditional (including Billify CLOUD, Android public APKs, and AGENT-MEGA autonomous modes) are not live commercial commitments until verified and released.
          </p>
        </section>
      </div>
    </SubpageShell>
  );
}
