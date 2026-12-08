"use client";

import { Bookmark, Timer, Target, AlertCircle } from "lucide-react";
import { SavedJob } from "../../../types/candidate/saved";
import { isDeadlineSoon, isExpired } from "@/lib/helpers/candidate/saved";



export default function SavedJobsStatsBar({ jobs }: { jobs: SavedJob[] }) {
  const total = jobs.length;
  const expiring = jobs.filter(
    (j) => isDeadlineSoon(j.deadline) && !isExpired(j.deadline),
  ).length;
  const expired = jobs.filter((j) => isExpired(j.deadline)).length;
  const highMatch = jobs.filter((j) => (j.matching_score ?? 0) >= 75).length;

  const stats = [
    {
      label: "Saved",
      value: total,
      Icon: Bookmark,
      color: "text-violet",
      bg: "bg-violet/8",
      border: "border-rule",
    },
    {
      label: "Segera Expired",
      value: expiring,
      Icon: Timer,
      color: "text-[var(--c-amber)]",
      bg: "bg-[#ffb900]/8",
      border: "border-[#ffb900]/12",
    },
    {
      label: "High Match",
      value: highMatch,
      Icon: Target,
      color: "text-violet",
      bg: "bg-quote-pink/8",
      border: "border-quote-pink/12",
    },
    {
      label: "Already Expired",
      value: expired,
      Icon: AlertCircle,
      color: "text-[var(--c-bad)]",
      bg: "bg-[#df2f4a]/8",
      border: "border-[#df2f4a]/12",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
      {stats.map(({ label, value, Icon, color, bg, border }) => (
        <div
          key={label}
          className={`bg-canvas border ${border} rounded-[14px] p-4`}>
          <div
            className={`w-8 h-8 rounded-[8px] ${bg} flex items-center justify-center mb-3`}>
            <Icon size={15} className={color} />
          </div>
          <div
            className={`text-[1.5rem] font-black ${color} leading-none mb-1`}>
            {value}
          </div>
          <div className="text-[0.68rem] text-nav">{label}</div>
        </div>
      ))}
    </div>
  );
}
