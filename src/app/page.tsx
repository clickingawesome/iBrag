import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Section, SectionHeading, Check, Arrow } from "@/components/ui";
import { CtaBand, PostCard, PricingCards, Promises, StageGrid } from "@/components/sections";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Sparkle } from "@/components/Logo";
import { sortedPosts } from "@/content/posts";
import { faqs } from "@/content/faqs";
import { faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "iBrag | Hiring-manager-built career prep",
  description:
    "Job hunting is hard. iBrag is career prep built from the hiring side of the desk: rubric-matched resumes, predicted interview questions, a personal brand people can find, and honest help when it feels like a lot.",
  path: "/",
});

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

const deskNotes = [
  "Resumes that don't match the job description. I score against a rubric. Make the must-haves easy to find.",
  "People who should have a portfolio site and don't. Show me the work.",
  "A LinkedIn profile untouched after a year out of work. Recruiters look there first.",
  "Suggesting we add an email signup to our website. We have one on every page. Do the research.",
  "Monthly budgets that don't add up to the yearly number on the resume. Check your math.",
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs.slice(0, 6))} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-coral-soft blur-3xl" />
        <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="eyebrow">Career prep from the hiring side of the desk</p>
            <h1 className="mt-4 text-[2.6rem] font-semibold leading-[1.05] text-balance sm:text-6xl">
              Job hunting is hard. You shouldn&apos;t have to guess what they want.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
              iBrag is built by a hiring manager who reads resumes with a rubric and has seen every avoidable mistake. We help you look like the
              obvious hire, get found by the people who decide, and walk into the interview ready.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/pricing" size="lg">
                See plans from $99
              </ButtonLink>
              <ButtonLink href="/quizzes/interview-ready" variant="secondary" size="lg">
                Take the free 2-minute quiz
              </ButtonLink>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted">
              <Check className="text-sage-deep" />
              No trials, no traps, no bots. Cancel in one click.
            </p>
          </div>
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2.5rem] shadow-lift lg:max-w-none">
              <Image
                src="/images/hero-kitchen-table.webp"
                alt="A woman at her kitchen table with a laptop, coffee and a marked-up resume, looking quietly determined"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -left-2 bottom-10 w-60 rounded-3xl bg-white p-4 shadow-lift ring-1 ring-line sm:-left-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Rubric Match · example</p>
              <p className="mt-1 font-display text-lg font-semibold">Must-haves found</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand">
                  <div className="h-full w-5/6 rounded-full bg-sage" />
                </div>
                <span className="text-sm font-semibold">5 of 6</span>
              </div>
              <p className="mt-2 text-xs text-muted">Missing: proof of budget ownership</p>
            </div>
            <div className="absolute -right-2 top-8 hidden w-56 rounded-3xl bg-white p-4 shadow-lift ring-1 ring-line sm:block sm:-right-6">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-coral-deep">
                <Sparkle className="h-3 w-3" /> Likely question
              </p>
              <p className="mt-1.5 text-sm font-medium leading-snug">
                &ldquo;Your last role was in retail. How would you manage a B2B pipeline?&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* We get it */}
      <Section tone="white">
        <SectionHeading
          eyebrow="We get it"
          title="This part is hard. Let's say that out loud."
          intro="Being out of work is scary. Asking for a raise is confusing. And even when you're doing well, nobody hands you the playbook. We've been on the other side of the table, and we know the way."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {truths.map((t) => (
            <div key={t.title} className="rounded-3xl bg-cream p-7 ring-1 ring-line">
              <h3 className="text-xl font-semibold leading-snug">{t.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{t.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Market reality */}
      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-coral">Why it feels harder than it used to</p>
            <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">Everyone is using AI to apply. Everyone is using AI to screen.</h2>
            <p className="mt-5 text-lg leading-relaxed text-cream/75">
              The result is a sea of applications that all sound the same. iBrag is the bridge: we read the job the way a hiring manager does, help
              you prove each line with real evidence, then get you ready for the room.
            </p>
          </div>
          <div className="grid gap-4 lg:col-span-7">
            {stats.map((s) => (
              <div key={s.figure} className="flex flex-col gap-2 rounded-3xl bg-cream/5 p-6 ring-1 ring-cream/10 sm:flex-row sm:items-center sm:gap-6">
                <p className="font-display text-5xl font-semibold text-coral">{s.figure}</p>
                <div>
                  <p className="text-cream/90">{s.line}</p>
                  <a href={s.href} target="_blank" rel="noopener" className="mt-1 inline-block text-xs text-cream/55 underline underline-offset-2 hover:text-cream">
                    Source: {s.source}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Six stages */}
      <Section>
        <SectionHeading
          eyebrow="How iBrag works"
          title="One profile. Six stages. From stuck to hired, and beyond."
          intro="Tell us your story once. Every resume, page, prep pack and practice session builds from it."
        />
        <div className="mt-12">
          <StageGrid />
        </div>
        <div className="mt-8">
          <Link href="/how-it-works" className="inline-flex items-center gap-2 font-semibold text-coral-deep hover:underline">
            See the full walkthrough <Arrow />
          </Link>
        </div>
      </Section>

      {/* From the hiring desk */}
      <Section tone="sand">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] shadow-soft">
            <Image
              src="/images/resume-review.webp"
              alt="An experienced hiring manager pointing out a line on a resume to a younger candidate at a cafe"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">From Nicole&apos;s hiring desk</p>
            <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">What a hiring manager sees every week</h2>
            <p className="mt-4 text-muted">
              Nicole Irmo is a VP of Marketing who hires for her teams. These are the mistakes that cost good people the job, and they&apos;re all
              fixable.
            </p>
            <ul className="mt-6 space-y-3">
              {deskNotes.map((n) => (
                <li key={n} className="flex gap-3 rounded-2xl bg-white p-4 text-sm leading-relaxed ring-1 ring-line">
                  <span aria-hidden="true" className="mt-0.5 font-display text-lg leading-none text-coral-deep">
                    ✕
                  </span>
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ButtonLink href="/about" variant="secondary">
                Meet Nicole and Nick
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Feature spotlights */}
      <Section tone="white">
        <div className="space-y-20">
          {[
            {
              eyebrow: "Win the room",
              title: "Know the questions before they ask them",
              body: "Hiring managers increasingly write questions with AI from the job description. We run that analysis first, add your resume, and find where they'll probe. Then you practice out loud, with a real hiring manager reviewing your transcript if you want one.",
              href: "/features/interview-prep",
              link: "Explore the Interview Prep Pack",
              image: "/images/video-interview.webp",
              alt: "A candidate on a video interview at a home desk with notes beside him",
            },
            {
              eyebrow: "Be found",
              title: "Let them meet you before the interview",
              body: "A 60-second 'meet me' video sent straight to the hiring manager gets noticed. We give you the script, the setup checklist, feedback and the message to send with it.",
              href: "/features/brag-reel",
              link: "See how Brag Reel works",
              image: "/images/recording-intro-video.webp",
              alt: "A woman recording a short introduction video on a phone tripod in her home office",
            },
            {
              eyebrow: "Connect",
              title: "Networking, minus most of the cringe",
              body: "Knowing the right person can skip the whole application pile. We give you scripts for every awkward moment and a weekly list of events worth your time.",
              href: "/features/networking",
              link: "Get the networking playbook",
              image: "/images/networking-event.webp",
              alt: "Two professionals laughing as they introduce themselves at a networking event",
            },
          ].map((f, i) => (
            <div key={f.title} className="grid items-center gap-10 lg:grid-cols-2">
              <div className={`relative aspect-[3/2] overflow-hidden rounded-[2rem] shadow-soft ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={f.image} alt={f.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div>
                <p className="eyebrow">{f.eyebrow}</p>
                <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">{f.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{f.body}</p>
                <Link href={f.href} className="mt-6 inline-flex items-center gap-2 font-semibold text-coral-deep hover:underline">
                  {f.link} <Arrow />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Pricing preview */}
      <Section id="pricing">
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
        <div className="mt-8 text-center">
          <Link href="/pricing" className="inline-flex items-center gap-2 font-semibold text-coral-deep hover:underline">
            Compare everything in each plan <Arrow />
          </Link>
        </div>
      </Section>

      {/* Blog */}
      <Section tone="white">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="From the blog" title="Straight talk from the hiring side" />
          <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-coral-deep hover:underline">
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
              Still wondering? <Link href="/faq" className="font-semibold text-coral-deep underline underline-offset-4">Read the full FAQ</Link> or{" "}
              <Link href="/contact" className="font-semibold text-coral-deep underline underline-offset-4">ask us</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs.slice(0, 6)} />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
