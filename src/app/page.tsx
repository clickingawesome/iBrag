import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Section, SectionHeading, Check, Arrow } from "@/components/ui";
import { CtaBand, PostCard, PricingCards, Promises } from "@/components/sections";
import { FoundersStrip, HeroDashboard, Icon, IconTile, MiniVisual, PathIllustration, SparkHeading, Squiggle, type IconName } from "@/components/brand";
import { SparkRays } from "@/components/Logo";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { sortedPosts } from "@/content/posts";
import { faqs } from "@/content/faqs";
import { membership } from "@/content/pricing";
import { site } from "@/lib/site";
import { faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "iBrag | You earned it. Say it well.",
  description:
    "Job hunting is hard. iBrag is the career platform built from the hiring side of the desk: rubric-matched resumes, proof-backed accomplishments, predicted interview questions and a personal brand people can find.",
  path: "/",
});

const proofTools: { icon: IconName; name: string; line: string; href: string }[] = [
  { icon: "target", name: "Rubric Match", line: "Line your experience up with what the role actually values.", href: "/features/rubric-match" },
  { icon: "doc", name: "Brag Sheet", line: "Turn your work into a clear, trustworthy story of impact.", href: "/features/brag-sheet" },
  { icon: "bars", name: "Numbers Check", line: "Back your wins with numbers that add up and real proof.", href: "/features/brag-sheet" },
  { icon: "calendar", name: "Interview Prep Pack", line: "Walk in with the likely questions and strong examples.", href: "/features/interview-prep" },
];

const stages: { icon: IconName; name: string; line: string }[] = [
  { icon: "know", name: "Know", line: "Get clear on your value and where you fit." },
  { icon: "present", name: "Present", line: "Turn experience into proof-backed materials." },
  { icon: "found", name: "Be Found", line: "Show up when the right people look." },
  { icon: "connect", name: "Connect", line: "Network with a plan, minus most of the cringe." },
  { icon: "win", name: "Win the Room", line: "Interview with clarity and real examples." },
  { icon: "grow", name: "Grow", line: "Keep building momentum after you land." },
];

const stats = [
  {
    figure: "33%",
    line: "of recruiters say AI-polished resumes that all look the same are their biggest stressor.",
    source: "Employ 2026 Recruiter Nation Report",
    href: "https://tech.yahoo.com/ai/articles/perfect-literally-identical-ai-polished-130000095.html",
  },
  {
    figure: "412%",
    line: "more applications per recruiter. Your resume is competing with a flood.",
    source: "Greenhouse, via Fortune, July 2026",
    href: "https://fortune.com/2026/07/27/greenhouse-ceo-daniel-chait-ai-doom-loop-job-seekers-spam-interview-applications-unemployment/",
  },
  {
    figure: "65%",
    line: "of hiring managers say AI resumes make it harder to verify real skills. Proof wins.",
    source: "Robert Half, March 2026",
    href: "https://blog.theinterviewguys.com/?p=11816",
  },
];

const truths = [
  {
    title: "Applying feels like shouting into the void",
    body: "You send the application. Then nothing. Over half of job seekers hear nothing back at all. It's not just you.",
  },
  {
    title: "Networking is awkward. Full stop.",
    body: "Nobody loves walking up to strangers with a lukewarm drink. We'll give you the words for the hard parts.",
  },
  {
    title: "Everyone has advice. Few have hired anyone.",
    body: "The internet is loud. Our playbook comes from someone who reads resumes and runs interviews for a living.",
  },
];

const tools: { icon: IconName; name: string; line: string; href: string; visual: "match" | "page" | "reel" | "dossier" | "levels" }[] = [
  { icon: "target", name: "Rubric Match", line: "See how your experience lines up with the role, and where to strengthen it.", href: "/features/rubric-match", visual: "match" },
  { icon: "star", name: "Brag Page", line: "A shareable, always-current page of your work and your proof.", href: "/features/brag-page", visual: "page" },
  { icon: "play", name: "Brag Reel", line: "A 60-second 'meet me' video that gets you noticed before the interview.", href: "/features/brag-reel", visual: "reel" },
  { icon: "cap", name: "Company Dossier", line: "Go in informed, with the company's priorities, news and signals.", href: "/features/company-dossier", visual: "dossier" },
  { icon: "flag", name: "Brag Levels", line: "Track your wins and keep building long after you're hired.", href: "/features/brag-levels", visual: "levels" },
];

const steps = [
  { title: "Paste the job description.", body: "iBrag builds the rubric a hiring manager would score you against." },
  { title: "Prove your value with receipts.", body: "Turn your experience into clear accomplishments, each backed by evidence." },
  { title: "Walk into the interview ready.", body: "Practice the questions they're likely to ask, with strong examples in hand." },
];

