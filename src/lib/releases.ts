export const REPOSITORY_URL = "https://github.com/sajal-01/billify";
export const RELEASES_URL = `${REPOSITORY_URL}/releases`;
export const LATEST_RELEASE_URL = `${RELEASES_URL}/latest`;
export const RELEASE_API_URL = "https://api.github.com/repos/sajal-01/billify/releases/latest";

export type InstallerPlatform = "windows" | "android";

export interface Installer {
  url: string;
  size: number;
}

export interface StableRelease {
  tag: string;
  title: string;
  url: string;
  publishedAt: string | null;
  notes: string;
  installers: Partial<Record<InstallerPlatform, Installer>>;
}

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export function parseStableRelease(payload: unknown): StableRelease | null {
  const release = record(payload);
  const tag = release?.tag_name;
  if (!release || release.draft !== false || release.prerelease !== false ||
      typeof tag !== "string" || !/^v\d+\.\d+\.\d+$/.test(tag)) return null;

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

  return {
    tag,
    title: typeof release.name === "string" && release.name.trim() ? release.name : `Gintee ${tag}`,
    url: `${RELEASES_URL}/tag/${tag}`,
    publishedAt: typeof release.published_at === "string" && Number.isFinite(Date.parse(release.published_at))
      ? release.published_at : null,
    notes: typeof release.body === "string" ? release.body.trim() : "",
    installers,
  };
}
