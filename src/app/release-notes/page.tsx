import Link from "next/link";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { RELEASES_URL, type PublishedRelease } from "@/lib/releases";
import { getLatestRelease, getReleaseHistory } from "@/lib/releases.server";
import { buildPageMetadata } from "@/lib/seo";
import styles from "./timeline.module.css";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: "Gintee Release Notes",
  description: "Explore the Gintee release timeline for stable builds, patches, and previews from GitHub.",
  path: "/release-notes",
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });
const badges = {
  stable: { label: "Stable", className: "bg-[#b7e8d0] text-[#164132]" },
  patch: { label: "Patch", className: "bg-[#ffe79c] text-[#473409]" },
  debug: { label: "Debug", className: "bg-[#cdebfa] text-[#173c4c]" },
  preview: { label: "Preview", className: "bg-[#f8cde3] text-[#5c2943]" },
};

function getReleaseBody(release: PublishedRelease) {
  const [firstLine, ...rest] = release.notes.split(/\r?\n/);
  const heading = firstLine.match(/^#\s+(.+)$/)?.[1].trim().toLowerCase();
  const tag = release.tag.toLowerCase();
  if (heading && (heading === release.title.toLowerCase() || heading === `gintee ${tag}` ||
    ["stable", "patch", "debug"].some((kind) => heading === `details about ${kind} release ${tag.replace(/-debug$/, "")}`))) {
    return rest.join("\n").trim();
  }
  return release.notes;
}

function ReleaseEntry({ release, current = false }: { release: PublishedRelease; current?: boolean }) {
  const { label, className } = badges[release.kind];
  const body = getReleaseBody(release);

  return (
    <li className="relative pb-5 last:pb-0">
      <span aria-hidden="true" className={`absolute -left-[29px] top-7 h-3.5 w-3.5 rounded-full border-2 ${current ? "border-[#171715] bg-[#00ad68] ring-4 ring-[#b7e8d0]" : "border-[#615e57] bg-[#f3efe6]"}`} />
      <details open={current || undefined} className={`group rounded-xl border bg-[#fffdf8] ${current ? "border-[#171715] shadow-[3px_3px_0_#171715]" : "border-[#171715]/25"}`}>
        <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006c4d] md:px-6 ${styles.summary}`}>
          <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="break-all text-xl font-bold tracking-tight sm:text-2xl">{release.tag}</span>
            <span className={`rounded-full border border-current/25 px-2.5 py-0.5 text-xs font-semibold ${className}`}>{label}</span>
            {release.publishedAt && <time dateTime={release.publishedAt} className="text-sm text-[#615e57]">{dateFormatter.format(new Date(release.publishedAt))}</time>}
          </span>
          <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-[#615e57] group-open:rotate-180 motion-safe:transition-transform" />
        </summary>
        <div className="border-t border-[#171715]/15 px-4 pb-5 pt-5 md:px-6">
          {release.title !== `Gintee ${release.tag}` && <p className="mb-4 font-semibold">{release.title}</p>}
          {body ? (
            <div className={styles.notes}>
              <Markdown
                skipHtml
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: "h3", h2: "h3", h3: "h4", h4: "h5", h5: "h6",
                  p: ({ children }) => typeof children === "string" && /^(Features|Fixes|Testing notes):$/i.test(children)
                    ? <h3>{children.slice(0, -1)}</h3>
                    : <p>{children}</p>,
                  table: ({ children }) => <div className={styles.tableScroll}><table>{children}</table></div>,
                }}
              >{body}</Markdown>
            </div>
          ) : <p className="text-sm text-[#615e57]">No release notes were published for this build.</p>}
          <a href={release.url} className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold underline underline-offset-4">
            View this release on GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </details>
    </li>
  );
}

export default async function ReleaseNotesPage() {
  const [latest, history] = await Promise.all([getLatestRelease(), getReleaseHistory()]);
  const current = latest ?? history?.find((release) => !release.prerelease && (release.kind === "stable" || release.kind === "patch"));
  const otherBuilds = history?.filter((release) => release.tag !== current?.tag) ?? [];

  return (
    <div className="bg-[#f3efe6] text-[#171715]">
      <section aria-labelledby="releases-title" className="border-b border-[#171715]">
        <div className="mx-auto flex max-w-[1040px] flex-wrap items-end justify-between gap-5 px-5 py-10 sm:px-9 md:py-14">
          <div>
            <h1 id="releases-title" className="m-0 text-balance text-[clamp(40px,6vw,72px)] font-semibold leading-none tracking-[-0.065em]">Release notes</h1>
            <p className="mb-0 mt-4 max-w-[43ch] text-base leading-relaxed text-[#615e57]">See what changed in Gintee, from stable releases to patches and test builds.</p>
          </div>
          <Link href="/download" className="inline-flex min-h-[44px] items-center gap-2 border border-[#171715] bg-[#171715] px-4 text-sm font-bold text-[#fffdf8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006c4d]">
            <Download size={16} aria-hidden="true" /> Download Gintee
          </Link>
        </div>
      </section>
      <div className="mx-auto max-w-[1040px] space-y-9 px-5 py-8 sm:px-9 md:py-12">
        {current && (
          <section aria-labelledby="latest-release-title">
            <h2 id="latest-release-title" className="mb-4 text-xl font-bold tracking-tight">Latest stable build</h2>
            <ol className="ml-2.5 border-l border-[#171715]/30 pl-[21px]"><ReleaseEntry release={current} current /></ol>
          </section>
        )}
        <section aria-labelledby="release-history-title">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h2 id="release-history-title" className="m-0 text-xl font-bold tracking-tight">Release history</h2>
            <a href={RELEASES_URL} className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold underline underline-offset-4">All releases on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          {otherBuilds.length ? (
            <ol className="ml-2.5 border-l border-[#171715]/30 pl-[21px]">
              {otherBuilds.map((release) => <ReleaseEntry key={release.tag} release={release} />)}
            </ol>
          ) : (
            <p className="rounded-xl border border-dashed border-[#171715]/30 px-5 py-4 text-sm text-[#615e57]">
              {history ? "Other published builds will appear here automatically." : "Release history is temporarily unavailable here. Check GitHub for all builds."}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
