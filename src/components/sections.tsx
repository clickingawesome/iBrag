import Image from "next/image";
import Link from "next/link";
import { tiers, promises } from "@/content/pricing";
import { features, stages } from "@/content/features";
import type { Post } from "@/content/posts";
import { site } from "@/lib/site";
import { Arrow, ButtonLink, Check } from "./ui";
import { SparkRays } from "./Logo";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {tiers.map((t) => (
        <div
          key={t.id}
          className={`relative flex flex-col rounded-2xl p-7 sm:p-8 ${
            t.popular ? "bg-white shadow-lift ring-2 ring-teal lg:-mt-4 lg:mb-[-1rem]" : "bg-white ring-1 ring-line shadow-soft"
          }`}
        >
          {t.popular ? (
            <span className="absolute -top-3 left-7 rounded-full bg-citron px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-petrol">
              Most popular
            </span>
          ) : null}
          <h3 className="font-sans text-xs font-extrabold uppercase tracking-[0.13em] text-teal-deep">{t.name}</h3>
          <p className={`mt-2 text-sm text-muted`}>{t.for}</p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="font-sans text-5xl font-extrabold tracking-tight tabular-nums">${t.price}</span>
            <span className={`text-sm text-muted`}>one-time</span>
          </p>
          <p className={`mt-1 text-sm font-medium text-teal-deep`}>{t.membership}</p>
          {!compact ? (
            <ul className="mt-6 space-y-3 text-sm">
              {t.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  {h.endsWith(":") ? (
                    <span className="font-semibold">{h}</span>
                  ) : (
                    <>
                      <Check className="text-teal" />
                      <span>{h}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          ) : null}
          {t.addOn && !compact ? (
            <p className={`mt-5 rounded-2xl px-4 py-3 text-sm bg-ice`}>{t.addOn}</p>
          ) : null}
          <div className="mt-auto pt-8">
            <ButtonLink href={`/login?plan=${t.id}`} variant={t.popular ? "primary" : "outline"} className="w-full">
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
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-petrol-soft">
      {promises.map((p) => (
        <li key={p} className="flex items-center gap-2">
          <Check className="text-teal" />
          {p}
        </li>
      ))}
    </ul>
  );
}

export function PostCard({ post }: { post: Post }) {
  const author = site.founders[post.author];
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow hover:shadow-soft">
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
          <div key={s.name} className="rounded-2xl bg-white p-6 ring-1 ring-line">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-citron-soft font-display text-lg font-semibold text-teal-deep">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold">{s.name}</h3>
            </div>
            <p className="mt-2 text-sm text-muted">{s.line}</p>
            <ul className="mt-4 space-y-2">
              {items.map((f) => (
                <li key={f.slug}>
                  <Link href={`/features/${f.slug}`} className="group flex items-center justify-between gap-3 rounded-xl bg-snow px-3.5 py-2.5 text-sm font-medium hover:bg-ice">
                    {f.name}
                    <Arrow className="text-muted group-hover:text-petrol" />
                  </Link>
                </li>
              ))}
              {s.name === "Know" ? (
                <li>
                  <Link href="/quizzes" className="group flex items-center justify-between gap-3 rounded-xl bg-snow px-3.5 py-2.5 text-sm font-medium hover:bg-ice">
                    Free quizzes
                    <Arrow className="text-muted group-hover:text-petrol" />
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
  body = "Build a stronger career story with practical tools, real hiring-manager insight, and guidance for whatever comes next.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-snow py-16 sm:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-petrol px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          {/* Horizon: teal hill and citron sun-rise sweep */}
          <svg aria-hidden="true" viewBox="0 0 1200 320" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
            <path d="M0 320V214c120-70 250-78 372-34 60 22 96 60 128 140z" fill="var(--color-teal)" opacity=".55" />
            <path d="M1200 320V150c-150 20-262 84-330 170z" fill="var(--color-teal)" opacity=".7" />
            <path d="M1200 320V232c-96 12-170 44-222 88z" fill="var(--color-citron)" />
          </svg>
          <h2 className="relative mx-auto inline-block max-w-3xl text-3xl font-semibold text-balance sm:text-[2.75rem] sm:leading-[1.1]">
            {title}
            <SparkRays className="pointer-events-none absolute -right-9 -top-6 hidden h-9 w-10 text-citron sm:block" />
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg text-white/85">{body}</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/pricing" size="lg">
              Build your Brag Sheet <Arrow />
            </ButtonLink>
            <ButtonLink href="/quizzes/interview-ready" variant="light" size="lg">
              Take the free quiz <Arrow />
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
    <aside className="flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-line">
      <Image src={f.photo} alt={`Portrait of ${f.name}`} width={72} height={72} className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-1 ring-line" />
      <div>
        <p className="font-semibold">
          <Link href={`/about#${id}`} className="hover:underline">
            {f.name}
          </Link>
        </p>
        <p className="text-sm text-teal-deep">{f.role}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{f.bio}</p>
      </div>
    </aside>
  );
}
