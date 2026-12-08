import type { Application } from "@/types/candidate/dashboard";
import { API } from "@/lib/api";

/**
 * fetchMyApplications — cache: no-store (always fresh, for client context).
 * Unlike fetchApplications in dashboardCandidate, which uses revalidate.
 */
export async function fetchMyApplications(
  token: string,
): Promise<Application[]> {
  try {
    const res = await fetch(`${API}/api/applications/my`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return [];
    return (await res.json()) ?? [];
  } catch {
    return [];
  }
}
