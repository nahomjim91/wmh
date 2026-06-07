// app/sitemap.ts
// Next.js generates /sitemap.xml automatically from this file.
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url:              SITE_URL,
      lastModified:     new Date(),
      changeFrequency:  "monthly",
      priority:         1,
    },
    // Add more pages here as the site grows, e.g.:
    // { url: `${SITE_URL}/services`, lastModified: new Date(), priority: 0.8 },
    // { url: `${SITE_URL}/gallery`,  lastModified: new Date(), priority: 0.7 },
  ];
}