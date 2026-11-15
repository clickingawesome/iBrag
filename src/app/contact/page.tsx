import { Section, SectionHeading } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact iBrag",
  description: "Questions, partnerships or press? Reach the iBrag team. A real person reads every message.",
  path: "/contact",
});

export default function Contact() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-2">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Talk to a real person"
          intro="Questions about plans, partnerships, press or something that isn't working? We read every message and reply within one business day."
        />
        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-7 ring-1 ring-line">
            <p className="font-semibold">Email us</p>
            <a href={`mailto:${site.email}`} className="mt-1 block font-display text-2xl text-coral-deep underline underline-offset-4">
              {site.email}
            </a>
          </div>
          <div className="rounded-3xl bg-white p-7 ring-1 ring-line">
            <p className="font-semibold">Prefer we reach out?</p>
            <p className="mb-4 mt-1 text-sm text-muted">Leave your email and we&apos;ll get back to you.</p>
            <LeadForm source="contact" cta="Contact me" doneMessage="Thanks! We'll reply within one business day." />
          </div>
        </div>
      </div>
    </Section>
  );
}
