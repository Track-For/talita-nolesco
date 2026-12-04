import type { MetadataRoute } from "next";
import { allowIndexing, homeUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing || !homeUrl) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
    ],
    sitemap: `${homeUrl}sitemap.xml`,
  };
}
