import type { MetadataRoute } from "next";
import { allowIndexing, homeUrl, siteUpdatedAt } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing || !homeUrl) return [];

  return [
    {
      url: homeUrl,
      lastModified: siteUpdatedAt,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        new URL("images/optimized/talita-sorrindo.webp", homeUrl).href,
        new URL("images/optimized/talita-na-cadeira.webp", homeUrl).href,
        new URL("images/optimized/talita-pensante.webp", homeUrl).href,
      ],
    },
  ];
}
