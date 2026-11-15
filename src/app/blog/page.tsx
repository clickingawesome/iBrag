import Image from "next/image";
import Link from "next/link";
import { sortedPosts } from "@/content/posts";
import { Section, SectionHeading } from "@/components/ui";
import { CtaBand, PostCard } from "@/components/sections";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "The iBrag blog: straight talk from the hiring side",
  description:
    "Practical, honest career advice from a hiring manager and a marketer: resumes, interviews, networking, remote work, working across generations, raises and more.",
  path: "/blog",
});

export default function BlogIndex() {
  const [featured, ...rest] = sortedPosts;
  const author = site.founders[featured.author];
  return (
    <>
      <Section>
        <SectionHeading
          as="h1"
          eyebrow="Blog"
          title="Straight talk from the hiring side"
          intro="No hustle-culture noise. Just what hiring managers actually look for, and how to show it."
        />
        <article className="mt-12 grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-line lg:grid-cols-2">
          <Link href={`/blog/${featured.slug}`} className="relative block aspect-[16/9] lg:aspect-auto" tabIndex={-1} aria-hidden="true">
            <Image src={featured.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
          </Link>
          <div className="p-8 sm:p-10">
            <p className="eyebrow">Latest · {featured.category}</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight">
              <Link href={`/blog/${featured.slug}`} className="hover:underline hover:underline-offset-4">
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{featured.description}</p>
            <p className="mt-6 text-sm text-muted">
              {author.name} · {featured.readMinutes} min read
            </p>
          </div>
        </article>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
