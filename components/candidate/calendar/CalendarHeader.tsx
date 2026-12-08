"use client";

import { MONTHS_EN } from "@/constants/calendar";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarHeaderProps {
  year: number;
  month: number;
  monthInterviewCount: number;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function CalendarHeader({
  year,
  month,
  monthInterviewCount,
  onPrev,
  onNext,
  onToday,
}: CalendarHeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 py-5 border-b border-rule">
      <div>
        <h2 className="font-medium tracking-[-0.02em] text-[1.15rem]">
          {MONTHS_EN[month]} {year}
        </h2>
        <p className="text-[0.72rem] text-nav mt-[2px]">
          {monthInterviewCount > 0
            ? `${monthInterviewCount} interviews this month`
            : "No interviews this month"}
        </p>
      </div>
      <div className="flex gap-2">
        <button
          title="Previous month"
          onClick={onPrev}
          className="w-9 h-9 rounded-[9px] flex items-center justify-center border border-rule text-nav hover:text-violet hover:border-violet/30 transition-all cursor-pointer">
          <ChevronLeft size={15} />
        </button>
        <button
          title="Back to today"
          onClick={onToday}
          className="px-3 h-9 rounded-[9px] flex items-center justify-center border border-rule text-nav hover:text-violet hover:border-violet/30 transition-all cursor-pointer text-[0.74rem] font-medium">
          Today
        </button>
        <button
          title="Next month"
          onClick={onNext}
          className="w-9 h-9 rounded-[9px] flex items-center justify-center border border-rule text-nav hover:text-violet hover:border-violet/30 transition-all cursor-pointer">
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
