import { Section } from "@/components/ui";
import { Markdown } from "@/components/Markdown";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Terms of service",
  description: "The terms that apply when you use iBrag.",
  path: "/terms",
});

const body = `**Draft for attorney review. Last updated November 15, 2026.**

## Using iBrag

iBrag provides career preparation tools, content and optional human reviews. We help you prepare; we can't guarantee interviews, offers or placements.

## Your account

Keep your sign-in secure. You're responsible for the content you add, including making sure it's true. Don't upload recordings of conversations without the consent of everyone in them.

## Plans, membership and refunds

- Entry plans are one-time purchases that include a period of membership.
- Before membership begins, we remind you twice. You can continue, pause or cancel in one click.
- We refund any membership renewal in full if you ask within 14 days.
- Referral credits are added as free months of membership.

## Acceptable use

No impersonation, no false claims about your experience, no scraping, and no use of iBrag to harass or deceive anyone.

## Our content

Articles, courses and templates are for your personal use. Please link to them rather than copying them.

## Changes

We'll tell you about material changes by email before they take effect.

## Contact

hello@ibrag.com`;

export default function Terms() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-semibold">Terms of service</h1>
        <div className="mt-8">
          <Markdown source={body} />
        </div>
      </div>
    </Section>
  );
}
