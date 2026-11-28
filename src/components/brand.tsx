import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Logo, SparkRays } from "./Logo";

/* ------------------------------------------------------------------ */
/* Icons: one 24px line set, 1.8 stroke, round caps. Colour from text. */
/* ------------------------------------------------------------------ */

const iconPaths = {
  target: "M12 21a9 9 0 1 1 6.4-15.4M12 16a4 4 0 1 1 2.8-6.8M12 12l8-8m0 0h-3.5M20 4v3.5",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  bars: "M5 20v-6M10 20V9M15 20v-9M20 20V4",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4",
  know: "M7 14a3.5 3.5 0 1 0 0 .01M17 14a3.5 3.5 0 1 0 0 .01M10.5 14h3M8 10.5 10 4h4l2 6.5",
  present: "M3 5h18v11H3zM12 16v4M8 20h8M12 8l1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 10.3l2-.3z",
  found: "M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13zM15.5 15.5 21 21",
  connect: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2.5 20c.3-3.2 2.5-5 5.5-5s5.200 1.800 5.500 5M13 15.300c.9-.2 1.900-.3 3-.3 3 0 5.200 1.800 5.500 5",
  win: "M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1.500 4.500 3.500 4.800M17 6h3c0 3-1.500 4.500-3.500 4.800M12 14v4M8 20h8",
  grow: "M12 21v-9M12 12c0-4 2.500-6.500 7-7 .3 4.500-2.500 7-7 7zM12 15c0-3-2-5-6-5.500-.3 3.500 2 5.500 6 5.500z",
  play: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.500v7l6-3.500z",
  cap: "M2 9l10-5 10 5-10 5zM6 11.500V16c1.500 1.500 3.500 2.300 6 2.300s4.500-.8 6-2.300v-4.500M22 9v5",
  flag: "M5 21V4M5 5h12l-2.500 3.500L17 12H5",
  star: "M12 3.500l2.600 5.300 5.900.9-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.9z",
  people: "M12 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM4.500 20c.5-3.800 3.300-6 7.500-6s7 2.200 7.500 6",
  coins: "M12 9c4.400 0 8-1.300 8-3s-3.600-3-8-3-8 1.300-8 3 3.600 3 8 3zM4 6v6c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12v6c0 1.700 3.600 3 8 3s8-1.300 8-3v-6",
  bolt: "M13 2 5 13.500h6L10 22l9-12.500h-6.500z",
  clipboard: "M8 5H5v16h14V5h-3M8 3h8v4H8zM8.500 12l1.500 1.500 3-3M8.500 17l1.500 1.500 3-3M15 13h1M15 18h1",
  crown: "M3 8l4.500 4L12 5l4.500 7L21 8l-2 10H5z",
} as const;

export type IconName = keyof typeof iconPaths;

