import { SubpageShell } from "@/components/SubpageShell";
import { LATEST_RELEASE_URL } from "@/lib/releases";
import { getLatestRelease } from "@/lib/releases.server";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: "Gintee Release Notes",
  description: "Read the latest stable Gintee release notes from the official GitHub repository.",
  path: "/release-notes",
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });

export default async function ReleaseNotesPage() {
  const release = await getLatestRelease();
  return (
    <SubpageShell
      eyebrow="RELEASE NOTES"
      title={release?.title ?? "Gintee releases"}
      subtitle="Stable release notes are synced from the official GitHub repository."
      badge={release ? `${release.tag} · Stable` : undefined}
      accent="green"
    >
      <article className="space-y-4 rounded-2xl border border-[#171715] bg-[#fffdf8] p-5 md:p-8">
        <h2 className="m-0 text-xl font-bold">What changed</h2>
        {release?.publishedAt && <time dateTime={release.publishedAt} className="block text-sm text-[#615e57]">{dateFormatter.format(new Date(release.publishedAt))}</time>}
        {release ? (
          <div className="max-w-prose whitespace-pre-wrap break-words text-sm leading-relaxed text-[#615e57]">
            {release.notes || "This release has no notes on GitHub."}
          </div>
        ) : <p className="text-sm text-[#615e57]">The latest release is unavailable here. You can still check GitHub directly.</p>}
        <a href={release?.url ?? LATEST_RELEASE_URL} className="inline-flex min-h-[44px] items-center font-bold underline underline-offset-4">View release on GitHub</a>
      </article>
    </SubpageShell>
  );
}
