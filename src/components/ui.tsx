import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light" | "coral";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-cream hover:bg-ink-soft shadow-soft",
  coral: "bg-coral text-ink hover:bg-coral-soft",
  secondary: "bg-white text-ink ring-1 ring-line hover:ring-ink/30 hover:bg-cream",
  ghost: "text-ink hover:bg-sand",
  light: "bg-cream text-ink hover:bg-white",
};

export function buttonClass(variant: Variant = "primary", size: "md" | "lg" = "md") {
  const sizes = size === "lg" ? "px-6 py-3.5 text-base" : "px-5 py-2.5 text-sm";
  return `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ${sizes} ${variants[variant]}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: { href: string; variant?: Variant; size?: "md" | "lg"; className?: string; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  "href" | "className" | "children"
>) {
  return (
    <Link href={href} className={`${buttonClass(variant, size)} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function Section({
  children,
  className = "",
  id,
  tone = "cream",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "cream" | "sand" | "white" | "ink" | "sage";
}) {
  const tones = {
    cream: "bg-cream",
    sand: "bg-sand",
    white: "bg-white",
    ink: "bg-ink text-cream",
    sage: "bg-sage-soft",
  };
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-24 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  as = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  const H = as;
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <H className={`${as === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl"} font-semibold leading-[1.1] text-balance`}>
        {title}
      </H>
      {intro ? <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{intro}</p> : null}
    </div>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-5 w-5 shrink-0 ${className}`}>
      <circle cx="10" cy="10" r="10" className="fill-sage-soft" />
      <path d="M6 10.5l2.5 2.5L14 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-4 w-4 ${className}`}>
      <path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="hover:text-ink hover:underline">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.name}
              </span>
            )}
            {i < items.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