export function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={iconPaths[name]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Icon on a soft tile. The standard way to lead a card. */
export function IconTile({ name, tone = "teal" }: { name: IconName; tone?: "teal" | "citron" }) {
  return (
    <span
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone === "teal" ? "bg-teal-tint text-teal-deep" : "bg-citron text-petrol"}`}
    >
      <Icon name={name} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Brand marks                                                         */
/* ------------------------------------------------------------------ */

/** Hand-drawn citron underline. Sits under a name, a title or the last line of a headline. */
export function Squiggle({ className = "w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" aria-hidden="true" preserveAspectRatio="none" className={`block h-2.5 text-citron ${className}`}>
      <path d="M3 8.500C22 3.500 44 3 62 5.500s38 2.500 55-1.500" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** Headline with the logo's spark rays set off its top-right corner. */
export function SparkHeading({
  as: H = "h2",
  children,
  className = "",
  raysClassName = "text-citron-deep",
}: {
  as?: "h1" | "h2";
  children: ReactNode;
  className?: string;
  raysClassName?: string;
}) {
  return (
    <H className={`relative inline-block ${className}`}>
      {children}
      <SparkRays className={`pointer-events-none absolute -right-[0.95em] -top-[0.55em] h-[0.95em] w-[1.15em] ${raysClassName}`} />
    </H>
  );
}

/* ------------------------------------------------------------------ */
/* Founders strip                                                      */
/* ------------------------------------------------------------------ */

export function FoundersStrip() {
  const people = [
    { key: "nicole-irmo", f: site.founders.nicole },
    { key: "nick-irmo", f: site.founders.nick },
  ];
  return (
    <div className="grid items-center gap-8 rounded-3xl bg-ice px-6 py-8 sm:px-10 lg:grid-cols-[1fr_1.15fr_1.15fr] lg:gap-0 lg:py-9">
      <div className="lg:pr-10">
        <h2 className="text-[1.75rem] font-semibold leading-[1.12] sm:text-[2rem]">
          Built from the hiring side of the desk.
        </h2>
        <Squiggle className="mt-2 w-36" />
      </div>
      {people.map(({ key, f }) => (
        <Link
          key={key}
          href={`/about#${key}`}
          className="group flex items-center gap-5 lg:border-l-[1.5px] lg:border-teal/50 lg:pl-10"
        >
          <Image
            src={f.photo}
            alt={`Portrait of ${f.name}`}
            width={112}
            height={112}
            className="h-24 w-24 shrink-0 rounded-2xl object-cover shadow-soft sm:h-28 sm:w-28"
          />
          <span>
            <span className="block font-display text-2xl font-semibold leading-tight group-hover:underline group-hover:underline-offset-4">{f.name}</span>
            <span className="mt-1 block max-w-[13rem] text-[1.02rem] leading-snug text-petrol-soft">{f.short}</span>
            <Squiggle className="mt-2 w-20" />
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Product visuals (illustrative, drawn in code)                       */
/* ------------------------------------------------------------------ */

export function ScoreRing({ value = 82, size = 64, label, fluid = false }: { value?: number; size?: number; label?: string; fluid?: boolean }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg
      viewBox="0 0 64 64"
      {...(fluid ? {} : { width: size, height: size })}
      role="img"
      aria-label={label ?? `Example score: ${value} percent`}
      className={fluid ? "h-full w-full" : "shrink-0"}
    >
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--color-ice)" strokeWidth="7" />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${(value / 100) * c} ${c}`}
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="37" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--color-petrol)" fontFamily="var(--font-sans)">
        {value}%
      </text>
    </svg>
  );
}

const sidebar = ["Dashboard", "Brag Sheet", "Rubric Match", "Interview Prep", "Receipts Vault"];