const deskNotes = [
  "Resumes that don't match the job description. I score against a rubric. Make the must-haves easy to find.",
  "People who should have a portfolio site and don't. Show me the work.",
  "A LinkedIn profile untouched after a year out of work. Recruiters look there first.",
  "Suggesting we add an email signup to our website. We have one on every page. Do the research.",
  "Monthly budgets that don't add up to the yearly number on the resume. Check your math.",
];

const moments = [
  {
    eyebrow: "Win the room",
    title: "Know the questions before they ask them",
    href: "/features/interview-prep",
    image: "/images/video-interview.webp",
    alt: "A candidate on a video interview at a home desk with notes beside him",
  },
  {
    eyebrow: "Be found",
    title: "Let them meet you before the interview",
    href: "/features/brag-reel",
    image: "/images/recording-intro-video.webp",
    alt: "A woman recording a short introduction video on a phone tripod in her home office",
  },
  {
    eyebrow: "Connect",
    title: "Networking, minus most of the cringe",
    href: "/features/networking",
    image: "/images/networking-event.webp",
    alt: "Two professionals laughing as they introduce themselves at a networking event",
  },
];

const coaching: { icon: IconName; label: string; href: string }[] = [
  { icon: "people", label: "Network with purpose", href: "/features/networking" },
  { icon: "coins", label: "Go for a raise", href: "/blog/how-to-ask-for-a-raise" },
  { icon: "bolt", label: "Build confidence", href: "/features/practice-interviews" },
  { icon: "grow", label: "Grow your career", href: "/features/brag-levels" },
];

