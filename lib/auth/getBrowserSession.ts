// ─── lib/getBrowserSession.ts ─────────────────────────────────────────────────
// CLIENT-SIDE ONLY — browser cookie via Supabase browser client.
// Mirror of getServerSession.ts but for the client.
// Do not import from RSC / Route Handler / Server Action.

import { supabase } from "@/lib/supabase";

/**
 * getBrowserSession
 * ─────────────────────────────────────────────────────────────────────────────
  * Reads the active session from the cookie on the browser side.
  * Reusable across all client hooks/components that need a fresh token.
 *
 * @returns Session | null
 */
export async function getBrowserSession() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
}
