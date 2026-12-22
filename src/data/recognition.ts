export const repository = "https://github.com/sajal-01/billify";
export const googleFavoritesVerified = false;

export type Recognition = {
  kind: "award" | "review" | "launch";
  issuer: string;
  title: string;
  url: string;
  verified: boolean;
  period?: string;
  expiresOn?: string;
  image?: { src: string; width: number; height: number };
};

export const recognition: Recognition[] = [];

export function publishedItems(items: Recognition[], today = new Date().toISOString().slice(0, 10)) {
  return items.filter(({ verified, issuer, title, url, kind, period, expiresOn }) => {
    if (!verified || !issuer.trim() || !title.trim() || !URL.canParse(url)) return false;
    const link = new URL(url);
    if (link.protocol !== "https:" || link.username || link.password || link.pathname === "/") return false;
    if (kind === "award" && !period?.trim()) return false;
    if (expiresOn === undefined) return true;
    const date = new Date(expiresOn);
    return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === expiresOn && expiresOn >= today;
  });
}
