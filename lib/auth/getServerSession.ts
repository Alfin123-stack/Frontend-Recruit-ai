import { createSupabaseServerClient } from "./supabaseServer";

/**
 * getServerSession
 * ─────────────────────────────────────────────────────────────────────────────
 * Reads the active session from the cookie on the server side (RSC / Route Handler).
 * Reusable across every page/layout that needs a server-side auth check.
 *
 * @returns Session | null
 */
export async function getServerSession() {
  const supabase = await createSupabaseServerClient();

  // Verify the JWT signature first (getSession alone trusts the cookie), then read the session for its token.
  const { data: claimsData } = await supabase.auth.getClaims();
  if (!claimsData?.claims) return null;

  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
}
