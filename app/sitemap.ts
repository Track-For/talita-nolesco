import type { MetadataRoute } from "next";
import { allowIndexing, homeUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return allowIndexing && homeUrl ? [{ url: homeUrl }] : [];
}
