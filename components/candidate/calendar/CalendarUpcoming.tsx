"use client";

import { Calendar, CalendarDays, ChevronRight } from "lucide-react";

import type { Interview } from "@/types/calendar";
import { formatTime, getDayLabel, isToday } from "@/lib/utils";

interface CalendarUpcomingProps {
  upcomingInterviews: Interview[];
  onGoToDate: (scheduledAt: string) => void;
}

export default function CalendarUpcoming({
  upcomingInterviews,
  onGoToDate,
}: CalendarUpcomingProps) {
  return (
    <div className="bg-canvas border border-rule rounded-[16px] overflow-hidden">
      <div className="px-4 py-3 border-b border-ink/[0.04] flex items-center gap-2">
        <CalendarDays size={13} className="text-violet" />
        <span className="font-bold text-[0.84rem]">Upcoming</span>
      </div>
      <div className="p-3">
        {upcomingInterviews.length === 0 ? (
          <div className="text-center py-6 text-[0.75rem] text-nav">
            No interviews mendatang.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {upcomingInterviews.map((iv) => (
              <button
                key={iv.id}
                title={`View interview: ${iv.job_title ?? "Interview"} — ${getDayLabel(iv.scheduled_at)}, ${formatTime(iv.scheduled_at)}`}
                onClick={() => onGoToDate(iv.scheduled_at)}
                className="flex items-center gap-3 w-full text-left p-2 rounded-[10px] hover:bg-ink/[0.03] transition-colors cursor-pointer border-0 bg-transparent">
                <div
                  className={`w-8 h-8 rounded-[8px] flex items-center justify-center flex-shrink-0
                    ${isToday(iv.scheduled_at) ? "bg-[#ffb900]/12 text-[var(--c-amber)]" : "bg-[#0073ea]/10 text-[var(--c-info)]"}`}>
                  <Calendar size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[0.78rem] font-semibold text-ink truncate">
                    {iv.job_title}
                  </div>
                  <div className="text-[0.68rem] text-nav">
                    {getDayLabel(iv.scheduled_at)} ·{" "}
                    {formatTime(iv.scheduled_at)}
                  </div>
                </div>
                <ChevronRight
                  size={12}
                  className="text-nav flex-shrink-0"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
