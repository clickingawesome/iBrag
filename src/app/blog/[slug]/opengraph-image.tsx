import { getPost, posts } from "@/content/posts";
import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = "iBrag blog article";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  const author = p ? site.founders[p.author] : null;
  return ogImage({
    eyebrow: p?.category ?? "iBrag blog",
    title: p?.title ?? "Straight talk from the hiring side",
    byline: author ? `${author.name} · ${author.short}` : undefined,
  });
}
