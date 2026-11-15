import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuiz, quizzes } from "@/content/quizzes";
import { Breadcrumbs } from "@/components/ui";
import { QuizRunner } from "@/components/QuizRunner";
import { CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return quizzes.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: PageProps<"/quizzes/[slug]">) {
  const { slug } = await params;
  const q = getQuiz(slug);
  if (!q) return {};
  return pageMeta({ title: `Free quiz: ${q.title}`, description: q.description, path: `/quizzes/${q.slug}` });
}

export default async function QuizPage({ params }: PageProps<"/quizzes/[slug]">) {
  const { slug } = await params;
  const quiz = getQuiz(slug);
  if (!quiz) notFound();
  const other = quizzes.find((q) => q.slug !== quiz.slug)!;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Quizzes", path: "/quizzes" },
          { name: quiz.menuTitle, path: `/quizzes/${quiz.slug}` },
        ])}
      />
      <section className="bg-cream">
        <div className="container-page max-w-3xl py-12 sm:py-16">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Quizzes", href: "/quizzes" }, { name: quiz.menuTitle }]} />
          <p className="eyebrow">Free · {quiz.minutes} minutes · No sign-up</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight text-balance sm:text-5xl">{quiz.title}</h1>
          <p className="mt-4 text-lg text-muted">{quiz.intro}</p>
          <div className="mt-10">
            <QuizRunner quiz={quiz} shareUrl={absoluteUrl(`/quizzes/${quiz.slug}`)} />
          </div>
          <p className="mt-8 text-sm text-muted">
            Next up:{" "}
            <Link href={`/quizzes/${other.slug}`} className="font-semibold text-coral-deep underline underline-offset-4">
              {other.title}
            </Link>
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
