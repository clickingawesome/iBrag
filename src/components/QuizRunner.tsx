"use client";

import Link from "next/link";
import { useState } from "react";
import type { Quiz, QuizResult } from "@/content/quizzes";
import { LeadForm } from "./LeadForm";
import { ShareButtons } from "./ShareButtons";
import { buttonClass, Check } from "./ui";

function scoreQuiz(quiz: Quiz, answers: number[]): QuizResult {
  const totals: Record<string, number> = {};
  answers.forEach((a, qi) => {
    const opt = quiz.questions[qi].options[a];
    for (const [k, v] of Object.entries(opt.scores)) totals[k] = (totals[k] ?? 0) + v;
  });
  if (quiz.mode === "score") {
    const s = totals.score ?? 0;
    const th = quiz.thresholds ?? [0];
    let idx = 0;
    th.forEach((t, i) => {
      if (s >= t) idx = i;
    });
    return quiz.results[idx];
  }
  // Category mode: the highest total wins; ties go to the middle option (hybrid-style) result order.
  let best = quiz.results[0];
  let bestScore = -1;
  for (const r of quiz.results) {
    const v = totals[r.key] ?? 0;
    if (v > bestScore) {
      best = r;
      bestScore = v;
    }
  }
  return best;
}

export function QuizRunner({ quiz, shareUrl }: { quiz: Quiz; shareUrl: string }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = answers.length === quiz.questions.length;
  const result = done ? scoreQuiz(quiz, answers) : null;
  const score = quiz.mode === "score" && done
    ? answers.reduce((sum, a, qi) => sum + (quiz.questions[qi].options[a].scores.score ?? 0), 0)
    : null;
  const max = quiz.questions.length * 2;

  function choose(i: number) {
    const next = [...answers.slice(0, step), i];
    setAnswers(next);
    if (step < quiz.questions.length - 1) setStep(step + 1);
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  if (result) {
    return (
      <div className="rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-10" aria-live="polite">
        <p className="eyebrow">Your result</p>
        <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{result.title}</h2>
        {score !== null ? (
          <div className="mt-5">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Readiness score</span>
              <span>
                {score} / {max}
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-sand">
              <div className="h-full rounded-full bg-sage" style={{ width: `${Math.round((score / max) * 100)}%` }} />
            </div>
          </div>
        ) : null}
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">{result.summary}</p>
        <p className="mt-6 font-semibold">What to do next</p>
        <ul className="mt-3 space-y-2.5">
          {result.tips.map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="text-sage-deep" />
              <span>{t}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-3xl bg-cream p-6 ring-1 ring-line">
          <p className="font-semibold">Want the full playbook for your result?</p>
          <p className="mt-1 text-sm text-muted">We&apos;ll email your results plus our free 20-prompt job search guide. No spam, unsubscribe anytime.</p>
          <div className="mt-4">
            <LeadForm source={`quiz-${quiz.slug}`} detail={result.key} cta="Email me my results" />
          </div>
        </div>

        <div className="mt-6">
          <ShareButtons url={shareUrl} title={`I just took "${quiz.title}" on iBrag. Try it, it's free.`} label="Share the quiz" />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/pricing" className={buttonClass("primary", "lg")}>
            See how iBrag helps
          </Link>
          <button type="button" onClick={restart} className={buttonClass("secondary", "lg")}>
            Take it again
          </button>
        </div>
      </div>
    );
  }

  const q = quiz.questions[step];
  const progress = Math.round((step / quiz.questions.length) * 100);
  return (
    <div className="rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-10">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>
          Question {step + 1} of {quiz.questions.length}
        </span>
        {step > 0 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="font-semibold text-ink hover:underline">
            Back
          </button>
        ) : null}
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-coral transition-all" style={{ width: `${progress}%` }} />
      </div>
      <fieldset className="mt-8">
        <legend className="font-display text-2xl font-semibold leading-snug sm:text-3xl">{q.q}</legend>
        <div className="mt-6 grid gap-3">
          {q.options.map((o, i) => (
            <button
              key={o.label}
              type="button"
              onClick={() => choose(i)}
              className={`rounded-2xl px-5 py-4 text-left font-medium ring-1 transition-colors ${
                answers[step] === i ? "bg-coral-soft ring-coral" : "bg-cream ring-line hover:bg-sand"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
