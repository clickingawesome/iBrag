import Image from "next/image";
import Link from "next/link";
import { quizzes } from "@/content/quizzes";
import { Section, SectionHeading, Arrow } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Free career quizzes: work style and interview readiness",
  description: "Two free 2-minute quizzes, no sign-up: find out whether remote, hybrid or office work fits you, and how interview-ready you really are.",
  path: "/quizzes",
});

const images: Record<string, { src: string; alt: string }> = {
  "work-style": { src: "/images/blog/remote-hybrid-office.webp", alt: "Illustration of home, commute and office workspaces" },
  "interview-ready": { src: "/images/video-interview.webp", alt: "A candidate on a video interview" },
};

export default function QuizzesIndex() {
  return (
    <>
      <Section>
        <SectionHeading
          as="h1"
          eyebrow="Free quizzes"
          title="Two minutes. No sign-up. Real answers."
          intro="Start here if you're not sure where to start. Each quiz gives you a result and three things to do next."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {quizzes.map((q) => (
            <Link key={q.slug} href={`/quizzes/${q.slug}`} className="group overflow-hidden rounded-[2rem] bg-white ring-1 ring-line hover:shadow-soft">
              <div className="relative aspect-[16/9]">
                <Image src={images[q.slug].src} alt={images[q.slug].alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7">
                <p className="eyebrow">Free · {q.minutes} minutes</p>
                <h2 className="mt-2 text-2xl font-semibold leading-snug">{q.title}</h2>
                <p className="mt-2 text-muted">{q.description}</p>
                <p className="mt-5 inline-flex items-center gap-2 font-semibold text-coral-deep">
                  Start the quiz <Arrow />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
