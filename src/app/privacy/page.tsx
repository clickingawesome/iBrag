import { Section } from "@/components/ui";
import { Markdown } from "@/components/Markdown";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Privacy policy",
  description: "How iBrag collects, uses and protects your information.",
  path: "/privacy",
});

const body = `**Draft for attorney review. Last updated November 15, 2026.**

## The short version

Your career information is personal. We collect what we need to help you, we don't sell it, we don't use it to train AI models, and you can export or delete it anytime.

## What we collect

- **Account information:** your name, email and profile photo from Google when you sign in.
- **What you give us:** your resume, accomplishments, job descriptions, quiz answers, practice transcripts and anything you add to your Brag Page.
- **Usage information:** pages visited and features used, through privacy-respecting analytics (Google Analytics).
- **Email address** when you sign up for our newsletter, quizzes or guides.

## How we use it

- To provide the service: scoring resumes, building prep packs, hosting your Brag Page and running practice sessions.
- To send emails you asked for. You can unsubscribe anytime.
- To improve iBrag in aggregate.

## Who can see it

- **You.** Everything in your account is private unless you publish your Brag Page.
- **Reviewers** you choose to use see only the transcript or document you send them.
- **Service providers** that run iBrag (hosting, database, email, payments, AI processing) under contracts that limit their use of your data.

## Recordings and consent

Only upload a recording of a conversation if everyone in it agreed to be recorded. Illinois and many other states require all-party consent. Audio is deleted after 30 days unless you choose to keep it.

## Your choices

Export your data or delete your account at any time from your dashboard, or email hello@ibrag.com.

## Contact

Questions about privacy: hello@ibrag.com.`;

export default function Privacy() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-semibold">Privacy policy</h1>
        <div className="mt-8">
          <Markdown source={body} />
        </div>
      </div>
    </Section>
  );
}
