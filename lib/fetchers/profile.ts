// lib/fetchers/profile.ts
// ─────────────────────────────────────────────
// Server-side fetchers for profile data.
// Only called from Server Component / Route Handler.
// ─────────────────────────────────────────────

import type { CandidateStats, CompanyData } from "@/types/main/profile";

import { API } from "@/lib/api";

/**
 * fetchCandidateStats
 * Fetches in parallel the candidate's application count & saved jobs count.
 * Gracefully returns zero if either request fails.
 */
export async function fetchCandidateStats(
  token: string,
): Promise<CandidateStats> {
  try {
    const [appsRes, savedRes] = await Promise.allSettled([
      fetch(`${API}/api/applications/my`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }),
      fetch(`${API}/api/saved-jobs`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }),
    ]);

    const applicationCount =
      appsRes.status === "fulfilled" && appsRes.value.ok
        ? ((await appsRes.value.json()) as unknown[]).length
        : 0;

    const savedCount =
      savedRes.status === "fulfilled" && savedRes.value.ok
        ? ((await savedRes.value.json()) as unknown[]).length
        : 0;

    return { applicationCount, savedCount };
  } catch {
    return { applicationCount: 0, savedCount: 0 };
  }
}

/**
 * fetchCompanyData
  * Fetches the company data owned by the currently logged-in HR.
  * Returns null if the request fails or the HR has no company yet.
 */
export async function fetchCompanyData(
  token: string,
): Promise<CompanyData | null> {
  try {
    const res = await fetch(`${API}/api/companies/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json() as Promise<CompanyData>;
  } catch {
    return null;
  }
}
