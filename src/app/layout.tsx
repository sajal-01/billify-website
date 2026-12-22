import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WallyFloatingChat } from "@/components/WallyFloatingChat";
import { DEFAULT_OG_IMAGE, OG_IMAGE_ABSOLUTE, SITE_URL } from "@/lib/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3efe6",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gintee | GST Billing, Stock & Accounting India",
    template: "%s | Gintee",
  },
  description:
    "Create GST invoices, run counter POS, track godown stock, and balance books offline-first. Use Gintee OFFLINE today or join the CLOUD waitlist.",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "GST billing software for Windows",
    "offline billing software India",
    "inventory and godown management",
    "POS billing software",
    "GST reconciliation software",
    "IMS V2.0 reconciliation",
    "construction invoice running-account bill",
    "Gintee",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Gintee",
    title: "Gintee | GST Billing, Stock & Accounting India",
    description:
      "Keep billing, stock and books together locally with Gintee OFFLINE, or join the Gintee CLOUD waitlist.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gintee | GST Billing, Stock & Accounting India",
    description:
      "GST billing, counter POS, multi-godown inventory, double-entry books, and Wally assistant in an offline-first workspace.",
    images: [OG_IMAGE_ABSOLUTE],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/128x128@2x.png", sizes: "256x256", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="light scroll-smooth bg-[linear-gradient(180deg,#f3efe6_0%,#f3efe6_48%,#171715_48%,#171715_100%)]"
    >
      <head>
        <link
          rel="preload"
          href="/assets/fonts/Switzer_Variable_Home-s.p.19a56ee0.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/JetBrainsMono_Home-s.fa3f8c8a.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[linear-gradient(180deg,#f3efe6_0%,#f3efe6_48%,#171715_48%,#171715_100%)] text-[#171715] antialiased selection:bg-[#ffc51b] selection:text-[#171715]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#171715] focus:text-[#fffdf8] focus:font-bold"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="bg-[#f3efe6] overflow-x-clip">
          {children}
        </main>
        <SiteFooter />
        <WallyFloatingChat />
      </body>
    </html>
  );
}
