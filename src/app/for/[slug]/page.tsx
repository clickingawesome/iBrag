import Link from "next/link";
import { notFound } from "next/navigation";
import { audiences, getAudience } from "@/content/audiences";
import { getFeature } from "@/content/features";
import { tiers } from "@/content/pricing";
import { Breadcrumbs, ButtonLink, Section, Arrow } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export function generateStaticParams() {
  return audiences.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/for/[slug]">) {
  const { slug } = await params;
  const a = getAudience(slug);
  if (!a) return {};
  return pageMeta({ title: `iBrag for ${a.name.toLowerCase()}: ${a.headline}`, description: a.empathy.slice(0, 155), path: `/for/${a.slug}` });
}

export default async function AudiencePage({ params }: PageProps<"/for/[slug]">) {
  const { slug } = await params;
  const a = getAudience(slug);
  if (!a) notFound();
  const tier = tiers.find((t) => t.name === a.recommended)!;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: a.name, path: `/for/${a.slug}` },
        ])}
      />
      <section className="bg-snow">
        <div className="container-page py-14 sm:py-20">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Who it's for" }, { name: a.name }]} />
          <p className="eyebrow">For {a.name.toLowerCase()}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-[1.08] text-balance sm:text-6xl">{a.headline}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted text-pretty">{a.empathy}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/login?plan=${tier.id}`} size="lg">
              Start with {tier.name} · ${tier.price}
            </ButtonLink>
            <ButtonLink href="/quizzes/interview-ready" variant="secondary" size="lg">
              Take the free quiz
            </ButtonLink>
          </div>
        </div>
      </section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Sound familiar?</p>
            <ul className="mt-4 space-y-3">
              {a.pains.map((p) => (
                <li key={p} className="rounded-2xl bg-snow px-4 py-3 ring-1 ring-line">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <p className="eyebrow">How we help</p>
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              {a.howWeHelp.map((h) => (
                <div key={h.title} className="rounded-2xl bg-ice p-6">
                  <h2 className="text-xl font-semibold">{h.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-petrol-soft">{h.body}</p>
                </div>
              ))}
            </div>
            <p className="eyebrow mt-12">The tools you&apos;ll use most</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {a.featureSlugs.map((s) => {
                const f = getFeature(s)!;
                return (
                  <Link key={s} href={`/features/${s}`} className="group rounded-2xl bg-white p-5 ring-1 ring-line hover:shadow-soft">
                    <p className="flex items-center gap-2 font-semibold">
                      {f.name} <Arrow className="text-muted group-hover:text-petrol" />
                    </p>
                    <p className="mt-1 text-sm text-muted">{f.short}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sage">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Where most {a.name.toLowerCase()} start</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            {tier.name} · ${tier.price}
          </h2>
          <p className="mt-3 text-muted">
            {tier.for} {tier.membership}.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <ButtonLink href="/pricing" size="lg">
              Compare plans
            </ButtonLink>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
