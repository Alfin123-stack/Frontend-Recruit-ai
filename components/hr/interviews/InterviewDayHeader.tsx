"use client";

import { getDayHeaderLabel, isToday, isTomorrow } from "@/lib/helpers/hr/interviews";



export function InterviewDayHeader({ dateStr }: { dateStr: string }) {
  const { weekday, day } = getDayHeaderLabel(dateStr);
  const isT = isToday(dateStr);
  const isTo = isTomorrow(dateStr);

  return (
    <div className="flex items-stretch min-h-[1px]">
      <div className="w-[220px] shrink-0 p-4 flex items-start gap-[10px] border-b border-ink/[0.05]">
        <div
          className={[
            "w-11 h-11 rounded-[12px] shrink-0 flex flex-col items-center justify-center",
            isT
              ? "bg-violet text-canvas"
              : isTo
                ? "bg-[#0073ea]/10 text-[var(--c-info)] border border-[#0073ea]/25"
                : "bg-ink/[0.03] text-nav border border-ink/[0.07]",
          ].join(" ")}>
          <span className="text-[0.5rem] font-bold tracking-[0.08em] leading-none mb-0.5">
            {weekday}
          </span>
          <span className="text-[1.05rem] font-semibold leading-none">{day}</span>
        </div>

        {isT && (
          <span className="self-center text-[0.58rem] font-bold px-2 py-[3px] rounded-full bg-violet/[0.08] text-violet border border-rule">
            Today
          </span>
        )}
        {isTo && (
          <span className="self-center text-[0.58rem] font-bold px-2 py-[3px] rounded-full bg-[#0073ea]/[0.08] text-[var(--c-info)] border border-[#0073ea]/20">
            Tomorrow
          </span>
        )}
      </div>
      <div className="flex-1 border-b border-ink/[0.05]" />
    </div>
  );
}
