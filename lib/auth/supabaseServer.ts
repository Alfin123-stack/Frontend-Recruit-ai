// lib/auth/supabaseServer.ts
// ─────────────────────────────────────────────────────────────────────────────
// Canonical factory for the Supabase server client (RSC / Route Handler / Server Action).
// Cookies are read-only — used by getServerSession & getUserRole.
// ─────────────────────────────────────────────────────────────────────────────

import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: () => {}, // read-only di Server Component
      },
    },
  );
}
