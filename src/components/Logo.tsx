import Link from "next/link";

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 0c.6 5.9 2.6 9.6 12 12-9.4 2.4-11.4 6.1-12 12-.6-5.9-2.6-9.6-12-12C9.4 9.6 11.4 5.9 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Working wordmark (concept A): serif "iBrag" with a coral sparkle as the dot of the i. */
export function Wordmark({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={`relative inline-flex items-baseline font-display font-semibold tracking-tight ${light ? "text-cream" : "text-ink"} ${className}`}
    >
      <span className="relative">
        ı
        <Sparkle className="absolute left-1/2 -top-[0.08em] h-[0.42em] w-[0.42em] -translate-x-[45%] text-coral" />
      </span>
      Brag
    </span>
  );
}

export function LogoLink({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="iBrag home" className="inline-flex items-center rounded-md">
      <Wordmark className="text-[1.7rem] leading-none" light={light} />
    </Link>
  );
}
