import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { features, getFeature } from "@/content/features";
import { Breadcrumbs, ButtonLink, Check, Section, Arrow } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/features/[slug]">) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) return {};
  return pageMeta({ title: `${f.name}: ${f.headline}`, description: `${f.short} ${f.intro.split(". ")[0]}.`, path: `/features/${f.slug}` });
}

export default async function FeaturePage({ params }: PageProps<"/features/[slug]">) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();
  const related = features.filter((x) => x.stage === f.stage && x.slug !== f.slug).concat(features.filter((x) => x.stage !== f.stage)).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          faqSchema(f.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Product", path: "/how-it-works" },
            { name: f.name, path: `/features/${f.slug}` },
          ]),
        ]}
      />
      <section className="bg-cream">
        <div className="container-page grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Product", href: "/how-it-works" }, { name: f.name }]} />
            <p className="eyebrow">
              {f.stage} · {f.name}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl">{f.headline}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{f.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/pricing" size="lg">
                See plans from $99
              </ButtonLink>
              <ButtonLink href="/quizzes" variant="secondary" size="lg">
                Try a free quiz
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5">
            {f.image ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-soft">
                <Image src={f.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" priority />
              </div>
            ) : (
              <div className="rounded-[2rem] bg-white p-7 ring-1 ring-line">
                <p className="eyebrow text-muted">What you get</p>
                <ul className="mt-4 space-y-3">
                  {f.youGet.map((y) => (
                    <li key={y} className="flex gap-3">
                      <Check className="text-sage-deep" />
                      {y}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">The problem</p>
            <p className="mt-3 font-display text-2xl leading-snug text-ink sm:text-3xl">{f.problem}</p>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">How it works</p>
            <ol className="mt-4 space-y-4">
              {f.steps.map((s, i) => (
                <li key={s} className="flex gap-4 rounded-2xl bg-cream p-5 ring-1 ring-line">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-cream">{i + 1}</span>
                  <span className="leading-relaxed">{s}</span>
                </li>
              ))}
            </ol>
            {f.image ? (
              <div className="mt-8 rounded-2xl bg-sage-soft p-6">
                <p className="font-semibold">What you get</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {f.youGet.map((y) => (
                    <li key={y} className="flex gap-2 text-sm">
                      <Check className="text-sage-deep" />
                      {y}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <p className="mt-6 text-sm text-muted">
              <strong className="text-ink">Which plans include it:</strong> {f.tiers}
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="text-3xl font-semibold lg:col-span-4">Questions about {f.name}</h2>
          <div className="lg:col-span-8">
            <FaqList items={f.faqs} />
          </div>
        </div>
        <div className="mt-16">
          <p className="eyebrow mb-4">Keep exploring</p>
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/features/${r.slug}`} className="group rounded-3xl bg-white p-6 ring-1 ring-line hover:shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{r.stage}</p>
                <p className="mt-1 flex items-center gap-2 text-lg font-semibold">
                  {r.name} <Arrow className="text-muted group-hover:text-ink" />
                </p>
                <p className="mt-1 text-sm text-muted">{r.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
