import { getPaletteColor } from "@/constants/main/blogs";
import { Company } from "@/types/main/company";
import { Job } from "@/types/jobs";

import { API } from "@/lib/api";

export async function fetchCompanies(): Promise<Company[]> {
  try {
    const res = await fetch(`${API}/api/companies`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: Company[] = await res.json();
    // Assign an accent color per index — not stored in the DB
    return data.map((c, i) => ({ ...c, color: getPaletteColor(i) }));
  } catch (err) {
    console.error("[fetchCompanies] Fetch failed:", err);
    return [];
  }
}

export async function fetchCompanyDetail(
  id: string,
): Promise<{ company: Company; jobs: Job[] } | null> {
  const url = `${API}/api/companies/${id}`;

  try {
    const res = await fetch(url, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(
        `[fetchCompanyDetail] HTTP ${res.status} for id=${id}:`,
        await res.text(),
      );
      return null;
    }

    const data = await res.json();

    if (!data?.company) {
      console.error(
        "[fetchCompanyDetail] Response has no 'company' field:",
        data,
      );
      return null;
    }

    return data as { company: Company; jobs: Job[] };
  } catch (err) {
    console.error(`[fetchCompanyDetail] Fetch error for id=${id}:`, err);
    return null;
  }
}
