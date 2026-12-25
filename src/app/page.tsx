import Link from "next/link";
import { getLatestRelease } from "@/lib/releases.server";
import { HeroSection } from "@/components/HeroSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
  description:
    "Create GST invoices, run counter POS, track godown stock, and balance books offline-first. Use Gintee OFFLINE today or join the CLOUD waitlist.",
});
import { AudienceMarqueeSection } from "@/components/AudienceMarqueeSection";
import { ModulesRail } from "@/components/ModulesRail";
import { WallySpotlightSection } from "@/components/WallySpotlightSection";
import { EditionsSection } from "@/components/EditionsSection";
import { FaqAndClosing } from "@/components/FaqAndClosing";
import { FAQ_ITEMS } from "@/data/gintee";

export const revalidate = 300;

export default async function HomePage() {
  const release = await getLatestRelease();
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Gintee",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows x64, Android ARM64",
    ...(release && { softwareVersion: release.tag.slice(1) }),
    description:
      "GST billing, inventory, counter POS, double-entry accounting, and GST working report preparation for Indian small and medium businesses, with in-app assistant Wally.",
    featureList: [
      "GST and non-GST sales invoices, quotations, pro forma, sales orders, delivery challans, construction running-account bills",
      "Keyboard-first counter POS with barcode wedge scanning and split tenders",
      "Multi-godown inventory, batch/expiry FEFO, serial/IMEI tracking, and single-level BOM production",
      "Double-entry accounting, Day Book, Trial Balance, Profit & Loss, Balance Sheet, CSV/XLSX bank matching",
      "GSTR-1 V2.2 section CSVs, GSTR-3B working tables, IMS V2.0 JSON reconciliation, NIC JSON export",
      "Wally in-app assistant for read lookups and human-confirmed drafts",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <link
        rel="preload"
        href="/assets/editorial/hero-desktop-fade.jpg"
        as="image"
        media="(min-width: 1024px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        href="/assets/editorial/hero-mobile-fade.jpg"
        as="image"
        media="(max-width: 1023px)"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      {release && (
        <aside aria-label="Latest stable release" className="border-y border-[#171715] bg-[#b7e8d0] px-5 py-3 text-[#171715]">
          <div className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            <strong>Latest stable release: {release.tag}</strong>
            <Link href="/release-notes" className="inline-flex min-h-[44px] items-center font-bold underline underline-offset-4">Read release notes</Link>
            <Link href="/download" className="inline-flex min-h-[44px] items-center font-bold underline underline-offset-4">Get the installer</Link>
          </div>
        </aside>
      )}
      <AudienceMarqueeSection />
      <ModulesRail />
      <WallySpotlightSection />
      <EditionsSection />
      <FaqAndClosing />
    </>
  );
}
