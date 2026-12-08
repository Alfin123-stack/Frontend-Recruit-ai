"use client";

import { useState, useRef, useEffect } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ListFilter, Check } from "lucide-react";
import type { StatusFilter } from "@/types/candidates";
import type { JobMeta } from "@/types/candidates";
import { CandidatesJobFilterDropdown } from "./CandidatesJobFilterDropdown";
import { STATUS_TABS } from "@/constants/candidates";

interface CandidatesFilterBarProps {
  jobMetas: JobMeta[];
  activeJob: string;
  totalCount: number;
  onSelectJob: (job: string) => void;
  activeStatus: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  candidates: { job: string; status: string }[];
}

export function CandidatesFilterBar({
  jobMetas,
  activeJob,
  totalCount,
  onSelectJob,
  activeStatus,
  onStatusChange,
  candidates,
}: CandidatesFilterBarProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const scope =
    activeJob === "all"
      ? candidates
      : candidates.filter((c) => c.job === activeJob);

  // FIX: previously `key === "all" ? scope.length : scope.filter(c =>
  // c.status === key)` — strict equality to 1 key. Now each tab can
  // represent more than 1 status (e.g. "In Review" = review + shortlisted),
  const countFor = (statuses: string[]) =>
    statuses.length === 0
      ? scope.length
      : scope.filter((c) => statuses.includes(c.status)).length;

  const activeTab = STATUS_TABS.find((t) => t.key === activeStatus);
  const activeLabel = activeTab?.label ?? "All";
  const activeCount = countFor(activeTab?.statuses ?? []);

  return (
    <div
      className="flex items-center gap-3 px-6 py-[10px] bg-canvas"
      style={{ borderBottom: "1px solid rgba(14,92,82,0.08)" }}>
      <CandidatesJobFilterDropdown
        jobMetas={jobMetas}
        activeJob={activeJob}
        totalCount={totalCount}
        onSelect={onSelectJob}
      />
      <div
        className="w-px self-stretch"
        style={{ background: "color-mix(in srgb, var(--c-pri) 10%, transparent)" }}
      />

      {/* Status filter — dropdown, no longer a horizontal pill row */}
      <div ref={ref} className="relative flex-shrink-0">
        <button
          type="button"
          title={`Filter status: ${activeLabel}`}
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 px-3 py-[5px] rounded-full text-[11px] font-semibold transition-all whitespace-nowrap cursor-pointer"
          style={{
            background: "color-mix(in srgb, var(--c-pri) 12%, transparent)",
            color: "var(--c-pri)",
            border: "1px solid rgba(14,92,82,0.3)",
          }}>
          <ListFilter size={11} />
          {activeLabel}
          <span className="text-[10px] opacity-80">{activeCount}</span>
          <ChevronDown
            size={10}
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.14 }}
              className="absolute left-0 top-full mt-2 z-[500] w-[220px] max-w-[calc(100vw-2rem)] rounded-xl overflow-hidden py-1"
              style={{
                background: "var(--c-surface)",
                border: "1px solid rgba(14,92,82,0.2)",
                boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
              }}>
              {STATUS_TABS.map(({ key, label, statuses }) => {
                const isActive = activeStatus === key;
                const count = countFor(statuses);
                return (
                  <button
                    key={key}
                    type="button"
                    title={`Filter candidates by status: ${label}`}
                    onClick={() => {
                      onStatusChange(key);
                      setOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-[8px] text-[12px] font-semibold text-left transition-colors cursor-pointer hover:bg-[rgba(14,92,82,0.06)]"
                    style={{
                      background: isActive
                        ? "color-mix(in srgb, var(--c-pri) 8%, transparent)"
                        : "transparent",
                      color: isActive ? "var(--c-pri)" : "var(--c-muted)",
                    }}>
                    <span className="flex items-center gap-2">
                      {label}
                      {isActive && <Check size={11} />}
                    </span>
                    <span
                      className="text-[10px] font-bold px-[6px] py-[2px] rounded-[4px]"
                      style={{
                        background: isActive
                          ? "color-mix(in srgb, var(--c-pri) 20%, transparent)"
                          : "color-mix(in srgb, var(--c-pri) 6%, transparent)",
                        color: isActive ? "var(--c-pri)" : "var(--c-muted)",
                      }}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}