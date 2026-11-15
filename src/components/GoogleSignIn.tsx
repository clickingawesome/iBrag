"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { LeadForm } from "./LeadForm";

export function GoogleSignIn({ configured }: { configured: boolean }) {
  const params = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const plan = params.get("plan");
  const next = params.get("next") ?? (plan ? `/dashboard?plan=${plan}` : "/dashboard");
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  const authError = params.get("error");

  async function signIn() {
    setBusy(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`,
        queryParams: { prompt: "select_account" },
      },
    });
    if (error) {
      setError("We couldn't start Google sign-in. Please try again.");
      setBusy(false);
    }
  }

  if (!configured) {
    return (
      <div className="rounded-2xl bg-ice p-5 text-sm leading-relaxed">
        <p className="font-semibold">Sign-in opens at launch.</p>
        <p className="mb-4 mt-1 text-petrol-soft">
          Accounts aren&apos;t connected on this preview yet. Join the founding list{plan ? ` for ${plan.replace(/-/g, " ")}` : ""} and we&apos;ll
          tell you the moment they open, with your founding-member bonus.
        </p>
        <LeadForm source="waitlist" detail={plan ?? undefined} cta="Hold my spot" doneMessage="You're on the founding list. We'll be in touch." />
      </div>
    );
  }

  return (
    <div>
      {authError || error ? (
        <p role="alert" className="mb-4 rounded-2xl bg-citron-soft px-4 py-3 text-sm text-petrol">
          {error ?? "Sign-in didn't finish. Please try again."}
        </p>
      ) : null}
      <button
        type="button"
        onClick={signIn}
        disabled={busy}
        className="flex w-full items-center justify-center gap-3 rounded-full bg-white px-5 py-3.5 font-semibold text-petrol shadow-soft ring-1 ring-line hover:ring-petrol/30 disabled:opacity-60"
      >
        <svg viewBox="0 0 48 48" aria-hidden="true" className="h-5 w-5">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
        {busy ? "Opening Google…" : "Continue with Google"}
      </button>
    </div>
  );
}
