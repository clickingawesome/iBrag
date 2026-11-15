"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

async function submitLead(email: string, source: string, detail?: string) {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, source, detail }),
  });
  if (!res.ok) throw new Error("failed");
}

export function LeadForm({
  source,
  detail,
  cta = "Send it to me",
  doneMessage = "Done. Check your inbox in a few minutes.",
  light = false,
}: {
  source: string;
  detail?: string;
  cta?: string;
  doneMessage?: string;
  light?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      await submitLead(email, source, detail);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p role="status" className={`rounded-2xl px-4 py-3 text-sm font-medium ${light ? "bg-cream/10 text-cream" : "bg-sage-soft text-sage-deep"}`}>
        {doneMessage}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
      <label htmlFor={`email-${source}`} className="sr-only">
        Email address
      </label>
      <input
        id={`email-${source}`}
        type="email"
        required
        autoComplete="email"
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`min-w-0 flex-1 rounded-full px-4 py-2.5 text-sm outline-none ring-1 ${
          light ? "bg-cream/10 text-cream placeholder:text-cream/50 ring-cream/20 focus:ring-cream/60" : "bg-white text-ink ring-line focus:ring-ink/40"
        }`}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60 ${
          light ? "bg-coral text-ink hover:bg-coral-soft" : "bg-ink text-cream hover:bg-ink-soft"
        }`}
      >
        {status === "sending" ? "Sending…" : cta}
      </button>
      {status === "error" ? (
        <p role="alert" className="text-sm text-coral-deep sm:basis-full">
          Something went wrong. Please try again.
        </p>
      ) : null}
    </form>
  );
}

export function NewsletterForm() {
  return <LeadForm source="newsletter" cta="Subscribe" doneMessage="You're in. See you Thursday." light />;
}
