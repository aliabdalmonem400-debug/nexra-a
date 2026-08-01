import type { MetadataRoute } from "next";
import { servicesMeta } from "@/lib/data/services-meta";
import { solutionsMeta } from "@/lib/data/solutions-meta";
import { locales } from "@/lib/i18n/config";

const siteUrl = "https://www.nexra.ai";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/solutions",
    "/about",
    "/case-studies",
    "/blog",
    "/contact",
    "/book-a-strategy-call",
    "/privacy-policy",
    "/terms-of-service",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${siteUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: route === "" ? 1 : 0.8,
      });
    }
    for (const s of servicesMeta) {
      entries.push({
        url: `${siteUrl}/${locale}/services/${s.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
    for (const s of solutionsMeta) {
      entries.push({
        url: `${siteUrl}/${locale}/solutions/${s.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
