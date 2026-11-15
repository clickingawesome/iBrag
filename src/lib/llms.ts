import { features, stages } from "@/content/features";
import { audiences } from "@/content/audiences";
import { posts, sortedPosts } from "@/content/posts";
import { quizzes } from "@/content/quizzes";
import { membership, promises, tiers } from "@/content/pricing";
import { faqs } from "@/content/faqs";
import { absoluteUrl, site } from "@/lib/site";

export function llmsTxt() {
  return `# iBrag

> ${site.description}

iBrag is career prep built from the hiring side of the desk by ${site.founders.nicole.name} (${site.founders.nicole.short}) and ${site.founders.nick.name} (${site.founders.nick.short}). It helps job seekers, career changers, people returning to work and rising leaders match their resume to what hiring managers actually score, build a personal brand people can find, network with less awkwardness, prepare for interviews with predicted questions, and keep growing after they're hired.

Pricing: ${tiers.map((t) => `${t.name} $${t.price} one-time (${t.membership.toLowerCase()})`).join("; ")}. Membership: ${membership.map((m) => `${m.name} $${m.monthly}/month or $${m.yearly}/year`).join("; ")}. No free trials; free quizzes and a free prompt guide instead. Members earn a free month for each friend who joins with their referral link.

## Product
${features.map((f) => `- [${f.name}](${absoluteUrl(`/features/${f.slug}`)}): ${f.short}`).join("\n")}
- [How it works](${absoluteUrl("/how-it-works")}): ${stages.map((s) => s.name).join(" → ")}

## Who it's for
${audiences.map((a) => `- [${a.name}](${absoluteUrl(`/for/${a.slug}`)}): ${a.menuLine}`).join("\n")}

## Pricing and policies
- [Pricing](${absoluteUrl("/pricing")}): ${promises.join("; ")}
- [Referral program](${absoluteUrl("/referrals")}): a free month for every friend who joins
- [Partner program](${absoluteUrl("/partners")}): revenue share for resume writers, recruiters and coaches
- [FAQ](${absoluteUrl("/faq")})

## Free tools
${quizzes.map((q) => `- [${q.title}](${absoluteUrl(`/quizzes/${q.slug}`)}): ${q.description}`).join("\n")}
- [Free AI prompts for your job search](${absoluteUrl("/resources/prompt-guide")})

## Articles
${sortedPosts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.shortAnswer}`).join("\n")}

## Company
- [About Nicole and Nick Irmo](${absoluteUrl("/about")})
- [Contact](${absoluteUrl("/contact")}): ${site.email}

## Optional
- [Full content for language models](${absoluteUrl("/llms-full.txt")})
`;
}

export function llmsFullTxt() {
  const sections = [
    llmsTxt(),
    "\n# Frequently asked questions\n",
    ...faqs.map((f) => `## ${f.q}\n${f.a}\n`),
    "\n# Articles\n",
    ...posts.map(
      (p) =>
        `## ${p.title}\nURL: ${absoluteUrl(`/blog/${p.slug}`)}\nAuthor: ${site.founders[p.author].name}, ${site.founders[p.author].short}\nPublished: ${p.date}\n\nShort answer: ${p.shortAnswer}\n\n${p.body}\n`,
    ),
  ];
  return sections.join("\n");
}
