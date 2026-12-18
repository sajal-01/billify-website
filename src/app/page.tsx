import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
  description:
    "Create GST invoices, run counter POS, track godown stock, and balance books offline-first. Use Billify OFFLINE today or join the CLOUD waitlist.",
});
import { AudienceMarqueeSection } from "@/components/AudienceMarqueeSection";
import { WorkflowTheatre } from "@/components/WorkflowTheatre";
import { ModulesRail } from "@/components/ModulesRail";
import { IndustriesScrollSection } from "@/components/IndustriesScrollSection";
import { WallySpotlightSection } from "@/components/WallySpotlightSection";
import { EditionsSection } from "@/components/EditionsSection";
import { TrustFlapGrid } from "@/components/TrustFlapGrid";
import { FaqAndClosing } from "@/components/FaqAndClosing";
import { FAQ_ITEMS } from "@/data/billify";

export default function HomePage() {
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Billify",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows (Desktop baseline), Android (Planned)",
    softwareVersion: "0.1.0",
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
        href="/assets/editorial/hero-workspace.jpg"
        as="image"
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
      <AudienceMarqueeSection />
      <WorkflowTheatre />
      <ModulesRail />
      <IndustriesScrollSection />
      <WallySpotlightSection />
      <EditionsSection />
      <TrustFlapGrid />
      <FaqAndClosing />
    </>
  );
}
