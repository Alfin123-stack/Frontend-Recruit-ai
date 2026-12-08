"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { m as motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, Users } from "lucide-react";
import { JobMeta } from "@/types/candidates";
import { useCandidatesJobFilterDropdown } from "@/hooks/dashboard/hr/useCandidatesJobFilterDropdown";

export function CandidatesJobFilterDropdown({
  jobMetas,
  activeJob,
  totalCount,
  onSelect,
}: {
  jobMetas: JobMeta[];
  activeJob: string;
  totalCount: number;
  onSelect: (job: string) => void;
}) {
  const {
    open,
    search,
    setSearch,
    ref,
    inputRef,
    filtered,
    activeColor,
    activeLabel,
    activeCount,
    toggleOpen,
    handleSelect,
  } = useCandidatesJobFilterDropdown({
    jobMetas,
    activeJob,
    totalCount,
    onSelect,
  });

  return (
    <div ref={ref} className="relative flex-shrink-0">
      <button
        type="button"
        title={`Filter position: ${activeLabel}`}
        onClick={toggleOpen}
        className="flex items-center gap-2 px-3 py-[5px] rounded-full text-[11px] font-semibold transition-all whitespace-nowrap cursor-pointer"
        style={
          open
            ? {
                background:
                  activeJob === "all"
                    ? "color-mix(in srgb, var(--c-pri) 15%, transparent)"
                    : `${withAlpha(activeColor,"18")}`,
                color: activeJob === "all" ? "var(--c-pri)" : activeColor,
                border: `1px solid ${activeJob === "all" ? "color-mix(in srgb, var(--c-pri) 40%, transparent)" : `${withAlpha(activeColor,"50")}`}`,
              }
            : activeJob === "all"
              ? {
                  background: "var(--c-pri)",
                  color: "var(--c-onpri)",
                  border: "1px solid #0E5C52",
                }
              : {
                  background: `${withAlpha(activeColor,"15")}`,
                  color: activeColor,
                  border: `1px solid ${withAlpha(activeColor,"40")}`,
                }
        }>
        {activeJob !== "all" && (
          <span
            className="w-[5px] h-[5px] rounded-full flex-shrink-0"
            style={{ background: activeColor }}
          />
        )}
        {activeJob === "all" && <Users size={10} />}
        {activeLabel}
        <span className="text-[10px] opacity-70">{activeCount}</span>
        <ChevronDown
          size={10}
          className={`transition-transform flex-shrink-0 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="absolute left-0 top-full mt-2 z-[500] w-[260px] max-w-[calc(100vw-2rem)] rounded-xl overflow-hidden"
            style={{
              background: "var(--c-surface)",
              border: "1px solid rgba(14,92,82,0.2)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
            }}>
            <div
              className="p-2"
              style={{ borderBottom: "1px solid rgba(14,92,82,0.1)" }}>
              <div className="relative">
                <Search
                  size={12}
                  className="absolute left-[9px] top-1/2 -translate-y-1/2 pointer-events-none text-nav"
                />
                <input
                  ref={inputRef}
                  type="search"
                  title="Search job position"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search position..."
                  className="w-full pl-7 pr-3 py-[6px] rounded-[8px] text-[12px] outline-none text-ink"
                  style={{
                    background: "var(--c-soft)",
                    border: "1px solid rgba(14,92,82,0.15)",
                  }}
                />
              </div>
            </div>

            <div className="overflow-y-auto py-1 max-h-60">
              {search === "" && (
                <button
                  type="button"
                  title="Show all positions"
                  onClick={() => handleSelect("all")}
                  className="w-full flex items-center justify-between px-3 py-2 text-[12px] font-semibold text-left transition-colors cursor-pointer hover:bg-[rgba(14,92,82,0.04)]"
                  style={{
                    background:
                      activeJob === "all"
                        ? "color-mix(in srgb, var(--c-pri) 8%, transparent)"
                        : "transparent",
                    color: activeJob === "all" ? "var(--c-pri)" : "var(--c-muted)",
                  }}>
                  <div className="flex items-center gap-2">
                    <Users size={12} className="text-violet" />
                    All Positions
                  </div>
                  <span
                    className="text-[10px] font-bold px-[6px] py-[2px] rounded-[4px]"
                    style={{
                      background:
                        activeJob === "all"
                          ? "color-mix(in srgb, var(--c-pri) 20%, transparent)"
                          : "color-mix(in srgb, var(--c-pri) 6%, transparent)",
                      color: activeJob === "all" ? "var(--c-pri)" : "var(--c-muted)",
                    }}>
                    {totalCount}
                  </span>
                </button>
              )}
              {search === "" && jobMetas.length > 0 && (
                <div
                  className="mx-3 my-1 h-px"
                  style={{ background: "color-mix(in srgb, var(--c-pri) 8%, transparent)" }}
                />
              )}
              {filtered.length === 0 ? (
                <div className="px-3 py-5 text-center text-[12px] text-nav">
                  Position not found
                </div>
              ) : (
                filtered.map((job) => (
                  <button
                    key={job.key}
                    type="button"
                    title={`Filter position: ${job.label}`}
                    onClick={() => handleSelect(job.key)}
                    className="w-full flex items-center justify-between px-3 py-2 text-[12px] font-semibold text-left transition-colors cursor-pointer"
                    style={{
                      background:
                        activeJob === job.key
                          ? `${withAlpha(job.color,"10")}`
                          : "transparent",
                      color: activeJob === job.key ? job.color : "var(--c-muted)",
                    }}
                    onMouseEnter={(e) => {
                      if (activeJob !== job.key)
                        e.currentTarget.style.background = `${withAlpha(job.color,"08")}`;
                    }}
                    onMouseLeave={(e) => {
                      if (activeJob !== job.key)
                        e.currentTarget.style.background = "transparent";
                    }}>
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-[6px] h-[6px] rounded-full flex-shrink-0"
                        style={{ background: job.color }}
                      />
                      <span className="truncate">{job.label}</span>
                    </div>
                    <span
                      className="text-[10px] font-bold px-[6px] py-[2px] rounded-[4px] flex-shrink-0 ml-2"
                      style={{
                        background:
                          activeJob === job.key
                            ? `${withAlpha(job.color,"20")}`
                            : "color-mix(in srgb, var(--c-pri) 6%, transparent)",
                        color: activeJob === job.key ? job.color : "var(--c-muted)",
                      }}>
                      {job.count}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
