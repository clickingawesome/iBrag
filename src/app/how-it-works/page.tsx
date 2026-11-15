import Link from "next/link";
import { features, stages } from "@/content/features";
import { Section, SectionHeading, Arrow } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMeta({
  title: "How iBrag works: from stuck to hired in six stages",
  description:
    "See how iBrag takes you from figuring out the right next role to a rubric-matched resume, a personal brand, networking, interview prep and growth after you're hired.",
  path: "/how-it-works",
});

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to go from job search to hired with iBrag",
  description: "Six stages, built from the hiring side of the desk.",
  url: absoluteUrl("/how-it-works"),
  step: stages.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.name,
    text: s.line,
  })),
};

export default function HowItWorks() {
  return (
    <>
      <JsonLd data={howTo} />
      <Section>
        <SectionHeading
          as="h1"
          eyebrow="How it works"
          title="One profile. Six stages. Built from the hiring side."
          intro="Tell us your story once: your experience, your wins and what you want next. Everything else builds from it, so you're never starting from a blank page again."
        />
      </Section>
      <section className="bg-white pb-20 pt-4">
        <div className="container-page">
          <ol className="relative space-y-6 border-l-2 border-dashed border-line pl-8 sm:pl-12">
            {stages.map((s, i) => (
              <li key={s.name} className="relative">
                <span className="absolute -left-[3.05rem] top-6 grid h-10 w-10 place-items-center rounded-full bg-citron font-display text-lg font-semibold text-petrol sm:-left-[4.05rem]">
                  {i + 1}
                </span>
                <div className="rounded-2xl bg-snow p-7 ring-1 ring-line sm:p-9">
                  <h2 className="text-2xl font-semibold sm:text-3xl">{s.name}</h2>
                  <p className="mt-1 text-lg text-muted">{s.line}</p>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {features
                      .filter((f) => f.stage === s.name)
                      .map((f) => (
                        <Link key={f.slug} href={`/features/${f.slug}`} className="group rounded-2xl bg-white p-5 ring-1 ring-line hover:shadow-soft">
                          <p className="flex items-center gap-2 font-semibold">
                            {f.name} <Arrow className="text-muted group-hover:text-petrol" />
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{f.short}</p>
                        </Link>
                      ))}
                    {s.name === "Know" ? (
                      <Link href="/quizzes" className="group rounded-2xl bg-white p-5 ring-1 ring-line hover:shadow-soft">
                        <p className="flex items-center gap-2 font-semibold">
                          Free quizzes <Arrow className="text-muted group-hover:text-petrol" />
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">Work style and interview readiness, no sign-up needed.</p>
                      </Link>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Start anywhere. We'll help with the rest." />
    </>
  );
}
