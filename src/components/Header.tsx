"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoLink } from "./Logo";
import { Arrow, buttonClass } from "./ui";

type MenuLink = { href: string; label: string; line?: string };
type Panel = {
  label: string;
  columns: { title: string; links: MenuLink[] }[];
  card?: { href: string; eyebrow: string; title: string; body: string; image: string; alt: string };
};

const panels: Panel[] = [
  {
    label: "Features",
    columns: [
      {
        title: "Know & present",
        links: [
          { href: "/features/career-assessment", label: "Career assessment", line: "Find the roles that fit" },
          { href: "/features/rubric-match", label: "Rubric Match", line: "Score your resume like a hiring manager" },
          { href: "/features/brag-sheet", label: "Brag Sheet & Numbers Check", line: "A resume with numbers that hold up" },
          { href: "/features/brag-page", label: "Brag Page", line: "Your site, portfolio and link page" },
        ],
      },
      {
        title: "Get found & connect",
        links: [
          { href: "/features/personal-brand", label: "Personal brand", line: "Look good when they Google you" },
          { href: "/features/brag-reel", label: "Brag Reel video intro", line: "A 60-second 'meet me' video" },
          { href: "/features/networking", label: "Networking", line: "Scripts and events, less awkward" },
        ],
      },
      {
        title: "Win the room & grow",
        links: [
          { href: "/features/interview-prep", label: "Interview Prep Pack", line: "Know the questions first" },
          { href: "/features/company-dossier", label: "Company Dossier", line: "Study the company in 20 minutes" },
          { href: "/features/practice-interviews", label: "Practice interviews", line: "AI voice practice, human review" },
          { href: "/features/brag-levels", label: "Brag Levels", line: "Level up as you add wins" },
        ],
      },
    ],
    card: {
      href: "/how-it-works",
      eyebrow: "How it works",
      title: "From stuck to hired, in six stages",
      body: "See the whole path, built from the hiring side of the desk.",
      image: "/images/resume-review.webp",
      alt: "A hiring manager reviewing a resume with a candidate at a cafe",
    },
  },
  {
    label: "Who it's for",
    columns: [
      {
        title: "Wherever you are",
        links: [
          { href: "/for/job-seekers", label: "Job seekers", line: "Out of work or about to be" },
          { href: "/for/career-changers", label: "Career changers", line: "Moving into a new field" },
          { href: "/for/rising-leaders", label: "Rising leaders", line: "Employed and aiming higher" },
        ],
      },
      {
        title: " ",
        links: [
          { href: "/for/returning-to-work", label: "Returning to work", line: "Back after a gap, or to the office" },
          { href: "/for/client-facing-pros", label: "Client-facing pros", line: "Loan officers, realtors, creatives" },
          { href: "/partners", label: "Partners", line: "Resume writers, recruiters, coaches" },
        ],
      },
    ],
    card: {
      href: "/quizzes/interview-ready",
      eyebrow: "Free · 2 minutes",
      title: "How interview-ready are you?",
      body: "A quick, honest self-check built from what hiring managers see every week.",
      image: "/images/video-interview.webp",
      alt: "A candidate on a video interview at a home desk",
    },
  },
  {
    label: "Resources",
    columns: [
      {
        title: "Learn",
        links: [
          { href: "/blog", label: "Blog", line: "Straight talk from the hiring side" },
          { href: "/resources/prompt-guide", label: "Free prompt guide", line: "20 AI prompts for your search" },
          { href: "/faq", label: "FAQ", line: "Answers to common questions" },
          { href: "/about", label: "About us", line: "Meet Nicole and Nick" },
        ],
      },
      {
        title: "Free quizzes",
        links: [
          { href: "/quizzes/work-style", label: "Work style quiz", line: "Remote, hybrid or office?" },
          { href: "/quizzes/interview-ready", label: "Interview readiness check", line: "Your score and what to fix" },
          { href: "/referrals", label: "Refer a friend", line: "Give help, get a free month" },
        ],
      },
    ],
    card: {
      href: "/blog/networking-when-its-awkward",
      eyebrow: "Popular article",
      title: "Networking is awkward. Here's how to do it anyway.",
      body: "Scripts for the most uncomfortable moments.",
      image: "/images/blog/networking.webp",
      alt: "Illustration of people at a casual networking event",
    },
  },
];

const simpleLinks = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

