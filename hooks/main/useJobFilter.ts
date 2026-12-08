import { useState, useMemo } from "react";
import type { Job } from "@/types/jobs";

interface UseJobFilterReturn {
  search: string;
  setSearch: (v: string) => void;
  filter: string;
  setFilter: (v: string) => void;
  filtered: Job[];
  listKey: string;
}

export function useJobFilter(initialJobs: Job[]): UseJobFilterReturn {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    let result = initialJobs;

    if (filter !== "All") {
      result = result.filter((j) => j.type === filter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (j) =>
          j.title?.toLowerCase().includes(q) ||
          j.companies?.name?.toLowerCase().includes(q) ||
          j.skills?.some((s) => s.toLowerCase().includes(q)),
      );
    }

    return result;
  }, [initialJobs, search, filter]);

  // key changes whenever filter/search changes → JobList is remounted → page resets to 1
  // without useEffect, without cascading renders
  const listKey = `${filter}__${search}`;

  return { search, setSearch, filter, setFilter, filtered, listKey };
}
