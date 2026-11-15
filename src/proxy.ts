import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { REFERRAL_COOKIE, supabaseConfigured, supabaseKey, supabaseUrl } from "@/lib/supabase/env";

const REF_PATTERN = /^[a-z0-9]{4,16}$/i;

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  // 1. Remember a referral code (?ref=CODE) for 30 days so it can be credited at sign-up.
  const ref = request.nextUrl.searchParams.get("ref");
  if (ref && REF_PATTERN.test(ref) && !request.cookies.get(REFERRAL_COOKIE)) {
    response.cookies.set(REFERRAL_COOKIE, ref.toLowerCase(), {
      maxAge: 60 * 60 * 24 * 30,
      sameSite: "lax",
      path: "/",
    });
  }

  const path = request.nextUrl.pathname;
  const isAppRoute = path.startsWith("/dashboard") || path.startsWith("/auth") || path === "/login";
  if (!supabaseConfigured || !isAppRoute) return response;

  // 2. Keep the Supabase session fresh on app routes.
  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        const refCookie = response.cookies.get(REFERRAL_COOKIE);
        response = NextResponse.next({ request });
        if (refCookie) response.cookies.set(refCookie);
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data } = await supabase.auth.getUser();

  // 3. Optimistic gate for the member area (the page re-checks on the server).
  if (!data.user && path.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", "/dashboard");
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  // Only app routes and any URL carrying a referral code. Marketing pages stay fully static.
  matcher: ["/dashboard/:path*", "/auth/:path*", "/login", "/", "/pricing", "/referrals", "/quizzes/:path*"],
};
