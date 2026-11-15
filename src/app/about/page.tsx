import Image from "next/image";
import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { personSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About iBrag: built by Nicole and Nick Irmo",
  description:
    "iBrag was built by Nicole Irmo, a VP of Marketing and hiring manager, and Nick Irmo, a digital marketing strategist, to give job seekers the playbook nobody hands them.",
  path: "/about",
});

const beliefs = [
  { title: "Honest beats hype", body: "We won't promise you a job in 30 days. We'll tell you what hiring managers actually look for and help you show it." },
  { title: "Receipts, not claims", body: "Bragging well means proof: a number, a result, a link. That's what makes confidence credible." },
  { title: "People over portals", body: "Hiring is moving back toward referrals, conversations and real connection. We help you get there." },
  { title: "No traps", body: "No trials that turn into surprise charges. One-click cancel. Your data stays yours." },
];

export default function About() {
  const { nicole, nick } = site.founders;
  return (
    <>
      <JsonLd data={[personSchema("nicole"), personSchema("nick")]} />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="About iBrag"
              title="We've sat on both sides of the table. Now we're on yours."
              intro="iBrag started with a frustration. As a hiring manager, Nicole kept meeting talented people who were losing jobs they should have won, not because they weren't good, but because nobody had shown them how hiring actually works. So we built the playbook."
            />
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl shadow-soft">
              <Image src="/images/resume-review.webp" alt="A hiring manager giving honest, kind feedback on a resume" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-8 lg:grid-cols-2">
          {[
            { key: "nicole-irmo", f: nicole },
            { key: "nick-irmo", f: nick },
          ].map(({ key, f }) => (
            <article key={key} id={key} className="scroll-mt-24 rounded-2xl bg-snow p-8 ring-1 ring-line">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full bg-ice font-display text-xl font-semibold">
                  {f.initials}
                </span>
                <div>
                  <h2 className="text-2xl font-semibold">{f.name}</h2>
                  <p className="text-sm font-medium text-teal-deep">{f.role}</p>
                </div>
              </div>
              <p className="mt-5 leading-relaxed text-petrol-soft">{f.bio}</p>
              {key === "nicole-irmo" ? (
                <p className="mt-4 leading-relaxed text-petrol-soft">
                  The rubric method behind Rubric Match and the Interview Prep Pack comes straight from how Nicole hires: turn the job description
                  into a scorecard, look for proof against each line, and score interviews the same way.
                </p>
              ) : (
                <p className="mt-4 leading-relaxed text-petrol-soft">
                  Nick builds the parts of iBrag that help you get found: the Brag Page, the personal brand tools and the networking playbook, plus
                  the marketing that gets iBrag in front of the people who need it.
                </p>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="What we believe" title="Hopeful, but grounded. Helpful, never preachy." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {beliefs.map((b) => (
            <div key={b.title} className="rounded-2xl bg-white p-6 ring-1 ring-line">
              <h3 className="text-xl font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/blog">Read our articles</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
