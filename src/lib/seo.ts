import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://rootmantle.tech"
).replace(/\/$/, "");

export const OG_IMAGE_PATH = "/assets/editorial/gintee-home-hero-og-1200x630.jpg";
export const OG_IMAGE_ABSOLUTE = `${SITE_URL}${OG_IMAGE_PATH}`;

export const DEFAULT_OG_IMAGE = {
  url: OG_IMAGE_ABSOLUTE,
  secureUrl: OG_IMAGE_ABSOLUTE,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Gintee: GST billing, stock and books in one offline-first workspace, shown beside a laptop and receipt printer",
};

interface PageMetaOptions {
  title?: string;
  description: string;
  path: string;
  robots?: Metadata["robots"];
}

/**
 * Builds complete Next.js page metadata using absolute `SITE_URL` (`rootmantle.tech`)
 * so WhatsApp, X, LinkedIn, and crawlers always resolve `og:image` directly on-origin.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  robots,
}: PageMetaOptions): Metadata {
  const fullTitle = title
    ? `${title} | Gintee`
    : "Gintee | GST Billing, Stock & Accounting India";

  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: canonicalUrl },
    ...(robots ? { robots } : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Gintee",
      url: canonicalUrl,
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
