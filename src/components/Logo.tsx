import Link from "next/link";
import { ACCENT_PATH, RAYS_PATH, WORDMARK_PATH } from "./logo-paths";

type Tone = "primary" | "reversed" | "petrol" | "white";

const fills: Record<Tone, { word: string; accent: string }> = {
  primary: { word: "#193F52", accent: "#D8E975" },
  reversed: { word: "#FFFFFF", accent: "#D8E975" },
  petrol: { word: "#193F52", accent: "#193F52" },
  white: { word: "#FFFFFF", accent: "#FFFFFF" },
};

/**
 * The iBrag Spark logo. Sized by height through className (for example "h-10");
 * width follows the artwork. Never stretch, recolor or rearrange the rays.
 */
export function Logo({ tone = "primary", className = "h-10", title = "iBrag" }: { tone?: Tone; className?: string; title?: string }) {
  const f = fills[tone];
  return (
    <svg viewBox="6 2 386 178" role="img" aria-label={title} className={`w-auto ${className}`}>
      <path fill={f.word} fillRule="evenodd" d={WORDMARK_PATH} />
      <path fill={f.accent} fillRule="evenodd" d={ACCENT_PATH} />
    </svg>
  );
}

/** Kept for older call sites: renders the Spark logo at roughly the surrounding text size. */
export function Wordmark({ className = "", light = false }: { className?: string; light?: boolean }) {
  return <Logo tone={light ? "reversed" : "primary"} className={`h-12 ${className}`} />;
}

export function LogoLink({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="iBrag home" className="inline-flex shrink-0 items-center rounded-md">
      <Logo tone={light ? "reversed" : "primary"} className="h-10 sm:h-11" />
    </Link>
  );
}

/**
 * The four rays from the logo, used as a decorative accent beside headlines.
 * Colour comes from the text colour, so set it with a text-* class.
 */
export function SparkRays({ className = "h-8 w-8 text-citron" }: { className?: string }) {
  return (
    <svg viewBox="284 2 106 87" aria-hidden="true" className={className}>
      <path fill="currentColor" fillRule="evenodd" d={RAYS_PATH} />
    </svg>
  );
}

/** Small spark used inline as a bullet or label mark. */
export function Sparkle({ className = "" }: { className?: string }) {
  return <SparkRays className={className} />;
}
