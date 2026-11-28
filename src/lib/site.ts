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
      role: "Co-founder · Marketing executive & hiring manager",
      short: "Marketing executive & hiring manager",
      photo: "/images/founders/nicole-irmo.webp",
      site: "https://nicoleirmo.com",
      initials: "NI",
      bio: "Nicole is a marketing executive who hires for her teams. She reads resumes against a rubric she builds from the job description, scores interviews the same way, and has seen every avoidable mistake more than once. iBrag's hiring-side playbook is hers.",
    },
    nick: {
      name: "Nick Irmo",
      role: "Co-founder · Business owner & digital marketing expert",
      short: "Business owner & digital marketing expert",
      photo: "/images/founders/nick-irmo.webp",
      site: "https://irmomarketing.com",
      initials: "NI",
      bio: "Nick is a digital marketing strategist and entrepreneur who has built lead generation and brand programs across mortgage, financial services, HR technology and SaaS. He leads iBrag's product and marketing, and he knows how to make people findable.",
    },
  },
} as const;

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
