// @/components/hr/calendar/CalendarMiniCalendar.tsx
// Mini calendar for sidebar — pure presentational, CSR
"use client";

import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMonthGrid, sameDay } from "@/lib/helpers/hr/calendar";
import { Interview } from "@/types/calendar";
import { MONTHS_EN } from "@/constants/calendar";

export function MiniCalendar({
  year,
  month,
  today,
  selectedDate,
  interviews,
  onSelectDate,
  onChangeMonth,
}: {
  year: number;
  month: number;
  today: Date;
  selectedDate: Date | null;
  interviews: Interview[];
  onSelectDate: (d: Date) => void;
  onChangeMonth: (dir: -1 | 1) => void;
}) {
  const grid = useMemo(() => getMonthGrid(year, month), [year, month]);

  const hasDot = (d: Date) =>
    interviews.some((iv) => sameDay(new Date(iv.scheduled_at), d));

  return (
    <div>
      {/* Month nav */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          title="Previous month"
          onClick={() => onChangeMonth(-1)}
          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-violet/10 transition-colors"
          style={{ color: "var(--c-muted)" }}>
          <ChevronLeft size={13} />
        </button>
        <span className="text-[12.5px] font-bold text-secondary-ink">
          {MONTHS_EN[month]} {year}
        </span>
        <button
          type="button"
          title="Next month"
          onClick={() => onChangeMonth(1)}
          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-violet/10 transition-colors"
          style={{ color: "var(--c-muted)" }}>
          <ChevronRight size={13} />
        </button>
      </div>

      {/* Day-of-week labels */}
      <div className="grid grid-cols-7 mb-1">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <div
            key={d}
            className="text-center text-[9px] font-bold text-reassure">
            {d}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className="grid grid-cols-7 gap-y-[2px]">
        {grid.map((date, i) =>
          !date ? (
            <div key={`e-${i}`} />
          ) : (
            <button
              key={date.toISOString()}
              onClick={() => onSelectDate(date)}
              className="relative flex flex-col items-center justify-center h-8 sm:h-[26px] rounded-full transition-all"
              style={{
                background:
                  selectedDate && sameDay(date, selectedDate)
                    ? "var(--c-pri)"
                    : sameDay(date, today)
                      ? "color-mix(in srgb, var(--c-pri) 20%, transparent)"
                      : "transparent",
              }}>
              <span
                className="text-[10px] font-semibold"
                style={{
                  color:
                    selectedDate && sameDay(date, selectedDate)
                      ? "var(--c-onpri)"
                      : sameDay(date, today)
                        ? "var(--c-pri)"
                        : date.getMonth() !== month
                          ? "var(--c-muted)"
                          : "var(--c-muted)",
                }}>
                {date.getDate()}
              </span>
              {hasDot(date) &&
                !(selectedDate && sameDay(date, selectedDate)) && (
                  <span className="absolute bottom-[2px] w-[3px] h-[3px] rounded-full bg-violet" />
                )}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
