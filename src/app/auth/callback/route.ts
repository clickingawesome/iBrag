import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { REFERRAL_COOKIE, supabaseConfigured } from "@/lib/supabase/env";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "/dashboard";
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/dashboard";

  if (!supabaseConfigured || !code) {
    return NextResponse.redirect(`${origin}/login?error=auth`);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(`${origin}/login?error=auth`);
  }

  // Credit a referral if this visitor arrived through a friend's link.
  const ref = request.cookies.get(REFERRAL_COOKIE)?.value;
  const response = NextResponse.redirect(`${origin}${next}`);
  if (ref) {
    await supabase.rpc("claim_referral", { code: ref });
    response.cookies.delete(REFERRAL_COOKIE);
  }
  return response;
}
