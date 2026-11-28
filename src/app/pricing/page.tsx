import Link from "next/link";
import { membership, tiers } from "@/content/pricing";
import { faqs } from "@/content/faqs";
import { Section, SectionHeading, Check } from "@/components/ui";
import { CtaBand, PricingCards, Promises } from "@/components/sections";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMeta({
  title: "Pricing: Launch Kit $99, Interview Ready $249, Hired & Known $799",
  description:
    "Simple, honest pricing for iBrag. One-time entry plans with membership included, no trials that turn into surprise charges, and one-click cancel.",
  path: "/pricing",
});

const services = [
  { name: "Human resume and LinkedIn review by a hiring manager", price: "$149" },
  { name: "Live 30-minute mock interview with a hiring manager", price: "$199" },
  { name: "Personal Brand Build", price: "$799" },
  { name: "Thought-leadership placement (podcast, panel, publication)", price: "$299 per confirmed placement" },
  { name: "Executive Package (everything done for you, 90 days)", price: "$1,500 by request" },
];

const pricingFaqs = faqs.filter((f) => f.group === "Pricing");

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "iBrag career prep",
  description: "Hiring-manager-built career prep: resume, personal brand, interview prep and networking.",
  brand: { "@type": "Brand", name: "iBrag" },
  url: absoluteUrl("/pricing"),
  offers: tiers.map((t) => ({
    "@type": "Offer",
    name: t.name,
    price: t.price,
    priceCurrency: "USD",
    url: absoluteUrl(`/pricing#${t.id}`),
    availability: "https://schema.org/PreOrder",
    description: `${t.for} ${t.membership}.`,
  })),
};

export default function Pricing() {
  return (
    <>
      <JsonLd data={[productSchema, faqSchema(pricingFaqs)]} />
      <Section>
        <SectionHeading
          as="h1"
          center
          eyebrow="Pricing"
          title="Honest pricing for a hard season"
          intro="Pick a one-time plan for where you are right now. Each one includes membership, so the help keeps going after you land the job."
        />
        <div className="mt-14">
          <PricingCards />
        </div>
        <div className="mt-10">
          <Promises />
        </div>
      </Section>

      <Section tone="white" id="membership">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="After your included months"
              title="Membership"
              intro="Keep your Brag Page live, keep practicing, keep leveling up. Paying yearly saves you 28 to 30%."
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {membership.map((m) => (
              <div key={m.name} className="rounded-2xl bg-snow p-7 ring-1 ring-line">
                <h3 className="text-2xl font-semibold">{m.name}</h3>
                <p className="mt-3">
                  <span className="font-display text-4xl font-semibold">${m.monthly}</span>
                  <span className="text-muted">/month</span>
                  <span className="ml-2 text-sm text-muted">or ${m.yearly}/year</span>
                </p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Check className="text-teal" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Want a human to do it?" title="Done-for-you services" intro="Add these anytime, with or without a plan." />
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-line rounded-2xl bg-white ring-1 ring-line">
              {services.map((s) => (
                <li key={s.name} className="flex flex-col justify-between gap-1 p-5 sm:flex-row sm:items-center">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-sm font-semibold text-teal-deep">{s.price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              Refer a friend and get a free month when they join. <Link href="/referrals" className="font-semibold text-teal-deep underline underline-offset-4">How referrals work</Link>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="text-3xl font-semibold lg:col-span-4">Pricing questions</h2>
          <div className="lg:col-span-8">
            <FaqList items={pricingFaqs} />
          </div>
        </div>
      </Section>
      <CtaBand title="Not sure which plan? Start with the free quiz." body="Two minutes, no sign-up. You'll know where your gaps are and which plan fits." />
    </>
  );
}
