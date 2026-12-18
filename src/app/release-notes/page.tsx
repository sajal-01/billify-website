import { MILESTONES } from "@/data/billify";
import { SubpageShell } from "@/components/SubpageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Release Notes & Baseline Status",
  description:
    "Committed milestones and test baseline at e08682d (v0.1.0), covering P01–P13, B03–B15, G01, IMS V2.0, and GSTR-1 V2.2.",
  path: "/release-notes",
});

export default function ReleaseNotesPage() {
  return (
    <SubpageShell
      eyebrow="RELEASE STATUS"
      title="Baseline v0.1.0"
      emphasis="(commit e08682d)"
      subtitle="Snapshot date: 18 December 2026. This summarises the committed desktop baseline and milestone audits—distinct from unverified working-tree branches or future commercial releases."
      badge="468 BASELINE TESTS PASSED"
      accent="green"
    >
      <div className="grid gap-4">
        {MILESTONES.map((m) => (
          <article
            key={m.code}
            className="rounded-2xl border border-[#171715] bg-[#fffdf8] p-5 grid grid-cols-1 md:grid-cols-[140px_1fr] gap-3 items-baseline"
          >
            <span className="font-pixel text-[18px] text-[#006c4d]">{m.code}</span>
            <div>
              <h2 className="text-[18px] font-bold m-0">{m.title}</h2>
              <p className="text-[14px] text-[#615e57] mt-1 m-0 leading-[1.48]">{m.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </SubpageShell>
  );
}
