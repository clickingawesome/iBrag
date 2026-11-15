import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/lib/site";

const privatePaths = ["/dashboard", "/auth/", "/api/", "/login", "/brand-options"];

// Search engines and AI answer engines are explicitly welcome on public pages.
const welcomeBots = [
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: welcomeBots, allow: "/", disallow: privatePaths },
      { userAgent: "*", allow: "/", disallow: privatePaths },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
