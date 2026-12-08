// proxy.ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const AUTH_ROUTES = ["/login", "/register", "/forgot-password"];

const isAuthRoute = (p: string) =>
  AUTH_ROUTES.some((r) => p === r || p.startsWith(r + "/"));
const isHRRoute = (p: string) => p.startsWith("/dashboard/hr");
const isCandidateRoute = (p: string) => p.startsWith("/dashboard/candidate");
const getDashboard = (role: "hr" | "candidate") =>
  role === "hr" ? "/dashboard/hr" : "/dashboard/candidate";

export async function proxy(req: NextRequest) {
  let supabaseResponse = NextResponse.next({ request: req });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            req.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request: req });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // getClaims() verifies the JWT signature; getSession() only reads the cookie and must not be trusted on the server.
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  const { pathname } = req.nextUrl;
  const isLoggedIn = !!userId;

  // ── 1. Not logged in → redirect to /login ──────────────────────────────────
  // /analyze (CV analysis) also requires an account: the AI backend rejects anonymous requests.
  if (!isLoggedIn && (pathname.startsWith("/dashboard") || pathname === "/analyze")) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // /analyze needs no role: skip the role lookup below.
  if (pathname === "/analyze") return supabaseResponse;

  // ── 2. Logged in → fetch role from the database ────────────────────────────
  let role: "hr" | "candidate" | null = null;

  if (isLoggedIn && userId) {
    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("id", userId)
      .single();

    if (userData?.role === "hr") role = "hr";
    else if (userData?.role === "candidate") role = "candidate";
    // otherwise it stays null → will be blocked below
  }

  // ── 3. Logged in but role is null (not set up / invalid data) ────────
  if (isLoggedIn && role === null && pathname.startsWith("/dashboard")) {
    // Redirect to a dedicated "account setup" page or to login with an error message
    const url = new URL("/login", req.url);
    url.searchParams.set("error", "role_not_found");
    return NextResponse.redirect(url);
  }

  // ── 4. Logged in + has a role → redirect away from auth pages ───────────────
  if (isLoggedIn && role !== null && isAuthRoute(pathname)) {
    return NextResponse.redirect(new URL(getDashboard(role), req.url));
  }

  // ── 5. Redirect /dashboard → the dashboard for the role ───────────────────────
  if (isLoggedIn && role !== null && pathname === "/dashboard") {
    return NextResponse.redirect(new URL(getDashboard(role), req.url));
  }

  // ── 6. Cross-role guard: HR must not access /dashboard/candidate ────────
  if (isLoggedIn && role === "hr" && isCandidateRoute(pathname)) {
    return NextResponse.redirect(new URL("/dashboard/hr", req.url));
  }

  // ── 7. Cross-role guard: candidates must not access /dashboard/hr ─────────
  if (isLoggedIn && role === "candidate" && isHRRoute(pathname)) {
    return NextResponse.redirect(new URL("/dashboard/candidate", req.url));
  }

  return supabaseResponse;
}

export const config = {  
  matcher: ["/dashboard/:path*", "/analyze", "/login", "/register", "/forgot-password"],
};