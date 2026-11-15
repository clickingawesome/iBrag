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
      <p role="status" className={`rounded-2xl px-4 py-3 text-sm font-medium ${light ? "bg-snow/10 text-snow" : "bg-ice text-teal"}`}>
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
          light ? "bg-snow/10 text-snow placeholder:text-snow/50 ring-snow/20 focus:ring-snow/60" : "bg-white text-petrol ring-line focus:ring-petrol/40"
        }`}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60 ${
          light ? "bg-citron text-petrol hover:bg-citron-soft" : "bg-petrol text-snow hover:bg-petrol-soft"
        }`}
      >
        {status === "sending" ? "Sending…" : cta}
      </button>
      {status === "error" ? (
        <p role="alert" className="text-sm text-teal-deep sm:basis-full">
          Something went wrong. Please try again.
        </p>
      ) : null}
    </form>
  );
}

export function NewsletterForm() {
  return <LeadForm source="newsletter" cta="Subscribe" doneMessage="You're in. See you Thursday." light />;
}
