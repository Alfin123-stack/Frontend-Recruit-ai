"use client";

import { useState, useEffect } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Video,
  Monitor,
} from "lucide-react";

import { DAYS_EN, MONTHS_EN } from "@/constants/candidate/dashboard";
import type { Interview } from "@/types/candidate/dashboard";
import { formatDate, formatTime } from "@/lib/helpers/hr/interviews";

// ── Compute the day difference based on calendar dates, not raw time
//    difference. Comparing ms directly (then dividing by 86400000 and
//    applying Math.ceil) can be off by 1 day if the interview time is later
//    than the current time on the same day — e.g. it's now 09:00 and the
//    interview is at 14:45 today, the difference is only about 5 hours (~0.24
//    days), but Math.ceil rounds it up to 1 so it's treated as "tomorrow".
function daysUntilDate(target: Date, from: Date = new Date()): number {
  const startOfTarget = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  );
  const startOfFrom = new Date(
    from.getFullYear(),
    from.getMonth(),
    from.getDate(),
  );
  return Math.round(
    (startOfTarget.getTime() - startOfFrom.getTime()) / 86400000,
  );
}

export function DashboardCalendar({ interviews }: { interviews: Interview[] }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const interviewDateMap = new Map<string, Interview[]>();
  interviews
    .filter((iv) => iv.status === "scheduled")
    .forEach((iv) => {
      const d = new Date(iv.scheduled_at);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (!interviewDateMap.has(key)) interviewDateMap.set(key, []);
      interviewDateMap.get(key)!.push(iv);
    });

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  // ── "Upcoming" now includes today's interviews that haven't passed yet
  const upcomingAll = interviews
    .filter((iv) => {
      if (iv.status !== "scheduled") return false;
      const ivDate = new Date(iv.scheduled_at);
      // Today's interviews (even if the time has passed slightly) are still included,
      // as long as the calendar date is >= today.
      return daysUntilDate(ivDate, today) >= 0;
    })
    .sort(
      (a, b) =>
        new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime(),
    );

  useEffect(() => {
    if (upcomingAll.length > 0) {
      const d = new Date(upcomingAll[0].scheduled_at);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      setSelectedDate(key);
      setViewMonth(d.getMonth());
      setViewYear(d.getFullYear());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedInterviews = selectedDate
    ? (interviewDateMap.get(selectedDate) ?? [])
    : [];

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  return (
    <div className="bg-canvas border border-[#0073ea]/20 rounded-[24px] overflow-hidden mb-4">
      <div className="px-4 pt-4 pb-3 border-b border-ink/[0.04]">
        {/* Title */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-[6px] bg-[#0073ea]/15 flex items-center justify-center">
              <CalendarDays size={12} className="text-[var(--c-info)]" />
            </div>
            <span className="font-bold text-[0.82rem] text-ink">
              Interview Schedule
            </span>
            {upcomingAll.length > 0 && (
              <span className="px-[6px] py-[1px] rounded-full bg-[#0073ea]/10 text-[var(--c-info)] text-[0.6rem] font-bold border border-[#0073ea]/20">
                {upcomingAll.length}
              </span>
            )}
          </div>
        </div>

        {/* Month navigation */}
        <div className="flex items-center justify-between mb-3">
          <button
            title="Previous month"
            onClick={prevMonth}
            className="w-8 h-8 rounded-[6px] flex items-center justify-center hover:bg-ink/[0.06] text-nav hover:text-ink transition-colors bg-transparent border-0 cursor-pointer">
            <ChevronLeft size={13} />
          </button>
          <span className="text-[0.75rem] font-bold text-secondary-ink">
            {MONTHS_EN[viewMonth]} {viewYear}
          </span>
          <button
            title="Next month"
            onClick={nextMonth}
            className="w-8 h-8 rounded-[6px] flex items-center justify-center hover:bg-ink/[0.06] text-nav hover:text-ink transition-colors bg-transparent border-0 cursor-pointer">
            <ChevronRight size={13} />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {DAYS_EN.map((d) => (
            <div
              key={d}
              className="text-center text-[0.6rem] font-bold text-nav py-[2px]">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-y-[2px]">
          {cells.map((day, idx) => {
            if (day === null) return <div key={`empty-${idx}`} />;
            const key = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const hasInterview = interviewDateMap.has(key);
            const isToday = key === todayKey;
            const isSelected = key === selectedDate;
            const ivs = interviewDateMap.get(key) ?? [];
            const isOnline = ivs.some((iv) => iv.type === "online");
            const isOnsite = ivs.some((iv) => iv.type === "onsite");

            return (
              <button
                key={key}
                title={`${day} ${MONTHS_EN[viewMonth]}${hasInterview ? ` — ${ivs.length} interview` : ""}`}
                onClick={() =>
                  hasInterview && setSelectedDate(isSelected ? null : key)
                }
                className={`relative flex flex-col items-center justify-center w-full aspect-square rounded-[6px] text-[0.7rem] font-medium transition-all duration-150 border-0 cursor-pointer
                  ${
                    isSelected
                      ? "bg-[#0073ea] text-ink font-bold"
                      : isToday
                        ? "bg-violet/15 text-violet ring-1 ring-violet/40"
                        : hasInterview
                          ? "bg-[#0073ea]/10 text-[var(--c-info)] hover:bg-[#0073ea]/20"
                          : "bg-transparent text-nav hover:bg-ink/[0.04] hover:text-secondary-ink"
                  }`}>
                {day}
                {hasInterview && !isSelected && (
                  <div className="absolute bottom-[3px] flex gap-[2px]">
                    {isOnline && (
                      <div className="w-[3px] h-[3px] rounded-full bg-quote-pink" />
                    )}
                    {isOnsite && (
                      <div className="w-[3px] h-[3px] rounded-full bg-[#ffb900]" />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 mt-3 pt-2 border-t border-ink/[0.04]">
          {[
            {
              dot: "bg-violet/60",
              label: "Today",
              size: "w-[6px] h-[6px]",
            },
            {
              dot: "bg-[#0073ea]/60",
              label: "Scheduled",
              size: "w-[6px] h-[6px]",
            },
            { dot: "bg-quote-pink", label: "Online", size: "w-[3px] h-[3px]" },
            { dot: "bg-[#ffb900]", label: "Onsite", size: "w-[3px] h-[3px]" },
          ].map(({ dot, label, size }) => (
            <div
              key={label}
              className="flex items-center gap-1 text-[0.6rem] text-nav">
              <div className={`${size} rounded-full ${dot}`} /> {label}
            </div>
          ))}
        </div>
      </div>

      {/* Selected date interviews */}
      <AnimatePresence>
        {selectedDate && selectedInterviews.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}>
            <div className="px-4 py-3">
              <div className="text-[0.68rem] text-nav font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                <Calendar size={10} className="text-[var(--c-info)]" />
                {new Date(selectedDate + "T00:00:00").toLocaleDateString(
                  "en-US",
                  {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  },
                )}
              </div>
              <div className="space-y-2">
                {selectedInterviews.map((iv) => {
                  const isOnline = iv.type === "online";
                  const daysUntil = daysUntilDate(
                    new Date(iv.scheduled_at),
                    today,
                  );
                  return (
                    <div
                      key={iv.id}
                      className="flex items-center gap-2 p-2 rounded-[9px] bg-ink/[0.025] border border-ink/[0.05]">
                      <div
                        className={`w-7 h-7 rounded-[7px] flex items-center justify-center flex-shrink-0 ${isOnline ? "bg-quote-pink/15 text-violet" : "bg-[#ffb900]/15 text-[var(--c-amber)]"}`}>
                        {isOnline ? <Video size={13} /> : <Monitor size={13} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[0.75rem] text-ink truncate">
                          {iv.job_title ?? "Interview"}
                        </div>
                        <div className="text-[0.65rem] text-nav truncate">
                          {iv.company_name} · {formatTime(iv.scheduled_at)}
                        </div>
                      </div>
                      <div
                        className={`text-[0.62rem] font-bold flex-shrink-0 ${daysUntil <= 0 ? "text-[var(--c-bad)]" : daysUntil === 1 ? "text-[var(--c-amber)]" : "text-[var(--c-info)]"}`}>
                        {daysUntil <= 0
                          ? "Today"
                          : daysUntil === 1
                            ? "Tomorrow"
                            : `${daysUntil}h`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upcoming list (when nothing selected) */}
      {upcomingAll.length > 0 && !selectedDate && (
        <div className="px-4 pb-4">
          <div className="text-[0.68rem] text-nav font-bold uppercase tracking-wider mb-2">
            Upcoming
          </div>
          <div className="space-y-2">
            {upcomingAll.slice(0, 3).map((iv) => {
              const isOnline = iv.type === "online";
              const daysUntil = daysUntilDate(new Date(iv.scheduled_at), today);
              return (
                <div
                  key={iv.id}
                  className="flex items-center gap-2 p-2 rounded-[9px] bg-ink/[0.025] border border-ink/[0.05]">
                  <div
                    className={`w-7 h-7 rounded-[7px] flex items-center justify-center flex-shrink-0 ${isOnline ? "bg-quote-pink/15 text-violet" : "bg-[#ffb900]/15 text-[var(--c-amber)]"}`}>
                    {isOnline ? <Video size={13} /> : <Monitor size={13} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[0.75rem] text-ink truncate">
                      {iv.job_title ?? "Interview"}
                    </div>
                    <div className="text-[0.65rem] text-nav">
                      {formatDate(iv.scheduled_at)} ·{" "}
                      {formatTime(iv.scheduled_at)}
                    </div>
                  </div>
                  <div
                    className={`text-[0.62rem] font-bold flex-shrink-0 ${daysUntil <= 0 ? "text-[var(--c-bad)]" : daysUntil === 1 ? "text-[var(--c-amber)]" : "text-[var(--c-info)]"}`}>
                    {daysUntil <= 0
                      ? "Today!"
                      : daysUntil === 1
                        ? "Tomorrow"
                        : `${daysUntil} days`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {upcomingAll.length === 0 && (
        <div className="px-4 pb-4 text-center">
          <div className="text-[0.72rem] text-nav py-3">
            No interviews scheduled yet.
          </div>
        </div>
      )}
    </div>
  );
}