"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Search, X, ChevronDown, Download } from "lucide-react";
import { downloadCandidatesCsv } from "@/lib/api/download";
import type { SortKey, DateFilter } from "@/types/candidates";

interface CandidatesHeaderBarProps {
  search: string;
  onSearchChange: (v: string) => void;
  sortKey: SortKey;
  onSortChange: (k: SortKey) => void;
  dateFilter: DateFilter;
  onDateFilterChange: (d: DateFilter) => void;
}

export function CandidatesHeaderBar({
  search,
  onSearchChange,
  sortKey,
  onSortChange,
  dateFilter,
  onDateFilterChange,
}: CandidatesHeaderBarProps) {
  const [exporting, setExporting] = useState(false);
  const handleExport = async () => {
    setExporting(true);
    try {
      await downloadCandidatesCsv();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Export failed");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-3 bg-soft"
      style={{ borderBottom: "1px solid rgba(14,92,82,0.1)" }}>
      <div>
        <h2 className="font-medium tracking-[-0.02em] text-ink text-[15px]">Candidates</h2>
        <p className="text-nav text-[11px] mt-0.5">
          AI scores are suggestions to help you prioritise, not decisions. Always review the CV yourself.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {/* Search */}
        <div className="relative w-full sm:w-auto">
          <Search
            size={13}
            className="absolute left-[10px] top-1/2 -translate-y-1/2 pointer-events-none text-nav"
          />
          <input
            type="search"
            title="Search candidates by name or position"
            aria-label="Search candidates"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, role"
            className="pl-8 pr-3 py-[7px] w-full sm:w-[200px] rounded-[9px] text-[13px] outline-none text-ink bg-soft border border-rule focus:border-[rgba(14,92,82,0.4)] transition-colors"
          />
          {search && (
            <button
              type="button"
              title="Clear search"
              aria-label="Clear search"
              onClick={() => onSearchChange("")}
              className="absolute right-[8px] top-1/2 -translate-y-1/2 text-nav hover:text-ink transition-colors">
              <X size={11} />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="relative">
          <select
            title="Sort candidates by column"
            aria-label="Candidate sort options"
            value={sortKey}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className="pl-3 pr-8 py-[7px] rounded-[9px] text-[12px] outline-none cursor-pointer appearance-none font-semibold text-nav bg-soft border border-rule">
            <option value="name">Sort by A–Z</option>
            <option value="score">Sort by AI suggestion score</option>
            <option value="match">Sort by Match</option>
            <option value="applied_role">Sort by Role</option>
            <option value="date">Sort by Applied Date</option>
          </select>
          <ChevronDown
            size={12}
            className="absolute right-[8px] top-1/2 -translate-y-1/2 pointer-events-none text-nav"
          />
        </div>

        <button
          type="button"
          onClick={handleExport}
          disabled={exporting}
          title="Export candidates to CSV"
          aria-label="Export candidates to CSV"
          className="inline-flex items-center gap-1.5 px-3 py-[7px] rounded-[9px] text-[12px] font-semibold text-nav bg-soft border border-rule hover:text-ink transition-colors disabled:opacity-50">
          <Download size={12} /> {exporting ? "Exporting…" : "Export CSV"}
        </button>

        {/* Date filter */}
        <div className="relative">
          <select
            title="Filter candidates by date range"
            aria-label="Date range filter"
            value={dateFilter}
            onChange={(e) => onDateFilterChange(e.target.value as DateFilter)}
            className="pl-3 pr-8 py-[7px] rounded-[9px] text-[12px] outline-none cursor-pointer appearance-none font-semibold text-nav bg-soft border border-rule">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>All time</option>
          </select>
          <ChevronDown
            size={12}
            className="absolute right-[8px] top-1/2 -translate-y-1/2 pointer-events-none text-nav"
          />
        </div>
      </div>
    </div>
  );
}