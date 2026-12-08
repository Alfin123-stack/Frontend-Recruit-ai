"use client";

import { CalendarX2 } from "lucide-react";
import { InterviewFilterType } from "@/types/hr/interviews";

const LABEL_MAP: Record<string, string> = {
  scheduled: "scheduled",
  done: "completed",
  overdue: "overdue",
  cancelled: "cancelled",
};

export function InterviewEmptyState({
  filter,
}: {
  filter: InterviewFilterType;
}) {
  const label = LABEL_MAP[filter] ?? null;

  return (
    <div className="flex flex-col items-center justify-center py-[80px] gap-3">
      <div className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center bg-ink/[0.03] border border-ink/[0.07]">
        <CalendarX2 size={24} className="text-nav" aria-hidden="true" />
      </div>
      <div className="font-bold text-[0.93rem] text-ink">
        {label ? `No ${label} interviews` : "No interviews scheduled yet"}
      </div>
      {!label && (
        <p className="text-[0.76rem] text-nav m-0">
          Click the button above to schedule.
        </p>
      )}
    </div>
  );
}