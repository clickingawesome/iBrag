import type { MetadataRoute } from "next";
import { features } from "@/content/features";
import { audiences } from "@/content/audiences";
import { posts } from "@/content/posts";
import { quizzes } from "@/content/quizzes";
import { absoluteUrl } from "@/lib/site";

const LAST_SITE_UPDATE = "2026-11-15";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/pricing", 0.9, "monthly"],
    ["/how-it-works", 0.8, "monthly"],
    ["/blog", 0.8, "weekly"],
    ["/quizzes", 0.7, "monthly"],
    ["/resources/prompt-guide", 0.7, "monthly"],
    ["/about", 0.7, "monthly"],
    ["/faq", 0.6, "monthly"],
    ["/referrals", 0.5, "monthly"],
    ["/partners", 0.6, "monthly"],
    ["/contact", 0.4, "yearly"],
    ["/privacy", 0.2, "yearly"],
    ["/terms", 0.2, "yearly"],
  ];

  return [
    ...staticPages.map(([path, priority, changeFrequency]) => ({
      url: absoluteUrl(path),
      lastModified: LAST_SITE_UPDATE,
      changeFrequency,
      priority,
    })),
    ...features.map((f) => ({ url: absoluteUrl(`/features/${f.slug}`), lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...audiences.map((a) => ({ url: absoluteUrl(`/for/${a.slug}`), lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...quizzes.map((q) => ({ url: absoluteUrl(`/quizzes/${q.slug}`), lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.updated ?? p.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [absoluteUrl(p.image)],
    })),
  ];
}
