export const REPOSITORY_URL = "https://github.com/sajal-01/billify";
export const RELEASES_URL = `${REPOSITORY_URL}/releases`;
export const LATEST_RELEASE_URL = `${RELEASES_URL}/latest`;
export const RELEASE_HISTORY_API_URL = "https://api.github.com/repos/sajal-01/billify/releases";
export const RELEASE_API_URL = `${RELEASE_HISTORY_API_URL}/latest`;

export type InstallerPlatform = "windows" | "android";

export interface Installer {
  url: string;
  size: number;
}

export type ReleaseKind = "stable" | "patch" | "debug" | "preview";

export interface PublishedRelease {
  tag: string;
  title: string;
  url: string;
  publishedAt: string | null;
  notes: string;
  kind: ReleaseKind;
  prerelease: boolean;
}

export interface StableRelease extends PublishedRelease {
  installers: Partial<Record<InstallerPlatform, Installer>>;
}

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function identifyRelease(tag: string, title: string, notes: string, prerelease: boolean): ReleaseKind {
  if (/(?:^|[-.])debug(?:[-.]|$)/i.test(tag)) return "debug";
  if (/(?:^|[-.])patch(?:[-.]|$)/i.test(tag)) return "patch";
  const explicit = title.match(/\[(stable|patch|debug)\]/i)?.[1]
    ?? notes.match(/^#{1,3}\s+Details about (stable|patch|debug) release\b/im)?.[1];
  if (explicit) return explicit.toLowerCase() as "stable" | "patch" | "debug";
  return prerelease ? "preview" : "stable";
}

export function parsePublishedRelease(payload: unknown): PublishedRelease | null {
  const release = record(payload);
  const tag = release?.tag_name;
  if (!release || release.draft !== false || typeof release.prerelease !== "boolean" ||
      typeof tag !== "string" || !tag || /\s|\.\./.test(tag) || tag === ".") return null;

  const title = typeof release.name === "string" && release.name.trim() ? release.name.trim() : `Gintee ${tag}`;
  const notes = typeof release.body === "string" ? release.body.trim() : "";
  return {
    tag,
    title,
    url: `${RELEASES_URL}/tag/${encodeURIComponent(tag)}`,
    publishedAt: typeof release.published_at === "string" && Number.isFinite(Date.parse(release.published_at))
      ? release.published_at : null,
    notes,
    kind: identifyRelease(tag, title, notes, release.prerelease),
    prerelease: release.prerelease,
  };
}

export function parseStableRelease(payload: unknown): StableRelease | null {
  const release = record(payload);
  const published = parsePublishedRelease(payload);
  if (!release || !published || published.prerelease || !/^v\d+\.\d+\.\d+$/.test(published.tag)) return null;
  const { tag } = published;

  const version = tag.slice(1);
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const downloadRoot = `${RELEASES_URL}/download/${tag}`;
  const installers: StableRelease["installers"] = {};
  const names = { windows: `Gintee_${version}_x64-setup.exe`, android: `gintee-${version}-android.apk` } as const;
  for (const platform of ["windows", "android"] as const) {
    const name = names[platform];
    const url = `${downloadRoot}/${name}`;
    for (const item of assets) {
      const asset = record(item);
      if (asset?.name === name && asset.state === "uploaded" && asset.browser_download_url === url &&
          typeof asset.size === "number" && Number.isSafeInteger(asset.size) && asset.size > 0) {
        installers[platform] = { url, size: asset.size };
        break;
      }
    }
  }

  return { ...published, installers };
}
