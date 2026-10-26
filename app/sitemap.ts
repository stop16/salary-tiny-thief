import type { MetadataRoute } from "next";
import { SITE_URL, pages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...pages.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: new Date(page.published),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
