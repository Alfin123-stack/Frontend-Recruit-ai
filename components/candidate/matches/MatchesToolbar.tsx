"use client";

// Must be a client component because it receives onChange / onClick handlers from the parent.

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type FilterValue = "all" | "unapplied" | "high";

type MatchesToolbarProps = {
  search: string;
  onSearchChange: (v: string) => void;
  filter: FilterValue;
  onFilterChange: (v: FilterValue) => void;
  resultCount: number;
};

const FILTERS: { val: FilterValue; label: string }[] = [
  { val: "unapplied", label: "Not Applied" },
  { val: "high", label: "Match ≥60%" },
  { val: "all", label: "All" },
];

export default function MatchesToolbar({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  resultCount,
}: MatchesToolbarProps) {
  return (
    <div className="flex gap-3 mb-5 flex-wrap items-center">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <Search
          size={13}
          className="absolute left-[11px] top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"
        />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search positions or companies..."
          className="pl-[34px] h-[38px] bg-soft border-ink/[0.07] text-ink text-[0.8rem] placeholder:text-white/20 rounded-[9px] focus-visible:ring-violet/20 focus-visible:border-violet/30"
        />
      </div>

      {/* Filter pills */}
      <div className="flex gap-2">
        {FILTERS.map(({ val, label }) => (
          <button
            key={val}
            onClick={() => onFilterChange(val)}
            className={`px-3 py-[7px] rounded-[8px] border text-[0.75rem] font-medium cursor-pointer transition-all whitespace-nowrap
              ${filter === val
                ? "bg-violet/10 border-rule text-violet"
                : "bg-transparent border-ink/[0.07] text-white/35 hover:border-ink/[0.14] hover:text-white/70"
              }`}>
            {label}
          </button>
        ))}
      </div>

      {/* Count */}
      <span className="text-[0.7rem] text-white/25 ml-auto whitespace-nowrap">
        {resultCount} jobs
      </span>
    </div>
  );
}
