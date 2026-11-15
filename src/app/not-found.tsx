import Link from "next/link";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-cream py-24">
      <div className="container-page max-w-2xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">This page went quiet on us.</h1>
        <p className="mt-4 text-lg text-muted">Kind of like a recruiter after a first interview. Let&apos;s get you somewhere useful.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Go home
          </ButtonLink>
          <ButtonLink href="/blog" variant="secondary" size="lg">
            Read the blog
          </ButtonLink>
        </div>
        <p className="mt-8 text-sm text-muted">
          Or try a <Link href="/quizzes" className="font-semibold text-coral-deep underline underline-offset-4">free 2-minute quiz</Link>.
        </p>
      </div>
    </section>
  );
}
