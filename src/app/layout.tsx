import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://billify.in"),
  title: {
    default: "Billify | GST Billing, Stock & Accounting India",
    template: "%s | Billify",
  },
  description:
    "Create GST invoices, run counter POS, track godown stock, and balance books offline-first. Use Billify OFFLINE today or join the CLOUD waitlist.",
  alternates: {
    canonical: "/",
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
    "Billify",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Billify",
    title: "Billify | GST Billing, Stock & Accounting India",
    description:
      "Keep billing, stock and books together locally with Billify OFFLINE, or join the Billify CLOUD waitlist.",
    images: [
      {
        url: "/assets/editorial/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Billify — GST Billing, Counter POS, Multi-Godown Inventory & Wally AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Billify | GST Billing, Stock & Accounting India",
    description:
      "GST billing, counter POS, multi-godown inventory, double-entry books, and Wally assistant in an offline-first workspace.",
    images: ["/assets/editorial/og-share.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/128x128@2x.png", sizes: "256x256", type: "image/png" },
    ],
    apple: "/icons/ios/AppIcon-512@2x.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light scroll-smooth">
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
      <body className="min-h-screen bg-[#f3efe6] text-[#171715] antialiased selection:bg-[#ffc51b] selection:text-[#171715]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#171715] focus:text-[#fffdf8] focus:font-bold"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="overflow-x-clip">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
