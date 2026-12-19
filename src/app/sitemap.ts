import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const ROUTES = [
  "",
  "/features",
  "/features/gst-billing",
  "/features/pos",
  "/features/inventory",
  "/features/accounting",
  "/features/gst-reconciliation",
  "/wally",
  "/offline",
  "/download",
  "/industries",
  "/industries/retail",
  "/industries/wholesale",
  "/industries/manufacturing",
  "/industries/contractors",
  "/industries/services",
  "/industries/accountants",
  "/tools",
  "/formats",
  "/gst-guide",
  "/release-notes",
  "/support",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-18");
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/features") ? 0.85 : 0.75,
  }));
}
