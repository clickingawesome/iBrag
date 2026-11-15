import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Refer a friend, get a free month",
  description: "Know someone in the middle of a job search? Send them your iBrag link. When they join, you get a free month of membership.",
  path: "/referrals",
});

const steps = [
  { title: "Get your link", body: "Every member has a personal invite link in their dashboard." },
  { title: "Share it", body: "Send it to a friend, post it on LinkedIn, or drop it in a group chat." },
  { title: "Get a free month", body: "When your friend joins with any plan, a free month of membership is added to your account." },
];

const refFaqs = [
  { q: "Is there a limit to how many people I can refer?", a: "No. Every friend who joins earns you another free month." },
  { q: "When does my free month show up?", a: "As soon as your friend's first purchase goes through. You'll see it in your dashboard." },
  { q: "Does my friend get anything?", a: "Yes. Friends who join through a referral link get an extra Interview Prep Pack on us." },
  { q: "I'm a resume writer or recruiter. Is there a bigger program?", a: "Yes. Our partner program pays a share of membership revenue. See the partners page." },
];

export default function Referrals() {
  return (
    <>
      <JsonLd data={faqSchema(refFaqs)} />
      <Section>
        <SectionHeading
          as="h1"
          center
          eyebrow="Refer a friend"
          title="Help a friend through it. Get a free month."
          intro="Job hunting is easier with someone in your corner. If iBrag helped you, pass it on."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-2xl bg-white p-7 ring-1 ring-line">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-citron-soft font-display text-lg font-semibold text-teal-deep">{i + 1}</span>
              <h2 className="mt-4 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-muted">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center gap-3">
          <ButtonLink href="/login?next=/dashboard" size="lg">
            Get my invite link
          </ButtonLink>
          <ButtonLink href="/partners" variant="secondary" size="lg">
            Partner program
          </ButtonLink>
        </div>
      </Section>
      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-3xl font-semibold">Referral questions</h2>
          <FaqList items={refFaqs} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
