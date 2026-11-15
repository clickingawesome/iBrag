import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, sortedPosts } from "@/content/posts";
import { Breadcrumbs, ButtonLink } from "@/components/ui";
import { AuthorBox, CtaBand, PostCard } from "@/components/sections";
import { Markdown, headings } from "@/components/Markdown";
import { ShareButtons } from "@/components/ShareButtons";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const meta = pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, type: "article" });
  return {
    ...meta,
    authors: [{ name: site.founders[p.author].name, url: absoluteUrl("/about") }],
    openGraph: { ...meta.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated ?? p.date, authors: [site.founders[p.author].name] },
  };
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const author = site.founders[p.author];
  const url = absoluteUrl(`/blog/${p.slug}`);
  const toc = headings(p.body);
  const more = sortedPosts.filter((x) => x.slug !== p.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    image: [absoluteUrl(p.image), absoluteUrl(`/blog/${p.slug}/opengraph-image`)],
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    author: { "@type": "Person", "@id": absoluteUrl(`/about#${p.author === "nicole" ? "nicole-irmo" : "nick-irmo"}`), name: author.name, jobTitle: author.short },
    publisher: { "@id": absoluteUrl("/#organization") },
    mainEntityOfPage: url,
    articleSection: p.category,
    abstract: p.shortAnswer,
  };

  return (
    <>
      <JsonLd
        data={[
          articleSchema,
          faqSchema(p.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: p.title, path: `/blog/${p.slug}` },
          ]),
        ]}
      />
      <article>
        <header className="bg-cream">
          <div className="container-page max-w-4xl py-12 sm:py-16">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: p.category }]} />
            <p className="eyebrow">{p.category}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.1] text-balance sm:text-5xl">{p.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{p.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <Link href={`/about#${p.author === "nicole" ? "nicole-irmo" : "nick-irmo"}`} className="font-semibold text-ink hover:underline">
                {author.name}
              </Link>
              <span aria-hidden="true">·</span>
              <span>{author.short}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{p.readMinutes} min read</span>
            </div>
          </div>
        </header>

        <div className="container-page max-w-5xl">
          <div className="relative -mb-4 aspect-[16/9] overflow-hidden rounded-[2rem] shadow-soft">
            <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 1024px) 960px, 100vw" className="object-cover" priority />
          </div>
        </div>

        <div className="container-page grid max-w-5xl gap-10 py-14 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 space-y-6">
              <nav aria-label="On this page">
                <p className="text-sm font-semibold">On this page</p>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="hover:text-ink">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
          <div className="lg:col-span-9">
            <div className="mb-10 rounded-3xl bg-sage-soft p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-sage-deep">The short answer</p>
              <p className="mt-2 text-lg leading-relaxed text-ink">{p.shortAnswer}</p>
            </div>
            <Markdown source={p.body} />

            <div className="mt-12 rounded-3xl bg-white p-6 ring-1 ring-line">
              <ShareButtons url={url} title={p.title} label="Share this article" />
            </div>

            <section className="mt-12">
              <h2 className="mb-5 text-2xl font-semibold">Quick questions</h2>
              <FaqList items={p.faqs} />
            </section>

            <div className="mt-12">
              <AuthorBox who={p.author} />
            </div>

            <div className="mt-12 flex flex-col items-start gap-4 rounded-3xl bg-ink p-8 text-cream sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-2xl font-semibold">Want the hiring manager&apos;s view on your resume?</p>
                <p className="mt-1 text-cream/75">Score it against a real job description with Rubric Match.</p>
              </div>
              <ButtonLink href="/pricing" variant="light">
                See plans
              </ButtonLink>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-3xl font-semibold">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <PostCard key={m.slug} post={m} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
