import { sortedPosts } from "@/content/posts";
import { absoluteUrl, site } from "@/lib/site";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function GET() {
  const items = sortedPosts
    .map(
      (p) => `<item>
  <title>${esc(p.title)}</title>
  <link>${absoluteUrl(`/blog/${p.slug}`)}</link>
  <guid>${absoluteUrl(`/blog/${p.slug}`)}</guid>
  <pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate>
  <author>${esc(site.email)} (${esc(site.founders[p.author].name)})</author>
  <category>${esc(p.category)}</category>
  <description>${esc(p.description)}</description>
</item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>iBrag blog</title>
  <link>${absoluteUrl("/blog")}</link>
  <description>Straight talk from the hiring side.</description>
  <language>en-us</language>
${items}
</channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
