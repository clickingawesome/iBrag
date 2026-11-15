import Image from "next/image";
import Link from "next/link";
import { tiers, promises } from "@/content/pricing";
import { features, stages } from "@/content/features";
import type { Post } from "@/content/posts";
import { site } from "@/lib/site";
import { Arrow, ButtonLink, Check } from "./ui";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {tiers.map((t) => (
        <div
          key={t.id}
          className={`relative flex flex-col rounded-[2rem] p-7 sm:p-8 ${
            t.popular ? "bg-ink text-cream shadow-lift lg:-mt-4 lg:mb-[-1rem]" : "bg-white ring-1 ring-line"
          }`}
        >
          {t.popular ? (
            <span className="absolute -top-3 left-7 rounded-full bg-coral px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
              Most popular
            </span>
          ) : null}
          <h3 className="text-2xl font-semibold">{t.name}</h3>
          <p className={`mt-2 text-sm ${t.popular ? "text-cream/75" : "text-muted"}`}>{t.for}</p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="font-display text-5xl font-semibold">${t.price}</span>
            <span className={`text-sm ${t.popular ? "text-cream/70" : "text-muted"}`}>one-time</span>
          </p>
          <p className={`mt-1 text-sm font-medium ${t.popular ? "text-coral" : "text-sage-deep"}`}>{t.membership}</p>
          {!compact ? (
            <ul className="mt-6 space-y-3 text-sm">
              {t.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  {h.endsWith(":") ? (
                    <span className="font-semibold">{h}</span>
                  ) : (
                    <>
                      <Check className={t.popular ? "text-ink" : "text-sage-deep"} />
                      <span>{h}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          ) : null}
          {t.addOn && !compact ? (
            <p className={`mt-5 rounded-2xl px-4 py-3 text-sm ${t.popular ? "bg-cream/10" : "bg-sand"}`}>{t.addOn}</p>
          ) : null}
          <div className="mt-auto pt-8">
            <ButtonLink href={`/login?plan=${t.id}`} variant={t.popular ? "light" : "primary"} className="w-full">
              Choose {t.name}
            </ButtonLink>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Promises() {
  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-ink-soft">
      {promises.map((p) => (
        <li key={p} className="flex items-center gap-2">
          <Check className="text-sage-deep" />
          {p}
        </li>
      ))}
    </ul>
  );
}

export function PostCard({ post }: { post: Post }) {
  const author = site.founders[post.author];
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line transition-shadow hover:shadow-soft">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{post.category}</p>
        <h3 className="mt-2 text-xl font-semibold leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:underline hover:underline-offset-4">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{post.description}</p>
        <p className="mt-auto pt-5 text-sm text-muted">
          {author.name} · {post.readMinutes} min read
        </p>
      </div>
    </article>
  );
}

export function StageGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stages.map((s, i) => {
        const items = features.filter((f) => f.stage === s.name);
        return (
          <div key={s.name} className="rounded-3xl bg-white p-6 ring-1 ring-line">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-coral-soft font-display text-lg font-semibold text-coral-deep">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold">{s.name}</h3>
            </div>
            <p className="mt-2 text-sm text-muted">{s.line}</p>
            <ul className="mt-4 space-y-2">
              {items.map((f) => (
                <li key={f.slug}>
                  <Link href={`/features/${f.slug}`} className="group flex items-center justify-between gap-3 rounded-xl bg-cream px-3.5 py-2.5 text-sm font-medium hover:bg-sand">
                    {f.name}
                    <Arrow className="text-muted group-hover:text-ink" />
                  </Link>
                </li>
              ))}
              {s.name === "Know" ? (
                <li>
                  <Link href="/quizzes" className="group flex items-center justify-between gap-3 rounded-xl bg-cream px-3.5 py-2.5 text-sm font-medium hover:bg-sand">
                    Free quizzes
                    <Arrow className="text-muted group-hover:text-ink" />
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function CtaBand({
  title = "You don't have to figure this out alone.",
  body = "Start with a free 2-minute quiz, or pick the plan that fits where you are right now.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-center text-cream sm:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-coral/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-sage/30 blur-3xl" />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-cream/80">{body}</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/quizzes/interview-ready" variant="light" size="lg">
              Take the free quiz
            </ButtonLink>
            <ButtonLink href="/pricing" size="lg" variant="coral">
              See plans from $99
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AuthorBox({ who }: { who: "nicole" | "nick" }) {
  const f = site.founders[who];
  const id = who === "nicole" ? "nicole-irmo" : "nick-irmo";
  return (
    <aside className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-line">
      <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sand font-display text-lg font-semibold text-ink">
        {f.initials}
      </span>
      <div>
        <p className="font-semibold">
          <Link href={`/about#${id}`} className="hover:underline">
            {f.name}
          </Link>
        </p>
        <p className="text-sm text-coral-deep">{f.role}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{f.bio}</p>
      </div>
    </aside>
  );
}