const Chevron = () => (
  <svg viewBox="0 0 12 20" aria-hidden="true" className="hidden h-5 w-3 shrink-0 text-teal lg:block">
    <path d="M2 2l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  const pro = membership[0];
  return (
    <>
      <JsonLd data={faqSchema(faqs.slice(0, 6))} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-white to-ice/70" />
        <div className="container-page relative grid items-center gap-x-10 gap-y-14 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:pb-20 lg:pt-16">
          <div>
            <p className="eyebrow">The career advantage platform</p>
            <SparkHeading as="h1" className="mt-4 text-[2.9rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4rem]">
              You earned it.
              <br />
              Say it well.
            </SparkHeading>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-petrol-soft text-pretty">
              Job hunting is hard, and you shouldn&apos;t have to guess what hiring managers want. iBrag helps you{" "}
              <strong className="font-extrabold text-petrol">get found, get shortlisted and get hired</strong> by turning your real experience into
              clear, proof-backed career materials.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/pricing" size="lg">
                Build your Brag Sheet <Arrow />
              </ButtonLink>
              <ButtonLink href="/how-it-works" variant="outline" size="lg">
                See how it works <Arrow />
              </ButtonLink>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted">
              <Check className="text-teal" />
              No trials, no traps, no bots. Cancel in one click.
            </p>
          </div>
          <HeroDashboard />
        </div>
      </section>

      {/* Founders */}
      <section className="bg-white pb-14 sm:pb-20">
        <div className="container-page">
          <FoundersStrip />
        </div>
      </section>

      {/* Receipts, not claims */}
      <Section tone="cream" className="!pt-14 sm:!pt-20">
        <h2 className="text-3xl font-semibold leading-[1.22] sm:text-[2.5rem]">
          AI makes resumes look the same.
          <br className="hidden sm:block" /> iBrag helps you stand out <span className="highlight lg:whitespace-nowrap">with receipts, not claims.</span>
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proofTools.map((t) => (
            <li key={t.name}>
              <Link href={t.href} className="card group flex h-full gap-4 p-5 transition-shadow hover:shadow-lift">
                <IconTile name={t.icon} />
                <span>
                  <span className="block font-extrabold group-hover:underline group-hover:underline-offset-4">{t.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{t.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Six stages */}
        <div className="mt-16 sm:mt-20">
          <h2 className="text-3xl font-semibold sm:text-4xl">Your complete career growth system.</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            Tell us your story once. Every resume, page, prep pack and practice session builds from it.
          </p>
          <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:items-stretch lg:gap-2">
            {stages.map((s, i) => (
              <li key={s.name} className="flex items-center gap-2 lg:flex-1">
                <Link href="/how-it-works" className="flex h-full w-full flex-col items-center rounded-2xl bg-ice px-3 py-5 text-center transition-colors hover:bg-teal-tint">
                  <Icon name={s.icon} className="h-8 w-8 text-teal-deep" />
                  <span className="mt-2 font-extrabold">{s.name}</span>
                  <span className="mt-1 text-sm leading-snug text-petrol-soft">{s.line}</span>
                </Link>
                {i < stages.length - 1 ? <Chevron /> : null}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Market reality */}
      <section className="bg-petrol py-16 text-white sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow !text-citron">Why it feels harder than it used to</p>
            <SparkHeading className="mt-3 text-3xl font-semibold leading-[1.12] sm:text-[2.6rem]" raysClassName="text-citron">
              Everyone is using AI to apply. Everyone is using AI to screen.
            </SparkHeading>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              The result is a sea of applications that all sound the same. iBrag is the bridge: we read the job the way a hiring manager does, help
              you prove each line with real evidence, then get you ready for the room.
            </p>
          </div>
          <div className="grid gap-3 lg:col-span-7">
            {stats.map((s) => (
              <div key={s.figure} className="flex flex-col gap-1 rounded-2xl bg-white/[0.07] px-6 py-5 ring-1 ring-white/10 sm:flex-row sm:items-center sm:gap-7">
                <p className="w-36 shrink-0 font-display text-5xl font-semibold text-citron sm:text-[3.4rem]">{s.figure}</p>
                <div>
                  <p className="text-white/95">{s.line}</p>
                  <a href={s.href} target="_blank" rel="noopener" className="mt-1 inline-block text-sm text-white/70 underline underline-offset-2 hover:text-white">
                    Source: {s.source}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* We get it */}
      <Section tone="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift">
              <Image
                src="/images/hero-kitchen-table.webp"
                alt="A woman at her kitchen table with a laptop, coffee and a marked-up resume, looking quietly determined"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="card absolute -right-2 bottom-8 w-60 p-4 sm:-right-6">
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-deep">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-teal" /> Likely question
              </p>
              <p className="mt-1.5 text-sm font-semibold leading-snug">
                &ldquo;Your last role was in retail. How would you manage a B2B pipeline?&rdquo;
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="We get it"
              title="This part is hard. Let's say that out loud."
              intro="Being out of work is scary. Asking for a raise is confusing. And even when you're doing well, nobody hands you the playbook. We've been on the other side of the table, and we know the way."
            />
            <ul className="mt-8 space-y-3">
              {truths.map((t) => (
                <li key={t.title} className="rounded-2xl bg-snow p-5 ring-1 ring-line">
                  <h3 className="text-xl font-semibold leading-snug">{t.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{t.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Tools */}
      <Section>
        <p className="eyebrow">Powerful tools to tell your career story</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-4xl">Everything you need to be the obvious hire.</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {tools.map((t) => (
            <li key={t.name}>
              <Link href={t.href} className="card group flex h-full flex-col gap-3 p-5 transition-shadow hover:shadow-lift">
                <span className="flex items-center gap-2.5">
                  <Icon name={t.icon} className="h-7 w-7 text-teal" />
                  <span className="font-display text-xl font-semibold group-hover:underline group-hover:underline-offset-4">{t.name}</span>
                </span>
                <span className="text-sm leading-snug text-muted">{t.line}</span>
                <MiniVisual kind={t.visual} />
              </Link>
            </li>
          ))}
        </ul>

        {/* How it works */}
        <div className="mt-16 grid items-center gap-8 sm:mt-20 lg:grid-cols-[auto_1fr] lg:gap-12">
          <SparkHeading className="text-3xl font-semibold sm:text-4xl">How it works.</SparkHeading>
          <ol className="grid gap-3 lg:flex lg:items-stretch lg:gap-2">
            {steps.map((s, i) => (
              <li key={s.title} className="flex items-center gap-2 lg:flex-1">
                <div className="card flex h-full w-full gap-4 p-5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-citron font-extrabold">{i + 1}</span>
                  <div>
                    <p className="font-extrabold leading-snug">{s.title}</p>
                    <p className="mt-1 text-sm leading-snug text-muted">{s.body}</p>
                  </div>
                </div>
                {i < steps.length - 1 ? <Chevron /> : null}
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-6 lg:text-right">
          <Link href="/how-it-works" className="inline-flex items-center gap-2 font-extrabold text-teal-deep hover:underline">
            See the full walkthrough <Arrow />
          </Link>
        </div>
      </Section>

      {/* From the hiring desk */}
      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">From Nicole&apos;s hiring desk</p>
            <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">What a hiring manager sees every week</h2>
            <p className="mt-4 text-lg leading-relaxed text-petrol-soft">
              Nicole is a marketing executive who hires for her teams. These are the mistakes that cost good people the job, and every one of them
              is fixable.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <Image
                src={site.founders.nicole.photo}
                alt="Portrait of Nicole Irmo"
                width={80}
                height={80}
                className="h-16 w-16 rounded-2xl object-cover shadow-soft"
              />
              <div>
                <p className="font-display text-xl font-semibold leading-tight">Nicole Irmo</p>
                <p className="text-sm text-petrol-soft">{site.founders.nicole.short}</p>
                <Squiggle className="mt-1 w-16" />
              </div>
            </div>
            <div className="mt-7">
              <ButtonLink href="/about" variant="outline">
                Meet Nicole and Nick
              </ButtonLink>
            </div>
          </div>
          <ul className="space-y-3 lg:col-span-7">
            {deskNotes.map((n) => (
              <li key={n} className="card flex gap-4 p-5 leading-relaxed">
                <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-danger-soft text-xs font-black text-danger">
                  ✕
                </span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Moments */}
      <Section tone="white">
        <SectionHeading eyebrow="Where it helps most" title="Real help for the uncomfortable parts" />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {moments.map((m) => (
            <li key={m.title}>
              <Link href={m.href} className="card group block h-full overflow-hidden transition-shadow hover:shadow-lift">
                <span className="relative block aspect-[3/2] overflow-hidden">
                  <Image src={m.image} alt={m.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </span>
                <span className="block p-6">
                  <span className="eyebrow block">{m.eyebrow}</span>
                  <span className="mt-2 block font-display text-2xl font-semibold leading-snug">{m.title}</span>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-teal-deep">
                    See how <Arrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Pricing */}
      <section id="pricing" className="bg-white pb-16 sm:pb-24">
        <div className="container-page">
          <div className="rounded-3xl bg-ice px-4 py-12 sm:px-10 sm:py-16">
            <SectionHeading
              center
              eyebrow="Simple, honest pricing"
              title="Pick where you are. We'll meet you there."
              intro="One-time entry plans, each with membership included. No trials that turn into surprise charges."
            />
            <div className="mt-14">
              <PricingCards compact />
            </div>
            <div className="mt-10">
              <Promises />
            </div>
            <Link
              href="/pricing#membership"
              className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-x-4 gap-y-1 rounded-2xl bg-white px-6 py-4 text-center ring-1 ring-line transition-shadow hover:shadow-soft sm:flex-row sm:text-left"
            >
              <Icon name="crown" className="h-7 w-7 text-citron-deep" />
              <span className="font-extrabold">Prefer ongoing support?</span>
              <span className="text-petrol-soft">
                iBrag {pro.name} membership is ${pro.monthly}/mo. Keep your materials fresh and keep growing.
              </span>
              <Arrow className="shrink-0 text-teal-deep sm:ml-auto" />
            </Link>
          </div>
        </div>
      </section>

      {/* Guide and coach */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <PathIllustration className="w-full" />
          <div>
            <h2 className="text-3xl font-semibold leading-[1.15] sm:text-4xl">More than tools. A guide and coach for your career.</h2>
            <p className="mt-4 text-lg leading-relaxed text-petrol-soft">
              iBrag doesn&apos;t stop at better materials. It helps you think strategically, show up with confidence and make real progress, whether
              you&apos;re networking, going for a raise or planning your next big move.
            </p>
            <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {coaching.map((c) => (
                <li key={c.label}>
                  <Link href={c.href} className="card flex h-full items-center gap-2.5 px-3.5 py-3 text-sm font-extrabold leading-tight transition-shadow hover:shadow-lift">
                    <Icon name={c.icon} className="h-6 w-6 text-teal" />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quiz band */}
        <div className="mt-16 grid items-center gap-6 rounded-3xl bg-citron-soft px-6 py-9 sm:mt-20 sm:grid-cols-[auto_1fr] sm:gap-10 sm:px-12">
          <div className="relative hidden h-24 w-24 place-items-center rounded-3xl bg-white text-teal sm:grid">
            <Icon name="clipboard" className="h-12 w-12" />
            <SparkRays className="absolute -right-5 -top-5 h-8 w-9 text-citron-deep" />
          </div>
          <div className="sm:border-l-[1.5px] sm:border-teal/40 sm:pl-10">
            <p className="eyebrow">Not sure where to start?</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">How interview-ready are you?</h2>
            <p className="mt-2 text-petrol-soft">
              Take the free 2-minute check and see what you&apos;re doing well, and where you can improve. No sign-up needed.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/quizzes/interview-ready">
                Take the free quiz <Arrow />
              </ButtonLink>
              <Link href="/quizzes/work-style" className="font-extrabold text-teal-deep underline underline-offset-4">
                Or find your work style
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Blog */}
      <Section tone="white">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="From the blog" title="Straight talk from the hiring side" />
          <Link href="/blog" className="inline-flex items-center gap-2 font-extrabold text-teal-deep hover:underline">
            All articles <Arrow />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {sortedPosts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title="The honest answers" />
            <p className="mt-4 text-muted">
              Still wondering? <Link href="/faq" className="font-extrabold text-teal-deep underline underline-offset-4">Read the full FAQ</Link> or{" "}
              <Link href="/contact" className="font-extrabold text-teal-deep underline underline-offset-4">ask us</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs.slice(0, 6)} />
          </div>
        </div>
      </Section>

      <CtaBand
        title="Turn your experience into opportunity."
        body="Build proof-backed career materials, show your impact, and move toward the opportunities you've earned."
      />
    </>
  );
}
