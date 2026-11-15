import { faqs } from "@/content/faqs";
import { Section, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Frequently asked questions",
  description: "Honest answers about iBrag: what it is, who built it, pricing, cancellation, referrals, interview recordings and privacy.",
  path: "/faq",
});

const groups = ["About iBrag", "Pricing", "Job search", "Privacy"] as const;

export default function Faq() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Section>
        <SectionHeading as="h1" eyebrow="FAQ" title="Honest answers to common questions" intro="Can't find what you need? Email hello@ibrag.com and a real person will answer." />
        <div className="mt-12 space-y-12">
          {groups.map((g) => (
            <div key={g} className="grid gap-6 lg:grid-cols-12">
              <h2 className="text-2xl font-semibold lg:col-span-3">{g}</h2>
              <div className="lg:col-span-9">
                <FaqList items={faqs.filter((f) => f.group === g)} />
              </div>
            </div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
