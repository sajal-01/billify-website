import { parseStableRelease, RELEASE_API_URL, type StableRelease } from "./releases";

export async function getLatestRelease(): Promise<StableRelease | null> {
  try {
    const response = await fetch(RELEASE_API_URL, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    return parseStableRelease(await response.json());
  } catch {
    // Keep the site usable if GitHub is down, rate-limited, or unreachable.
    return null;
  }
}
