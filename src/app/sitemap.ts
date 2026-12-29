import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import { mainNav } from "@/config/site";
import { getSiteUrl } from "@/lib/seo";

/**
 * Prerendered sitemap: `use cache` keeps it static while cacheComponents is
 * enabled (see next.config.ts).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const base = getSiteUrl();

  return mainNav.map((item) => ({
    url: item.href === "/" ? base : `${base}${item.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.7,
  }));
}
