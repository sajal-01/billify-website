import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { FEATURE_MODULES } from "@/data/billify";
import { buildPageMetadata } from "@/lib/seo";
import { FEATURE_VISUALS } from "@/data/featureVisuals";
import { SubpageShell } from "@/components/SubpageShell";
import { FeatureDetailAnimatedClient } from "@/components/FeatureDetailAnimatedClient";
import { PixelArrow } from "@/components/PixelIcons";

export function generateStaticParams() {
  return FEATURE_MODULES.filter((m) => m.slug !== "wally").map((mod) => ({
    slug: mod.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mod = FEATURE_MODULES.find((m) => m.slug === slug);
  if (!mod) return {};
  return buildPageMetadata({
    title: mod.seoTitle.replace(" | Billify", ""),
    description: mod.seoDescription,
    path: `/features/${slug}`,
  });
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const modIdx = FEATURE_MODULES.findIndex((m) => m.slug === slug);
  const mod = modIdx >= 0 ? FEATURE_MODULES[modIdx] : undefined;
  if (!mod) notFound();

  const visual = FEATURE_VISUALS[mod.slug] ?? FEATURE_VISUALS["gst-billing"];
  const nextMod = FEATURE_MODULES[(modIdx + 1) % FEATURE_MODULES.length];

  return (
    <SubpageShell
      eyebrow={`MODULE ${mod.code}`}
      title={mod.title}
      emphasis={visual.italicOutcome}
      subtitle={mod.summary}
      badge={`${mod.status} · Desktop Baseline`}
      accent={mod.accent}
    >
      <div className="space-y-8">
        {/* Interactive Visual Hero + 3-Step Animated Pipeline */}
        <FeatureDetailAnimatedClient
          title={mod.title}
          summary={mod.summary}
          visual={visual}
        />

        {/* Rich Scannable Specs Grid with Highlights, Bolding & Permanent Shadows */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
          <div className="rounded-[22px] border-2 border-[#171715] bg-[#fffdf8] p-6 md:p-8 shadow-[5px_5px_0_#171715]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] m-0">
                Implemented workflows in{" "}
                <mark
                  className="px-1.5 rounded bg-transparent text-[#171715]"
                  style={{
                    background: `linear-gradient(180deg, transparent 52%, ${visual.highlightHex} 52% 94%, transparent 94%)`,
                  }}
                >
                  baseline e08682d
                </mark>
              </h2>
              <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#171715] bg-[#b7e8d0]">
                VERIFIED LOCAL ENGINE
              </span>
            </div>

            <ul className="space-y-3.5 m-0 p-0 list-none">
              {mod.highlights.map((item) => {
                const colonIdx = item.indexOf(":");
                const prefix = colonIdx > 0 && colonIdx < 48 ? item.slice(0, colonIdx + 1) : null;
                const rest = prefix ? item.slice(colonIdx + 1) : item;
                return (
                  <li
                    key={item}
                    className="rounded-xl border border-[#171715]/15 bg-[#f3efe6]/55 px-4 py-3 flex items-start gap-3 text-[14.5px] leading-[1.52]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00ad68] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      {prefix ? (
                        <>
                          <strong className="text-[#171715] font-bold">{prefix}</strong>
                          {rest}
                        </>
                      ) : (
                        item
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid gap-6">
            <div className="order-last lg:order-none rounded-[22px] border-2 border-[#171715] bg-[#ffe79c] p-6 shadow-[5px_5px_0_#171715]">
              <h2 className="text-[17px] font-bold flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4" aria-hidden="true" /> Scope &amp; current limits
              </h2>
              <ul className="space-y-2.5 text-[13.5px] leading-[1.5] m-0 pl-4">
                {mod.caveats.map((c) => (
                  <li key={c}>
                    <em className="not-italic font-medium text-[#171715]">{c}</em>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border-2 border-[#171715] bg-[#cdebfa] p-6 shadow-[5px_5px_0_#171715]">
              <h2 className="text-[17px] font-bold flex items-start gap-2 mb-3 text-left">
                <Sparkles className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <span className="block leading-tight">Planned roadmap</span>
                  <em className="block font-serif italic font-normal text-[14.5px] text-[#171715]/80 mt-0.5 leading-snug">
                    (future sign-off)
                  </em>
                </span>
              </h2>
              <ul className="space-y-2 text-[13.5px] leading-[1.5] m-0 pl-4">
                {mod.roadmap.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border-2 border-[#171715] bg-[#fffdf8] p-5 shadow-[5px_5px_0_#171715] flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase text-[#615e57] block">
                  NEXT MODULE ({nextMod.code})
                </span>
                <strong className="text-[15px] text-[#171715]">{nextMod.title}</strong>
              </div>
              <Link
                href={nextMod.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none border border-[#171715] bg-[#171715] text-[#fffdf8] text-[13px] font-bold shrink-0 hover:bg-[#00ad68] hover:text-[#171715] transition-colors"
              >
                Explore {nextMod.shortTitle} <PixelArrow size={10} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SubpageShell>
  );
}
