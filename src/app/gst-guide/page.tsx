import Link from "next/link";
import { SubpageShell } from "@/components/SubpageShell";
import { PixelArrow } from "@/components/PixelIcons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "GST Preparation & IMS V2.0 Guide for India",
  description:
    "Plain-language guide to GSTIN, HSN/SAC, godown transfers, ITC, GSTR-1 V2.2 section CSVs, GSTR-3B tables, and IMS V2.0 reconciliation.",
  path: "/gst-guide",
});

const TERMS = [
  { term: "GSTIN", desc: "15-digit Goods and Services Tax Identification Number tying state code, PAN, and registration entity." },
  { term: "HSN / SAC", desc: "Harmonized System of Nomenclature (goods) and Service Accounting Code (services) used on tax invoices and GSTR-1 summaries." },
  { term: "Godown", desc: "Warehouse or stock storage location. Billify supports multiple godowns and same-GSTIN stock transfers." },
  { term: "ITC", desc: "Input Tax Credit claimed on eligible business purchases, reviewed against supplier invoices via IMS V2.0 / Purchase Register." },
  { term: "RCM", desc: "Reverse Charge Mechanism—where the recipient pays tax on specified supplies; Billify supports recipient RCM self-invoices." },
];

export default function GstGuidePage() {
  return (
    <SubpageShell
      eyebrow="GST PREPARATION GUIDE"
      title="Practical GST close"
      emphasis="without guesswork"
      subtitle="How Billify turns day-to-day billing and purchase entry into clean working reports for operator and Chartered Accountant review."
      badge="MANUAL PORTAL WORKFLOW"
      accent="coral"
    >
      <div className="grid gap-10">
        {/* Glossary */}
        <section>
          <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-4">Indian Billing Terms Explained Once</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TERMS.map((t) => (
              <div key={t.term} className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-5">
                <b className="font-mono text-[14px] text-[#006c4d] block mb-1.5">{t.term}</b>
                <p className="text-[13.5px] text-[#615e57] m-0 leading-[1.45]">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Workflow Steps */}
        <section className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6 md:p-8 grid gap-5">
          <h2 className="text-[24px] font-bold tracking-[-0.02em] m-0">
            Four-Step Monthly GST Working Flow in Billify
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                step: "01",
                title: "Validate GSTINs & HSN/SAC at entry",
                body: "Offline checksums catch typos immediately; optional off-by-default licensed HTTPS lookup helps confirm party status before invoicing.",
              },
              {
                step: "02",
                title: "Generate GSTR-1 V2.2 section CSVs",
                body: "Drill into GSTR-1 sections, clear blocking GSTIN/HSN issues, and export section CSVs aligned with V2.2 layouts for portal upload.",
              },
              {
                step: "03",
                title: "Reconcile Purchases with IMS V2.0",
                body: "Import Purchase Register v2.4 XLSX or IMS Offline Utility V2.0 JSON, review mismatches and ITC-at-risk, and export seven-sheet recon + IMS decisions.",
              },
              {
                step: "04",
                title: "Review GSTR-3B & NIC JSON with your CA",
                body: "Inspect GSTR-3B working tables (V5.8 labels) and books-vs-return diffs, or export NIC e-invoice/e-way-bill JSON for manual portal submission.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#171715]/20 bg-[#f3efe6]/60 p-4">
                <span className="font-pixel text-[15px] text-[#f36b50] block mb-1">STEP {item.step}</span>
                <b className="text-[16px] block mb-1">{item.title}</b>
                <p className="text-[13.5px] text-[#615e57] m-0 leading-[1.45]">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#171715] bg-[#ffc51b] text-[#171715] text-[13px] font-bold"
            >
              Open Free GST &amp; HSN Tools <PixelArrow size={10} />
            </Link>
            <Link
              href="/features/gst-reconciliation"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#171715] bg-[#fffdf8] text-[#171715] text-[13px] font-bold"
            >
              Full GST Module Specification
            </Link>
          </div>
        </section>
      </div>
    </SubpageShell>
  );
}
