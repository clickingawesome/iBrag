import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient, getCurrentUser } from "@/lib/supabase/server";
import { tiers } from "@/content/pricing";
import { InviteLink } from "@/components/InviteLink";
import { Check, buttonClass } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMeta({ title: "Your dashboard", description: "Your iBrag dashboard.", path: "/dashboard", noindex: true });

const levels = [
  { name: "Rookie", at: 0 },
  { name: "Contender", at: 100 },
  { name: "Pro", at: 300 },
  { name: "Veteran", at: 750 },
  { name: "Legend", at: 1500 },
];

const checklist = [
  { label: "Take the work style quiz", href: "/quizzes/work-style", points: 10 },
  { label: "Check your interview readiness", href: "/quizzes/interview-ready", points: 10 },
  { label: "Upload your resume", href: "#", points: 25, soon: true },
  { label: "Score a job with Rubric Match", href: "#", points: 25, soon: true },
  { label: "Invite a friend", href: "#invite", points: 50 },
];

async function DashboardContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard");

  const supabase = await createClient();
  const [{ data: profile }, { count: referralCount }] = await Promise.all([
    supabase.from("profiles").select("referral_code, plan, points, free_months_earned").eq("id", user.id).single(),
    supabase.from("referrals").select("id", { count: "exact", head: true }).eq("referrer_id", user.id),
  ]);

  const points = profile?.points ?? 0;
  const level = [...levels].reverse().find((l) => points >= l.at) ?? levels[0];
  const nextLevel = levels.find((l) => l.at > points);
  const pct = nextLevel ? Math.round(((points - level.at) / (nextLevel.at - level.at)) * 100) : 100;
  const firstName = user.name?.split(" ")[0] ?? "there";
  const inviteUrl = absoluteUrl(`/?ref=${profile?.referral_code ?? ""}`);
  const hasPlan = profile?.plan && profile.plan !== "none";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Your dashboard</p>
          <h1 className="mt-2 text-4xl font-semibold">Hi {firstName}. Let&apos;s keep going.</h1>
          <p className="mt-2 text-muted">One step at a time. You don&apos;t have to do it all today.</p>
        </div>
        <form action="/auth/signout" method="post">
          <button type="submit" className={buttonClass("secondary")}>
            Sign out
          </button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-ink p-7 text-cream">
          <p className="text-sm font-semibold uppercase tracking-wider text-coral">Brag Level</p>
          <p className="mt-2 font-display text-4xl font-semibold">{level.name}</p>
          <p className="mt-1 text-sm text-cream/70">{points} points</p>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-cream/15">
            <div className="h-full rounded-full bg-coral" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-2 text-sm text-cream/70">{nextLevel ? `${nextLevel.at - points} points to ${nextLevel.name}` : "Top level reached"}</p>
        </div>

        <div className="rounded-3xl bg-white p-7 ring-1 ring-line lg:col-span-2">
          <p className="font-semibold">Your next steps</p>
          <ul className="mt-4 divide-y divide-line">
            {checklist.map((c) => (
              <li key={c.label} className="flex items-center justify-between gap-4 py-3">
                <span className="flex items-center gap-3">
                  <Check className="text-sage-deep" />
                  {c.soon ? (
                    <span className="text-muted">{c.label}</span>
                  ) : (
                    <Link href={c.href} className="font-medium hover:underline">
                      {c.label}
                    </Link>
                  )}
                </span>
                <span className="text-sm text-muted">{c.soon ? "Opens at launch" : `+${c.points} pts`}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!hasPlan ? (
        <div className="rounded-3xl bg-sage-soft p-7">
          <p className="font-display text-2xl font-semibold">Pick your plan</p>
          <p className="mt-1 text-ink-soft">Checkout opens at launch. Choose a plan now to hold your founding-member spot and bonus.</p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {tiers.map((t) => (
              <div key={t.id} className={`rounded-2xl bg-white p-5 ring-1 ${t.popular ? "ring-ink" : "ring-line"}`}>
                <p className="font-semibold">{t.name}</p>
                <p className="font-display text-3xl font-semibold">${t.price}</p>
                <p className="mt-1 text-xs text-muted">{t.membership}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div id="invite" className="scroll-mt-24 rounded-3xl bg-white p-7 ring-1 ring-line">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <p className="font-display text-2xl font-semibold">Invite a friend, get a free month</p>
          <p className="text-sm text-muted">
            {referralCount ?? 0} friends joined · {profile?.free_months_earned ?? 0} free months earned
          </p>
        </div>
        <p className="mb-5 mt-1 text-muted">When someone joins with your link, you get a free month of membership. No limit.</p>
        <InviteLink url={inviteUrl} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <section className="bg-cream py-12 sm:py-16">
      <div className="container-page">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-sand" aria-label="Loading your dashboard" />}>
          <DashboardContent />
        </Suspense>
      </div>
    </section>
  );
}
