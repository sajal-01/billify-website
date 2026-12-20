import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { INDUSTRY_CASES } from "@/data/billify";
import { SubpageShell } from "@/components/SubpageShell";
import { PixelArrow } from "@/components/PixelIcons";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return INDUSTRY_CASES.map((ind) => ({ slug: ind.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = INDUSTRY_CASES.find((item) => item.id === slug);
  if (!ind) return {};
  const descRaw = `${ind.name} GST workflows: ${ind.verifiedWorkflows[0]}`;
  const description = descRaw.length > 158 ? `${descRaw.slice(0, 155).trimEnd()}...` : descRaw;
  return buildPageMetadata({
    title: `${ind.name} Billing Software`,
    description,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryVerticalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = INDUSTRY_CASES.find((item) => item.id === slug);
  if (!ind) notFound();

  return (
    <SubpageShell
      eyebrow="INDUSTRY WORKFLOW"
      title={ind.name}
      subtitle={`Built for ${ind.examples}. Every workflow below maps directly to Billify's verified desktop baseline.`}
      badge="VERIFIED WORKFLOWS"
      accent="green"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
        <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] overflow-hidden">
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#171715] bg-[#e7e1d4]">
            <img
              src={ind.image}
              alt={ind.name}
              width={1152}
              height={864}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="p-6 md:p-8">
          <h2 className="text-[21px] font-bold mb-4">Verified Workflows for {ind.name}</h2>
          <ul className="space-y-3 m-0 p-0 list-none">
            {ind.verifiedWorkflows.map((w) => (
              <li key={w} className="flex items-start gap-3 text-[15px] leading-[1.5]">
                <CheckCircle2 className="w-4 h-4 text-[#00ad68] shrink-0 mt-1" aria-hidden="true" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
          </div>
        </div>

        <div className="grid gap-5">
          <div className="rounded-2xl border border-[#171715] bg-[#ffe79c]/45 p-6">
            <h2 className="text-[17px] font-bold flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" /> Honest Scope Boundary
            </h2>
            <p className="text-[14px] leading-[1.5] m-0">{ind.caveat}</p>
          </div>

          <div className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-6 grid gap-3">
            <b className="text-[16px]">Explore Related Tools &amp; Verticals</b>
            <div className="flex flex-wrap gap-2">
              <Link href="/tools" className="px-3 py-1.5 rounded-none border border-[#171715] bg-[#cdebfa] text-[12px] font-bold">
                GST &amp; HSN Tools
              </Link>
              <Link href="/formats" className="px-3 py-1.5 rounded-none border border-[#171715] bg-[#f8cde3] text-[12px] font-bold">
                Invoice Formats
              </Link>
              <Link href="/industries" className="px-3 py-1.5 rounded-none border border-[#171715] bg-[#f3efe6] text-[12px] font-bold">
                All Industries
              </Link>
            </div>
            <Link
              href="/download"
              className="mt-2 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13.5px] font-bold hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#00ad68] transition-all"
            >
              Download OFFLINE v0.1.0 <PixelArrow size={11} />
            </Link>
          </div>
        </div>
      </div>
    </SubpageShell>
  );
}
