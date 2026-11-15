import Link from "next/link";

/** Eight-spoke spark from the approved "original spark" logo direction (placeholder geometry). */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
        <path d="M12 2.5v19" />
        <path d="M2.5 12h19" />
        <path d="M5.3 5.3l13.4 13.4" />
        <path d="M18.7 5.3L5.3 18.7" />
      </g>
    </svg>
  );
}

/**
 * Placeholder typographic lockup: Fraunces "iBrag" with the spark set high after the g.
 * Swap for the vector master of the chosen Spark logo once it exists.
 */
export function Wordmark({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-start font-display font-semibold tracking-[-0.04em] ${light ? "text-snow" : "text-petrol"} ${className}`}
    >
      iBrag
      <Sparkle className={`ml-[0.12em] -mt-[0.18em] h-[0.5em] w-[0.5em] -rotate-[17deg] ${light ? "text-citron" : "text-spark"}`} />
    </span>
  );
}

export function LogoLink({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="iBrag home" className="inline-flex items-center rounded-md">
      <Wordmark className="text-[1.85rem] leading-none" light={light} />
    </Link>
  );
}
