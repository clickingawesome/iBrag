import { Section, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMeta({
  title: "Free AI prompts for your job search (from a hiring manager)",
  description:
    "Ten free AI prompts for a smarter job search: build a hiring manager's rubric, tailor your resume, research a company, set up scheduled job searches and network with less awkwardness.",
  path: "/resources/prompt-guide",
});

const prompts = [
  {
    cat: "Know yourself",
    title: "Find your real strengths",
    text: "Here is my resume: [paste]. Act as an experienced hiring manager. Name the three to five things I am clearly best at, with the evidence from my resume for each. Then name one strength I undersell.",
  },
  {
    cat: "Build the rubric",
    title: "Turn a job description into a scorecard",
    text: "Here is a job description: [paste]. Build the scoring rubric a hiring manager would use: 4-6 must-haves, 3-5 nice-to-haves, and the signals of seniority they will look for. Keep each item to one line.",
  },
  {
    cat: "Tailor your resume",
    title: "Score yourself against the rubric",
    text: "Using this rubric: [paste] and my resume: [paste], score each must-have as strong, some or missing, quoting the line of my resume that proves it. Then suggest specific rewrites using only facts from my resume. Do not invent experience.",
  },
  {
    cat: "Check your numbers",
    title: "Make sure your math adds up",
    text: "List every number on my resume: [paste]. For each, tell me the time period it implies, whether it conflicts with any other number, and the follow-up question an interviewer is likely to ask about it.",
  },
  {
    cat: "Scheduled search",
    title: "Set up a weekly job search",
    text: "Every Monday at 7 a.m., search for [job title] roles posted in the last 7 days within [30] miles of [city] or remote, that match this summary of my background: [paste]. Rank the top 10 by fit, explain why in one line each, and include the link. Flag any posting older than 30 days or reposted often.",
  },
  {
    cat: "Research the company",
    title: "Study a company in 20 minutes",
    text: "I'm interviewing for [role] at [company]. Using their website, official social accounts and recent news, summarize what they sell and to whom, what changed in the last year, what they already do well in [my function], and three smart questions I could ask. Link every source.",
  },
  {
    cat: "Interview prep",
    title: "Predict the questions",
    text: "Given this job description: [paste] and my resume: [paste], list the 10 questions I'm most likely to be asked in a [30-minute video screen / 60-minute onsite], including the gaps in my background they will probe. For each, outline an answer using only my real experience.",
  },
  {
    cat: "Outreach",
    title: "Message a hiring manager",
    text: "Write a LinkedIn message under 300 characters to [name], the [title] at [company], about the [role] opening. Mention one specific result of mine: [result]. Friendly, direct, no flattery, no ask beyond a short conversation.",
  },
  {
    cat: "Networking",
    title: "Prepare for an event",
    text: "I'm going to [event] and I feel awkward at these. Give me three easy opening questions, a two-sentence answer to 'what do you do' based on [my background], and a graceful way to end a conversation.",
  },
  {
    cat: "Negotiation",
    title: "Practice the salary conversation",
    text: "Role-play a hiring manager offering me [offer] for [role] in [city]. I want [target]. Push back realistically. After the conversation, tell me what I did well and what I should say differently.",
  },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free AI prompts for your job search",
  url: absoluteUrl("/resources/prompt-guide"),
  itemListElement: prompts.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, description: p.text })),
};

export default function PromptGuide() {
  return (
    <>
      <JsonLd data={howTo} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="Free resource"
              title="AI prompts for a smarter job search"
              intro="Ten prompts from our 100-prompt guide, free. Paste them into Claude, ChatGPT or Gemini. Always double-check what the AI gives you: it can invent job postings and names."
            />
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-petrol p-7 text-snow">
              <p className="font-display text-2xl font-semibold">Get 20 prompts as a printable guide</p>
              <p className="mt-2 text-sm text-snow/75">
                Plus the weekly networking events list. Members get all 100 prompts, organized by stage of the search.
              </p>
              <div className="mt-5">
                <LeadForm source="prompt-guide" cta="Send me the guide" light doneMessage="On its way. Check your inbox in a few minutes." />
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <ol className="grid gap-5 md:grid-cols-2">
          {prompts.map((p, i) => (
            <li key={p.title} className="flex flex-col rounded-2xl bg-snow p-6 ring-1 ring-line">
              <p className="eyebrow">
                {i + 1}. {p.cat}
              </p>
              <h2 className="mt-2 text-xl font-semibold">{p.title}</h2>
              <p className="mt-3 rounded-2xl bg-white p-4 font-mono text-[0.85rem] leading-relaxed text-petrol-soft ring-1 ring-line">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand title="Prompts are a start. A hiring manager's eye is better." />
    </>
  );
}
