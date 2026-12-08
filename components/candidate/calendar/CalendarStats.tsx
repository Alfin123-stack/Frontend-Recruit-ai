"use client";

import type { Interview } from "@/types/calendar";

interface CalendarStatsProps {
  interviews: Interview[];
}

export default function CalendarStats({ interviews }: CalendarStatsProps) {
  const stats = [
    {
      label: "Scheduled",
      count: interviews.filter((iv) => iv.status === "scheduled").length,
      color: "var(--c-info)",
      bg: "rgba(0,115,234,0.06)",
    },
    {
      label: "Completed",
      count: interviews.filter((iv) => iv.status === "done").length,
      color: "var(--c-pri)",
      bg: "color-mix(in srgb, var(--c-pri) 6%, transparent)",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {stats.map(({ label, count, color, bg }) => (
        <div
          key={label}
          className="rounded-[12px] p-4 border border-ink/[0.05] text-center"
          style={{ background: bg }}>
          <div
            className="text-[1.6rem] font-black leading-none mb-1"
            style={{ color }}>
            {count}
          </div>
          <div className="text-[0.68rem] text-nav">{label}</div>
        </div>
      ))}
    </div>
  );
}
