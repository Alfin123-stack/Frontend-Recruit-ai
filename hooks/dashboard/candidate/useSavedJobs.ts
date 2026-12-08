"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDashboard } from "@/context/DashboardContext";
import { FilterValue, SavedJob, SortOption } from "@/types/candidate/saved";
import { isDeadlineSoon, isExpired } from "@/lib/helpers/candidate/saved";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Lightweight guard: if the backend ever sends skills as null/undefined (old data
// from before the `skills jsonb default '[]'` column was backfilled), don't let
// `.length`/`.slice` in SavedJobsCard throw and make the whole list fail to
// render. Does not touch `color` — that is fetchSavedJobs' job (SSR).
function normalize(job: SavedJob): SavedJob {
  return {
    ...job,
    skills: Array.isArray(job.skills) ? job.skills : [],
  };
}

export function useSavedJobs(initialJobs: SavedJob[]) {
  const { token } = useDashboard();
  const router = useRouter();

  const [savedJobs, setSavedJobs] = useState<SavedJob[]>(
    initialJobs.map(normalize),
  );
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [sortBy, setSortBy] = useState<SortOption>("saved_at");

  const handleUnsave = async (jobId: string): Promise<void> => {
    setRemovingId(jobId);
    try {
      const res = await fetch(`${API}/api/saved-jobs/${jobId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error(`Failed to remove saved job (status ${res.status})`);
      }

      // Optimistic update so it disappears from the UI immediately...
      setSavedJobs((prev) => prev.filter((j) => j.id !== jobId));
      // ...then revalidate the server component so the "saved-jobs" cache tag
      // (fetchSavedJobs, revalidate: 60) is refreshed and initialJobs on the
      // next request stays consistent with the DB.
      router.refresh();
    } catch (err) {
      console.error("[useSavedJobs] unsave error:", err);
    } finally {
      setRemovingId(null);
    }
  };

  const afterFilter = savedJobs.filter((j) => {
    const q = search.toLowerCase();
    const matchSearch =
      j.title.toLowerCase().includes(q) ||
      j.companies?.name.toLowerCase().includes(q);
    if (!matchSearch) return false;
    if (filter === "active") return !isExpired(j.deadline);
    if (filter === "expiring")
      return isDeadlineSoon(j.deadline) && !isExpired(j.deadline);
    if (filter === "expired") return isExpired(j.deadline);
    return true;
  });

  const sorted = [...afterFilter].sort((a, b) => {
    if (sortBy === "saved_at")
      return new Date(b.saved_at).getTime() - new Date(a.saved_at).getTime();
    if (sortBy === "deadline") {
      const dA = a.deadline ? new Date(a.deadline).getTime() : Infinity;
      const dB = b.deadline ? new Date(b.deadline).getTime() : Infinity;
      return dA - dB;
    }
    if (sortBy === "matching_score")
      return (b.matching_score ?? 0) - (a.matching_score ?? 0);
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  return {
    savedJobs,
    search,
    setSearch,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    removingId,
    handleUnsave,
    sorted,
  };
}