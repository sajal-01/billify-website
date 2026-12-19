import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { INDUSTRY_CASES } from "@/data/billify";
import { LiveEngineShowcase } from "@/components/LiveEngineShowcase";
import { PixelArrow } from "@/components/PixelIcons";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Industries",
  description:
    "How Indian retailers, wholesalers, small manufacturers, contractors, service businesses, and CAs use Billify's verified workflows.",
  path: "/industries",
});

export default function IndustriesPage() {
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
              INDUSTRY USE CASES
            </span>
            <span className="font-mono text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border border-[#171715] bg-[#f9c1b5]">
              6 VERIFIED VERTICALS
            </span>
          </div>

          <h1 className="text-[clamp(36px,4.5vw,66px)] font-semibold tracking-[-0.055em] leading-[0.96] max-w-[18ch] text-balance m-0">
            Mapped to real Indian{" "}
            <em className="font-serif italic font-medium">business workflows</em>
          </h1>

          {/* Moved from Homepage #features replacing subtitle + CTA buttons */}
          <div className="mt-8">
            <LiveEngineShowcase />
          </div>
        </div>
      </section>

      <div className="max-w-[1260px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INDUSTRY_CASES.map((ind) => (
          <article
            key={ind.id}
            id={ind.id}
            className="rounded-2xl border border-[#171715] bg-[#fffdf8] overflow-hidden flex flex-col justify-between scroll-mt-24"
          >
            <div>
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#171715] bg-[#e7e1d4]">
                <img
                  src={ind.image}
                  alt={ind.name}
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 pb-0">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#615e57]">
                {ind.examples}
              </span>
              <h2 className="text-[22px] font-bold tracking-[-0.02em] mt-1 mb-3">{ind.name}</h2>
              <ul className="space-y-2 m-0 p-0 list-none">
                {ind.verifiedWorkflows.map((w) => (
                  <li key={w} className="flex items-start gap-2.5 text-[13.5px] leading-[1.45]">
                    <CheckCircle2 className="w-4 h-4 text-[#00ad68] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-xl border border-dashed border-[#171715]/35 bg-[#ffe79c]/35 px-3.5 py-2.5 text-[12px] text-[#171715]/85">
                <b>Boundary:</b> {ind.caveat}
              </p>
              </div>
            </div>
            <div className="p-6 pt-5 flex flex-wrap items-center gap-4">
              <Link
                href={`/industries/${ind.id}`}
                className="inline-flex items-center gap-1.5 text-[13px] font-bold underline underline-offset-4 w-fit"
              >
                Explore {ind.name} <PixelArrow size={10} />
              </Link>
              <Link
                href="/download"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#615e57] hover:text-[#171715]"
              >
                Download OFFLINE v0.1.0
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Conditional Roadmap Note for Restaurant */}
      <div className="mt-10 rounded-2xl border border-[#171715] bg-[#ffe79c]/45 p-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] px-2.5 py-0.5 rounded-full border border-[#171715] bg-[#fffdf8]">
          CONDITIONAL ROADMAP · NOT LIVE
        </span>
        <h2 className="text-[20px] font-bold mt-3 mb-2">Restaurant &amp; Kitchen Options (Future Pilot Scope)</h2>
        <p className="text-[14px] text-[#171715]/85 m-0 leading-[1.5]">
          Table/floor management, dine-in/takeaway split bills, kitchen tickets/display, and optional recipe stock are conditional roadmap options—not a separate edition and not included in ordinary food retail billing today.
        </p>
      </div>
      </div>
    </div>
  );
}
