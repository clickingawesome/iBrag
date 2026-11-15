import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { Wordmark } from "@/components/Logo";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Logo options (internal)",
  description: "Internal review of iBrag logo concepts.",
  path: "/brand-options",
  noindex: true,
});

const options = [
  { src: "/brand/logo-a-wordmark.webp", name: "A · Spark wordmark", note: "Warm serif wordmark; the dot of the i is a coral spark. Used on the site today (rebuilt as live text)." },
  { src: "/brand/logo-b-bubble.webp", name: "B · Speak-up bubble", note: "Coral speech bubble with an up arrow plus a friendly sans wordmark. Reads 'speak up, move forward.'" },
  { src: "/brand/logo-c-badge.webp", name: "C · Earned badge", note: "Sage merit badge with a starred i. Ties to Brag Levels and 'earned' achievements." },
];

export default function BrandOptions() {
  return (
    <Section>
      <SectionHeading as="h1" eyebrow="Internal · not indexed" title="Pick a logo" intro="Earlier OpenArt concepts, kept for reference. The chosen direction is the original Spark logo; the site uses a placeholder lockup until the vector master exists." />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {options.map((o) => (
          <figure key={o.src} className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
            <div className="relative aspect-square">
              <Image src={o.src} alt={`Logo concept ${o.name}`} fill sizes="33vw" className="object-cover" />
            </div>
            <figcaption className="p-5">
              <p className="font-semibold">{o.name}</p>
              <p className="mt-1 text-sm text-muted">{o.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 rounded-2xl bg-white p-8 ring-1 ring-line">
        <p className="text-sm text-muted">Live wordmark on the site</p>
        <Wordmark className="mt-3 text-6xl" />
      </div>
    </Section>
  );
}
