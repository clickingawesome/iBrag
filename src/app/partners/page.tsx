import { Section, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { LeadForm } from "@/components/LeadForm";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Partner program for resume writers, recruiters and career coaches",
  description:
    "Use iBrag to give your clients more than a document, and earn a share of every client you bring. Built for resume writers, recruiters, career coaches and outplacement firms.",
  path: "/partners",
});

const partners = [
  { who: "Resume writers", use: "Write the resume in iBrag. Your client also gets a Brag Page, Rubric Match and interview prep.", earn: "30% of membership for 12 months, or Launch Kits at $69 wholesale to resell at your price." },
  { who: "Recruiters and staffing firms", use: "Send shortlisted candidates through interview prep so they present better. Better candidates, more placements.", earn: "25% of membership for 12 months, plus a free candidate-readiness view." },
  { who: "Career and executive coaches", use: "Run your program on iBrag with a client dashboard and an optional white label.", earn: "30% recurring while your client stays, or a flat platform fee for white label." },
  { who: "Outplacement, alumni groups and bootcamps", use: "Give a whole cohort the tools to land their next role.", earn: "Volume pricing per seat." },
  { who: "Creators and affiliates", use: "Share iBrag with your audience through a tracked link.", earn: "20% of first-year revenue." },
];

export default function Partners() {
  return (
    <>
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="Partner program"
              title="You already help people get hired. Earn more doing it."
              intro="iBrag isn't here to replace resume writers, recruiters or coaches. We're here to give your clients more, and to share the revenue with you. You keep your own client fees, and we never sell to your clients behind your back."
            />
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] bg-white p-7 ring-1 ring-line">
              <p className="font-display text-2xl font-semibold">Become a founding partner</p>
              <p className="mt-2 text-sm text-muted">We&apos;re signing our first 20 partners now. Leave your email and we&apos;ll reach out within two business days.</p>
              <div className="mt-5">
                <LeadForm source="partners" cta="I'm interested" doneMessage="Thanks! We'll be in touch within two business days." />
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="overflow-hidden rounded-3xl ring-1 ring-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand text-ink">
              <tr>
                <th scope="col" className="p-5 font-semibold">Partner type</th>
                <th scope="col" className="hidden p-5 font-semibold md:table-cell">How you&apos;d use iBrag</th>
                <th scope="col" className="p-5 font-semibold">What you earn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {partners.map((p) => (
                <tr key={p.who}>
                  <th scope="row" className="p-5 align-top font-semibold">
                    {p.who}
                    <span className="mt-1 block font-normal text-muted md:hidden">{p.use}</span>
                  </th>
                  <td className="hidden p-5 align-top text-muted md:table-cell">{p.use}</td>
                  <td className="p-5 align-top">{p.earn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-muted">Partner portal with tracked links, client list and monthly payouts. Commission on refunds is reversed.</p>
      </Section>
      <CtaBand />
    </>
  );
}
