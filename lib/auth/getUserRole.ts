// lib/auth/getUserRole.ts
// ─────────────────────────────────────────────
// Reusable helper to read the user role from the DB.
// The `users` table is the source of truth (per proxy.ts),
// not user_metadata / app_metadata from Supabase Auth.
// ─────────────────────────────────────────────

import { createSupabaseServerClient } from "./supabaseServer";
import type { UserRole } from "@/types/main/profile";

export async function getUserRole(userId: string): Promise<UserRole> {
  const supabase = await createSupabaseServerClient();

  const { data } = await supabase
    .from("users")
    .select("role")
    .eq("id", userId)
    .single();

  return data?.role === "hr" ? "hr" : "candidate";
}
