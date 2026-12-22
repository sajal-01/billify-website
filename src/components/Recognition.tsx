import { ArrowUpRight, GitBranch, Star } from "lucide-react";
import { publishedItems, recognition, repository } from "@/data/recognition";

async function getStars(): Promise<number | null> {
  try {
    const response = await fetch("https://api.github.com/repos/sajal-01/billify", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return null;
    const { stargazers_count: count } = await response.json();
    return Number.isSafeInteger(count) && count >= 0 ? count : null;
  } catch {
    return null;
  }
}

const linkStyle = "inline-flex items-center gap-2 min-h-11 text-sm font-semibold hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";

export async function Recognition() {
  const stars = await getStars();
  const items = publishedItems(recognition);
  return (
    <div className="bg-[#fffdf8] text-[#171715] dark:bg-[#171715] dark:text-[#fffdf8] px-5 md:px-[clamp(22px,5vw,80px)]">
      <div className="max-w-[1160px] mx-auto">
        {(["award", "launch", "review"] as const).map(kind => {
          const group = items.filter(item => item.kind === kind);
          if (!group.length) return null;
          const heading = { award: "Awards & recognition", launch: "Launches", review: "Customer reviews" }[kind];
          return (
            <section key={kind} aria-label={heading} className="border-b border-current/20 py-6">
              <h2 className="text-xl font-semibold tracking-tight mb-3">{heading}</h2>
              <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
                {group.map(({ issuer, title, period, url, image }) => (
                  <li key={url + title} className="max-w-full">
                    <a href={url} className={linkStyle}>
                      {image && <img {...image} alt="" loading="lazy" className="max-h-20 w-auto max-w-28 object-contain" />}
                      <span>{issuer} · {title}{period && " · " + period}</span>
                      <ArrowUpRight size={16} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <nav aria-label="Project activity" className="flex flex-wrap items-center gap-x-7 gap-y-1 py-4">
          <a href={repository} className={linkStyle + " mr-auto"}>
            <GitBranch size={18} aria-hidden /> Gintee on GitHub
          </a>
          <a href={repository + "/stargazers"} className={linkStyle}>
            <Star size={16} fill="#ffc51b" aria-hidden />
            {stars === null ? "Stargazers" : stars + (stars === 1 ? " star" : " stars")}
          </a>
          <a href={repository + "/actions/workflows/ci.yml"} className={linkStyle}>Build checks <ArrowUpRight size={16} aria-hidden /></a>
          <a href={repository + "/releases"} className={linkStyle}>Releases <ArrowUpRight size={16} aria-hidden /></a>
        </nav>
      </div>
    </div>
  );
}
