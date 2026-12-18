import { SubpageShell } from "@/components/SubpageShell";
import { CloudExperienceClient } from "@/components/CloudExperienceClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Billify CLOUD (Planned Roadmap)",
  description:
    "Planned connected team workspace across Windows and Android with branch permissions, hosted backups, offline POS reconnect, and gated provider tools.",
  path: "/cloud",
  robots: { index: false, follow: true },
});

export default function CloudPage() {
  return (
    <SubpageShell
      eyebrow="EDITION 02 OF 02 · ROADMAP"
      title="Billify CLOUD"
      emphasis="connected team workspace"
      subtitle="Work in a shared business workspace across approved devices and locations once the connected service launches. Billify CLOUD is currently in roadmap—no live tenant sync or pricing is active yet."
      badge="PLANNED · NOT LIVE TODAY"
      accent="yellow"
    >
      <CloudExperienceClient />
    </SubpageShell>
  );
}
