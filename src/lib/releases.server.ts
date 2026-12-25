import {
  parsePublishedRelease,
  parseStableRelease,
  RELEASE_API_URL,
  RELEASE_HISTORY_API_URL,
  type PublishedRelease,
  type StableRelease,
} from "./releases";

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

export async function getReleaseHistory(): Promise<PublishedRelease[] | null> {
  const releases = new Map<string, PublishedRelease>();
  const signal = AbortSignal.timeout(8000);
  try {
    for (let page = 1; ; page++) {
      const response = await fetch(`${RELEASE_HISTORY_API_URL}?per_page=100&page=${page}`, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 300 },
        signal,
      });
      if (!response.ok) return null;
      const payload: unknown = await response.json();
      if (!Array.isArray(payload)) return null;
      for (const item of payload) {
        const release = parsePublishedRelease(item);
        if (release) releases.set(release.tag, release);
      }
      if (!response.headers.get("link")?.includes('rel="next"')) break;
    }
    return [...releases.values()].sort((a, b) =>
      (b.publishedAt ? Date.parse(b.publishedAt) : 0) - (a.publishedAt ? Date.parse(a.publishedAt) : 0),
    );
  } catch {
    return null;
  }
}
