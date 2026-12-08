"use client";

import { MONTHS_EN } from "@/constants/calendar";
import type { Interview } from "@/types/calendar";

interface CalendarGridCellProps {
  day: number;
  dateKey: string;
  year: number;
  month: number;
  ivs: Interview[];
  isSelected: boolean;
  isCurrentDay: boolean;
  onSelect: (key: string) => void;
}

export default function CalendarGridCell({
  day,
  dateKey,
  year,
  month,
  ivs,
  isSelected,
  isCurrentDay,
  onSelect,
}: CalendarGridCellProps) {
  const hasIv = ivs.length > 0;
  const hasScheduled = ivs.some((iv) => iv.status === "scheduled");
  const hasDone = ivs.some((iv) => iv.status === "done");
  const hasCancelled = ivs.some((iv) => iv.status === "cancelled");

  return (
    <button
      title={`${day} ${MONTHS_EN[month]} ${year}${hasIv ? ` — ${ivs.length} interview` : ""}`}
      onClick={() => onSelect(dateKey)}
      className={`relative flex flex-col items-center justify-start pt-2 pb-[18px] rounded-[10px] min-h-[56px]
        text-[0.82rem] font-medium transition-all cursor-pointer border-0
        ${
          isSelected
            ? "bg-violet text-onpri font-bold"
            : isCurrentDay
              ? "bg-violet/12 text-violet ring-1 ring-violet/35"
              : hasIv
                ? "bg-[#0073ea]/[0.06] text-ink hover:bg-[#0073ea]/12 border border-[#0073ea]/15"
                : "bg-transparent text-nav hover:bg-ink/[0.04] hover:text-secondary-ink"
        }`}>
      {day}
      {hasIv && !isSelected && (
        <div className="absolute bottom-[6px] flex gap-[3px]">
          {hasScheduled && (
            <div className="w-[5px] h-[5px] rounded-full bg-[#0073ea]" />
          )}
          {hasDone && (
            <div className="w-[5px] h-[5px] rounded-full bg-violet" />
          )}
          {hasCancelled && (
            <div className="w-[5px] h-[5px] rounded-full bg-[#df2f4a]/60" />
          )}
        </div>
      )}
      {hasIv && ivs.length > 1 && !isSelected && (
        <div className="absolute top-[4px] right-[5px] w-[14px] h-[14px] rounded-full bg-[#0073ea]/20 text-[var(--c-info)] text-[0.55rem] font-black flex items-center justify-center">
          {ivs.length}
        </div>
      )}
    </button>
  );
}