export function Header() {
  const [open, setOpen] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState<number | null>(null);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const enter = (i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-petrol focus:px-3 focus:py-2 focus:text-snow">
        Skip to content
      </a>
      <div ref={navRef} className="container-page flex h-[4.5rem] items-center justify-between gap-6" onMouseLeave={leave}>
        <LogoLink />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {panels.map((p, i) => (
              <li key={p.label} onMouseEnter={() => enter(i)}>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`mega-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-bold transition-colors ${
                    open === i ? "bg-ice text-petrol" : "text-petrol hover:text-teal-deep"
                  }`}
                >
                  {p.label}
                  <svg viewBox="0 0 12 12" aria-hidden="true" className={`h-3 w-3 transition-transform ${open === i ? "rotate-180" : ""}`}>
                    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            ))}
            {simpleLinks.map((l) => (
              <li key={l.href} onMouseEnter={() => setOpen(null)}>
                <Link
                  href={l.href}
                  className={`rounded-full px-3.5 py-2 text-[0.95rem] font-bold ${pathname === l.href ? "text-teal-deep" : "text-petrol hover:text-teal-deep"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className={buttonClass("outline")}>
            Log in
          </Link>
          <Link href="/pricing" className={buttonClass("primary")}>
            Get started
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-line lg:hidden"
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          onClick={() => setMobile(!mobile)}
        >
          <span className="sr-only">{mobile ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
            {mobile ? (
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>

        {/* Desktop mega panels: always in the HTML (crawlable), shown on hover or click. */}
        {panels.map((p, i) => (
          <div
            key={p.label}
            id={`mega-${i}`}
            hidden={open !== i}
            onMouseEnter={() => enter(i)}
            className="absolute inset-x-0 top-[4.5rem] hidden border-b border-line bg-white shadow-lift lg:block"
          >
            <div className="container-page grid grid-cols-12 gap-8 py-10">
              <div className={`grid gap-8 ${p.card ? "col-span-8" : "col-span-12"}`} style={{ gridTemplateColumns: `repeat(${p.columns.length}, minmax(0, 1fr))` }}>
                {p.columns.map((col) => (
                  <div key={col.title + col.links[0].href}>
                    <p className="eyebrow mb-4 text-muted" aria-hidden={col.title.trim() === "" ? true : undefined}>
                      {col.title}
                    </p>
                    <ul className="space-y-1">
                      {col.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="group block rounded-2xl px-3 py-2.5 -mx-3 hover:bg-ice">
                            <span className="flex items-center gap-1.5 font-extrabold text-petrol">
                              {l.label}
                              <Arrow className="opacity-0 transition-opacity group-hover:opacity-100" />
                            </span>
                            {l.line ? <span className="mt-0.5 block text-sm text-muted">{l.line}</span> : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {p.card ? (
                <Link href={p.card.href} className="group col-span-4 overflow-hidden rounded-2xl bg-snow ring-1 ring-line hover:shadow-soft">
                  <div className="relative aspect-[16/9]">
                    <Image src={p.card.image} alt={p.card.alt} fill sizes="400px" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="eyebrow">{p.card.eyebrow}</p>
                    <p className="mt-1.5 font-display text-xl font-semibold leading-snug">{p.card.title}</p>
                    <p className="mt-1.5 text-sm text-muted">{p.card.body}</p>
                  </div>
                </Link>
              ) : null}
            </div>
          </div>
        ))}
      </div>

    </header>

      {/* Mobile drawer */}
      <div id="mobile-menu" hidden={!mobile} className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto overscroll-contain bg-snow lg:hidden">
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="divide-y divide-line">
            {panels.map((p, i) => (
              <li key={p.label} className="py-2">
                <button
                  type="button"
                  aria-expanded={mobileSection === i}
                  onClick={() => setMobileSection(mobileSection === i ? null : i)}
                  className="flex w-full items-center justify-between py-3 text-left text-lg font-semibold"
                >
                  {p.label}
                  <span aria-hidden="true" className={`transition-transform ${mobileSection === i ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                <ul hidden={mobileSection !== i} className="space-y-1 pb-3">
                  {p.columns.flatMap((c) => c.links).map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="block rounded-xl px-3 py-2.5 hover:bg-white">
                        <span className="font-medium">{l.label}</span>
                        {l.line ? <span className="block text-sm text-muted">{l.line}</span> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            {simpleLinks.map((l) => (
              <li key={l.href} className="py-2">
                <Link href={l.href} className="block py-3 text-lg font-semibold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/pricing" className={buttonClass("primary", "lg")}>
              Get started
            </Link>
            <Link href="/login" className={buttonClass("secondary", "lg")}>
              Log in
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
