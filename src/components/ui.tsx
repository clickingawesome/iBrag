import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "teal" | "ghost" | "light" | "coral";

/** Design system v2: citron primary, petrol outline, teal solid, teal text action. All pills. */
const variants: Record<Variant, string> = {
  primary: "bg-citron text-petrol hover:bg-citron-deep",
  coral: "bg-citron text-petrol hover:bg-citron-deep",
  secondary: "bg-white text-petrol ring-[1.5px] ring-inset ring-petrol hover:bg-ice",
  outline: "bg-white text-petrol ring-[1.5px] ring-inset ring-petrol hover:bg-ice",
  teal: "bg-teal text-white hover:bg-teal-deep",
  ghost: "text-teal-deep hover:bg-ice",
  light: "bg-transparent text-white ring-[1.5px] ring-inset ring-white/80 hover:bg-white/10",
};

export function buttonClass(variant: Variant = "primary", size: "md" | "lg" = "md") {
  const sizes = size === "lg" ? "min-h-[52px] px-6 text-base" : "min-h-11 px-5 text-sm";
  return `inline-flex items-center justify-center gap-2 rounded-full font-extrabold transition-[background-color,transform] active:translate-y-px ${sizes} ${variants[variant]}`;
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
    cream: "bg-snow",
    sand: "bg-ice",
    white: "bg-white",
    ink: "bg-petrol text-snow",
    sage: "bg-ice",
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
      <circle cx="10" cy="10" r="10" className="fill-ice" />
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
              <Link href={item.href} className="hover:text-petrol hover:underline">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-petrol">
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
