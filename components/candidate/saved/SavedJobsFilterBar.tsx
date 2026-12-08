"use client";

import { FILTER_OPTIONS } from "@/constants/candidate/saved";
import { FilterValue, SortOption } from "@/types/candidate/saved";

type Props = {
  filter: FilterValue;
  setFilter: (v: FilterValue) => void;
  sortBy: SortOption;
  setSortBy: (v: SortOption) => void;
};

export default function SavedJobsFilterBar({
  filter,
  setFilter,
  sortBy,
  setSortBy,
}: Props) {
  return (
    <div className="flex items-center gap-3 mb-5 flex-wrap">
      <div className="flex gap-2 flex-wrap">
        {FILTER_OPTIONS.map(({ val, label }) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            className={`px-3 py-[5px] rounded-[7px] border text-[0.75rem] font-medium cursor-pointer transition-all whitespace-nowrap
              ${
                filter === val
                  ? val === "expiring"
                    ? "bg-[#ffb900]/10 border-[#ffb900]/28 text-[var(--c-amber)]"
                    : val === "expired"
                      ? "bg-[#df2f4a]/10 border-[#df2f4a]/28 text-[var(--c-bad)]"
                      : "bg-violet/10 border-rule text-violet"
                  : "bg-transparent border-rule text-nav hover:text-ink hover:border-violet/25"
              }`}>
            {label}
          </button>
        ))}
      </div>

      <div className="ml-auto">
        <select
          title="Sort by"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="bg-canvas border border-rule text-nav text-[0.76rem] rounded-[8px] px-3 py-[6px] cursor-pointer focus:outline-none focus:border-violet/30 transition-all">
          <option value="saved_at">Recently Saved</option>
          <option value="deadline">Deadline Terdekat</option>
          <option value="matching_score">Highest Match</option>
          <option value="title">Nama A–Z</option>
        </select>
      </div>
    </div>
  );
}
