import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { NewsletterForm } from "./LeadForm";

const cols = [
  {
    title: "Product",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/features/rubric-match", label: "Rubric Match" },
      { href: "/features/interview-prep", label: "Interview Prep Pack" },
      { href: "/features/brag-page", label: "Brag Page" },
      { href: "/features/personal-brand", label: "Personal brand" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Who it's for",
    links: [
      { href: "/for/job-seekers", label: "Job seekers" },
      { href: "/for/career-changers", label: "Career changers" },
      { href: "/for/rising-leaders", label: "Rising leaders" },
      { href: "/for/returning-to-work", label: "Returning to work" },
      { href: "/for/client-facing-pros", label: "Client-facing pros" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/quizzes", label: "Free quizzes" },
      { href: "/resources/prompt-guide", label: "Free prompt guide" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/referrals", label: "Refer a friend" },
      { href: "/partners", label: "Partner program" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-petrol text-snow">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="reversed" className="h-14" />
            <p className="mt-4 max-w-sm text-snow/75">
              This is hard. We get it. We&apos;ve been on the other side of the table, and we&apos;re here to help you find the way.
            </p>
            <div className="mt-6 max-w-sm">
              <p className="mb-2 text-sm font-semibold">The Hiring Desk, every Thursday</p>
              <NewsletterForm />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-semibold text-snow">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-snow/70 hover:text-snow">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-snow/15 pt-6 text-sm text-snow/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 iBrag. You earned it. Say it well. Built by Nicole and Nick Irmo.</p>
          <div className="flex gap-5">
            <a href={site.linkedin} rel="noopener" target="_blank" className="hover:text-snow">
              LinkedIn
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-snow">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
