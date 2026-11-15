export const site = {
  name: "iBrag",
  tagline: "You earned it. Say it well.",
  description:
    "Hiring-manager-built career prep. iBrag helps you look like the obvious hire on paper, get found by the people who hire, and walk into the interview ready. Human, honest help for a hard process.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ibrag.netlify.app").replace(/\/$/, ""),
  locale: "en_US",
  email: "hello@ibrag.com",
  linkedin: "https://www.linkedin.com/company/ibrag",
  founders: {
    nicole: {
      name: "Nicole Irmo",
      role: "Co-founder · VP of Marketing and hiring manager",
      short: "VP of Marketing and hiring manager",
      initials: "NI",
      bio: "Nicole is a VP of Marketing who hires for her teams. She reads resumes against a rubric she builds from the job description, scores interviews the same way, and has seen every avoidable mistake more than once. iBrag's hiring-side playbook is hers.",
    },
    nick: {
      name: "Nick Irmo",
      role: "Co-founder · Digital marketing strategist",
      short: "Digital marketing strategist and entrepreneur",
      initials: "NI",
      bio: "Nick is a digital marketing strategist and entrepreneur who has built lead generation and brand programs across mortgage, financial services, HR technology and SaaS. He leads iBrag's product and marketing, and he knows how to make people findable.",
    },
  },
} as const;

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
