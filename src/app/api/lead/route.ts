import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseConfigured, supabaseKey, supabaseUrl } from "@/lib/supabase/env";

const SOURCES = new Set(["newsletter", "prompt-guide", "quiz-work-style", "quiz-interview-ready", "partners", "contact", "waitlist"]);

export async function POST(request: Request) {
  let body: { email?: string; source?: string; detail?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const source = String(body.source ?? "");
  const detail = body.detail ? String(body.detail).slice(0, 500) : null;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !SOURCES.has(source)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
  }

  if (!supabaseConfigured) {
    // Database not connected yet (preview builds). Accept the submission so the UI flow can be tested.
    console.info("[lead] Supabase not configured; lead not stored", { source });
    return NextResponse.json({ ok: true, stored: false });
  }

  const supabase = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
  const { error } = await supabase.from("leads").insert({ email, source, detail });
  if (error) {
    console.error("[lead] insert failed", error.message);
    return NextResponse.json({ ok: false, error: "Could not save right now." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, stored: true });
}
