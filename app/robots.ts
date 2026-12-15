import type { MetadataRoute } from "next";
import { allowIndexing, homeUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing || !homeUrl) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // Robôs de busca e de resposta das IAs (ChatGPT, Claude, Perplexity, Gemini, Apple).
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "Claude-SearchBot",
          "Claude-User",
          "ClaudeBot",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: `${homeUrl}sitemap.xml`,
  };
}
