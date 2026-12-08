"use client";

import { MetricCard } from "@/components/ui/monday";
import {
  Briefcase,
  Users,
  Inbox,
  Calendar,
  UserCheck,
  UserX,
  ArrowUpRight,
} from "lucide-react";

interface StatCardsProps {
  uniqueJobsCount: number;
  total: number;
  totalInterviews: number;
  totalHired: number;
  totalRejected: number;
  shortlisted: number;
}

export function StatCards({
  uniqueJobsCount,
  total,
  totalInterviews,
  totalHired,
  totalRejected,
  shortlisted,
}: StatCardsProps) {
  const cards = [
    {
      Icon: Briefcase,
      color: "var(--c-pri)",
      bg: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
      num: uniqueJobsCount,
      label: "Active Jobs",
      sub: "open positions",
    },
    {
      Icon: Users,
      color: "var(--c-info)",
      bg: "rgba(0,115,234,0.1)",
      num: total,
      label: "Total Candidates",
      sub: `${shortlisted} shortlisted`,
    },
    {
      Icon: Inbox,
      color: "#F2A33A",
      bg: "rgba(242,163,58,0.1)",
      num: total,
      label: "Applications",
      sub: "all time",
    },
    {
      Icon: Calendar,
      color: "var(--c-amber)",
      bg: "rgba(245,158,11,0.1)",
      num: totalInterviews,
      label: "Interviews",
      sub: "scheduled & done",
    },
    {
      Icon: UserCheck,
      color: "var(--c-pri)",
      bg: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
      num: totalHired,
      label: "Hired",
      sub: "all positions",
    },
    {
      Icon: UserX,
      color: "var(--c-bad)",
      bg: "rgba(239,68,68,0.08)",
      num: totalRejected,
      label: "Rejected",
      sub: "all positions",
    },
  ];

  const tags = ["#CFE9DD", "#00d2d2", "#F7D5CB", "#ffb900", "#00c875", "#F2A33A"];
  return (
    <div className="mb-10 mt-4 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map(({ num, label, sub }, i) => (
        <MetricCard key={label} tag={tags[i]} label={label} sub={sub} value={num} />
      ))}
    </div>
  );
}
