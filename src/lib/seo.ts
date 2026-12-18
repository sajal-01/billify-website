import type { Metadata } from "next";

export const OG_IMAGE_ASSET = "/assets/editorial/og-share.jpg";

export const DEFAULT_OG_IMAGE = {
  url: OG_IMAGE_ASSET,
  width: 1200,
  height: 630,
  alt: "Billify — GST Billing, Counter POS, Multi-Godown Inventory & Wally AI",
};

interface PageMetaOptions {
  title?: string;
  description: string;
  path: string;
  robots?: Metadata["robots"];
}

/**
 * Builds complete Next.js page metadata with canonical URL and full Open Graph /
 * Twitter social card fields so child routes never wipe parent `openGraph.images`.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  robots,
}: PageMetaOptions): Metadata {
  const fullTitle = title
    ? `${title} | Billify`
    : "Billify | GST Billing, Stock & Accounting India";

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    ...(robots ? { robots } : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Billify",
      url: path,
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE_ASSET],
    },
  };
}
