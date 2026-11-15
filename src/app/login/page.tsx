import { Suspense } from "react";
import Link from "next/link";
import { GoogleSignIn } from "@/components/GoogleSignIn";
import { Wordmark } from "@/components/Logo";
import { pageMeta } from "@/lib/metadata";
import { supabaseConfigured } from "@/lib/supabase/env";

export const metadata = pageMeta({
  title: "Log in or create your account",
  description: "Sign in to iBrag with Google.",
  path: "/login",
  noindex: true,
});

export default function Login() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-page max-w-md">
        <div className="rounded-[2rem] bg-white p-8 shadow-soft ring-1 ring-line sm:p-10">
          <Wordmark className="text-3xl" />
          <h1 className="mt-6 text-3xl font-semibold">Welcome. Let&apos;s get you ready.</h1>
          <p className="mt-2 text-muted">Sign in or create your account in one step. No password to remember.</p>
          <div className="mt-8">
            <Suspense fallback={<div className="h-14 rounded-full bg-sand" />}>
              <GoogleSignIn configured={supabaseConfigured} />
            </Suspense>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-muted">
            By continuing you agree to our <Link href="/terms" className="underline">terms</Link> and{" "}
            <Link href="/privacy" className="underline">privacy policy</Link>. We never post anything without asking.
          </p>
        </div>
      </div>
    </section>
  );
}
