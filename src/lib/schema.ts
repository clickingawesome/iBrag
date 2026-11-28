import { absoluteUrl, site } from "./site";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/brand/logo-a-wordmark.webp"),
  description: site.description,
  slogan: site.tagline,
  founder: [
    { "@type": "Person", "@id": absoluteUrl("/about#nicole-irmo"), name: site.founders.nicole.name },
    { "@type": "Person", "@id": absoluteUrl("/about#nick-irmo"), name: site.founders.nick.name },
  ],
  sameAs: [site.linkedin],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  url: site.url,
  name: site.name,
  publisher: { "@id": absoluteUrl("/#organization") },
  inLanguage: "en-US",
};

export function personSchema(key: "nicole" | "nick") {
  const f = site.founders[key];
  const id = key === "nicole" ? "nicole-irmo" : "nick-irmo";
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl(`/about#${id}`),
    name: f.name,
    jobTitle: f.short,
    image: absoluteUrl(f.photo),
    sameAs: [f.site],
    description: f.bio,
    worksFor: { "@id": absoluteUrl("/#organization") },
    url: absoluteUrl(`/about#${id}`),
    knowsAbout:
      key === "nicole"
        ? ["Hiring", "Interviewing", "Resume screening", "Marketing leadership", "Career development"]
        : ["Digital marketing", "Personal branding", "Lead generation", "LinkedIn", "Networking"],
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
