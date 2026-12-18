import { FEATURE_MODULES } from "@/data/billify";
import { FeaturesShowcaseClient } from "@/components/FeaturesShowcaseClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Features",
  description:
    "Explore Billify's 6 core desktop modules: GST billing, counter POS, godown inventory, double-entry accounting, GST reconciliation, and Wally.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <div className="bg-[#f3efe6] text-[#171715]">
      <div className="max-w-[1260px] mx-auto px-5 md:px-[clamp(22px,5vw,80px)] pt-8 md:pt-12 pb-12 md:pb-16">
        <FeaturesShowcaseClient />

        {/* Server-rendered crawlable feature summary links for SEO */}
        <nav
          aria-label="Feature specification directory"
          className="mt-10 rounded-2xl border border-[#171715]/25 bg-[#fffdf8] p-5 flex flex-wrap items-center justify-between gap-3"
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#615e57]">
            DEEP SPECIFICATION PAGES:
          </span>
          <div className="flex flex-wrap gap-3 text-[13px] font-bold underline underline-offset-4">
            {FEATURE_MODULES.map((m) => (
              <a key={m.slug} href={m.href}>
                {m.code} {m.title}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