/** The laptop in the hero: a sample of the member dashboard, labelled as an example. */
export function HeroDashboard() {
  return (
    <div className="@container relative mx-auto w-full max-w-[640px]">
      <div className="relative pt-[9%]">
      {/* Teal arch behind the laptop */}
      <div aria-hidden="true" className="absolute inset-x-[4%] bottom-2 top-0 rounded-t-full bg-teal" />
      <SparkRays className="absolute -right-1 -top-[3%] h-[11cqw] w-[13cqw] text-citron-deep sm:-right-6" />
      <div
        role="img"
        aria-label="Sample iBrag dashboard on a laptop: a Rubric Match score of 82 percent, 12 receipts with 3 added this month, and two suggested next steps."
        className="relative mx-[5%]"
        style={{ fontSize: "clamp(6px, 2.3cqw, 14px)" }}
      >
        <div className="overflow-hidden rounded-[1.6em] border-[0.75em] border-ink bg-white shadow-lift">
          <div className="flex" aria-hidden="true">
            <div className="w-[27%] bg-snow p-[1em]">
              <Logo className="h-[2.6em]" />
              <ul className="mt-[1.2em] space-y-[0.35em]">
                {sidebar.map((s, i) => (
                  <li
                    key={s}
                    className={`flex items-center gap-[0.6em] rounded-[0.6em] px-[0.7em] py-[0.55em] text-[0.82em] font-semibold ${i === 0 ? "bg-citron text-petrol" : "text-petrol-soft"}`}
                  >
                    <span className={`h-[0.9em] w-[0.9em] rounded-[0.2em] border-[0.14em] ${i === 0 ? "border-petrol" : "border-petrol-soft/70"}`} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 p-[1.3em]">
              <p className="font-display text-[1.45em] font-semibold leading-tight">Your career, in progress.</p>
              <div className="mt-[0.9em] grid grid-cols-2 gap-[0.8em]">
                <div className="rounded-[0.9em] p-[0.9em] ring-1 ring-line">
                  <p className="text-[0.85em] font-extrabold">Rubric Match</p>
                  <div className="mt-[0.5em] flex items-center gap-[0.7em]">
                    <span className="block h-[4em] w-[4em] shrink-0">
                      <ScoreRing fluid />
                    </span>
                    <span className="text-[0.95em] font-extrabold leading-tight text-teal-deep">
                      Strong
                      <br />
                      match
                    </span>
                  </div>
                </div>
                <div className="rounded-[0.9em] p-[0.9em] ring-1 ring-line">
                  <p className="text-[0.85em] font-extrabold">Your Receipts</p>
                  <p className="font-display text-[2.3em] font-semibold leading-none">12</p>
                  <p className="mt-[0.45em] inline-block rounded-full bg-citron px-[0.9em] py-[0.25em] text-[0.72em] font-extrabold">3 added this month</p>
                </div>
              </div>
              <p className="mt-[1em] text-[0.85em] font-extrabold">Next steps for you</p>
              <ul className="mt-[0.5em] space-y-[0.4em]">
                {["Add measurable results to your Brag Sheet", "Practice interview responses"].map((t) => (
                  <li key={t} className="flex items-center gap-[0.7em] rounded-[0.7em] bg-snow px-[0.8em] py-[0.6em] text-[0.78em] font-semibold">
                    <span className="grid h-[1.3em] w-[1.3em] place-items-center rounded-[0.3em] bg-citron text-[0.8em] font-extrabold">✓</span>
                    <span className="flex-1">{t}</span>
                    <span className="text-muted">›</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Laptop base */}
        <div aria-hidden="true" className="relative -mx-[6%] h-[1.1em] rounded-b-[1.4em] rounded-t-[0.2em] bg-gradient-to-b from-[#dfe6e8] to-[#b9c6ca] shadow-soft">
          <span className="absolute left-1/2 top-0 h-[0.35em] w-[14%] -translate-x-1/2 rounded-b-full bg-[#a9b8bd]" />
        </div>
      </div>
      </div>
      <p className="relative mt-3 text-center text-xs text-muted">Sample dashboard. Your numbers will be your own.</p>
    </div>
  );
}

/** Small drawn previews that sit at the bottom of the tool cards. */
export function MiniVisual({ kind }: { kind: "match" | "page" | "reel" | "dossier" | "levels" }) {
  const frame = "mt-auto h-[84px] rounded-xl bg-snow ring-1 ring-line";
  if (kind === "match")
    return (
      <div className={`${frame} flex items-center gap-3 px-4`}>
        <ScoreRing size={56} />
        <div className="flex-1">
          <p className="text-sm font-extrabold">Role match</p>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ice">
            <div className="h-full w-[82%] rounded-full bg-teal" />
          </div>
        </div>
      </div>
    );
  if (kind === "page")
    return (
      <div className={`${frame} px-4 py-3`} aria-hidden="true">
        <Logo className="h-5" />
        <div className="mt-2 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-ice-deep/60" />
          <div className="h-1.5 w-4/5 rounded-full bg-ice-deep/60" />
          <div className="h-1.5 w-3/5 rounded-full bg-ice-deep/60" />
        </div>
      </div>
    );
  if (kind === "reel")
    return (
      <div className={`${frame} relative overflow-hidden bg-teal-tint`} aria-hidden="true">
        <svg viewBox="0 0 200 84" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 62 40 38l28 18 34-30 44 34 54-22v46H0z" fill="var(--color-teal)" opacity=".28" />
          <path d="M0 74 52 52l40 16 46-22 62 20v18H0z" fill="var(--color-teal)" opacity=".4" />
        </svg>
        <span className="absolute left-1/2 top-[42%] grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-teal-deep shadow-soft">
          <svg viewBox="0 0 12 12" className="ml-0.5 h-3.5 w-3.5">
            <path d="M2.500 1.500v9l8-4.500z" fill="currentColor" />
          </svg>
        </span>
        <span className="absolute inset-x-3 bottom-2 h-1 rounded-full bg-white/80">
          <span className="block h-full w-1/3 rounded-full bg-teal-deep" />
        </span>
      </div>
    );
  if (kind === "dossier")
    return (
      <div className={`${frame} space-y-2 px-4 py-3`} aria-hidden="true">
        {[100, 80, 64].map((w) => (
          <div key={w} className="flex items-center gap-2">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-teal text-[9px] font-black text-white">✓</span>
            <span className="h-1.5 rounded-full bg-ice-deep/60" style={{ width: `${w - 20}%` }} />
          </div>
        ))}
      </div>
    );
  return (
    <div className={`${frame} flex items-end justify-center gap-2 px-4 pb-3`} aria-hidden="true">
      {[18, 30, 42].map((h, i) => (
        <span key={h} className="w-7 rounded-t-md" style={{ height: h, background: ["var(--color-ice-deep)", "#5fb3b5", "var(--color-teal)"][i] }} />
      ))}
      <span className="relative w-7 rounded-t-md bg-teal-deep" style={{ height: 54 }}>
        <svg viewBox="0 0 14 18" className="absolute -top-[18px] left-1/2 h-[18px] w-3.5">
          <path d="M1 18V1" stroke="var(--color-petrol)" strokeWidth="1.600" />
          <path d="M1 1.500h11L9 5l3 3.500H1z" fill="var(--color-citron-deep)" />
        </svg>
      </span>
    </div>
  );
}

/** Sunrise over a winding path. Used beside the "guide and coach" message. */
export function PathIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 280" role="img" aria-label="A winding path through green hills toward a rising sun" className={className}>
      <defs>
        <clipPath id="path-art-clip">
          <rect width="480" height="280" rx="28" />
        </clipPath>
      </defs>
      <g clipPath="url(#path-art-clip)">
        <rect width="480" height="280" fill="var(--color-ice)" />
        <circle cx="318" cy="118" r="46" fill="var(--color-citron)" />
        <g stroke="var(--color-citron-deep)" strokeWidth="7" strokeLinecap="round">
          <path d="M318 46v-20M262 62l-13-15M374 62l13-15M238 104l-19-6M398 104l19-6" />
        </g>
        <path d="M0 176c70-52 150-58 232-22 76 33 150 26 248-34v160H0z" fill="var(--color-teal)" opacity=".32" />
        <path d="M0 208c88-46 176-44 262-8 78 32 142 20 218-22v102H0z" fill="var(--color-teal)" opacity=".62" />
        <path d="M0 236c96-34 198-28 290 4 70 24 128 18 190-10v50H0z" fill="var(--color-teal-deep)" />
        <path d="M168 280c28-42 150-40 150-74 0-18-28-18-24-34h9c-1 13 36 12 40 36 5 36-88 34-96 72z" fill="var(--color-citron-soft)" />
        <g fill="var(--color-petrol)">
          <path d="M64 280c2-34 10-58 22-74 4 26 0 52-8 74zM92 280c8-28 20-46 36-56-2 24-10 42-24 56zM402 280c-2-26 4-46 16-60 6 22 2 42-6 60zM428 280c6-22 16-36 30-44-2 20-8 34-20 44z" opacity=".9" />
        </g>
      </g>
    </svg>
  );
}
