"use client";

// app/dashboard/candidate/_components/StatsGrid.tsx
// CSR — animated number counter, must run on the client

import { useEffect, useState } from "react";
import { MetricCard } from "@/components/ui/monday";
import { Briefcase, Star, Calendar, Target } from "lucide-react";

interface DashboardStatsGridProps {
  totalApplications: number;
  shortlistedCount: number;
  upcomingInterviewCount: number;
  avgMatchScore: number;
  hasCv: boolean;
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value === 0) return;
    let current = 0;
    const step = Math.ceil(value / 30);
    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(current);
      }
    }, 20);
    return () => clearInterval(timer);
  }, [value]);

  return <>{display}</>;
}

export function DashboardStatsGrid({
  totalApplications,
  shortlistedCount,
  upcomingInterviewCount,
  avgMatchScore,
  hasCv,
}: DashboardStatsGridProps) {
  const stats = [
    {
      Icon: Briefcase,
      color: "var(--c-pri)",
      bg: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
      value: totalApplications,
      suffix: "",
      label: "Total Applications",
      sub: "all positions",
    },
    {
      Icon: Star,
      color: "var(--c-amber)",
      bg: "rgba(245,158,11,0.1)",
      value: shortlistedCount,
      suffix: "",
      label: "Shortlisted",
      sub: "interview chances",
    },
    {
      Icon: Calendar,
      color: "var(--c-info)",
      bg: "rgba(0,115,234,0.1)",
      value: upcomingInterviewCount,
      suffix: "",
      label: "Interviews Scheduled",
      sub: "coming soon",
    },
    {
      Icon: Target,
      color: "#F2A33A",
      bg: "rgba(242,163,58,0.1)",
      value: avgMatchScore,
      suffix: avgMatchScore > 0 ? "%" : "",
      label: "Avg Match Score",
      sub: hasCv && totalApplications > 0 ? "vs. application skills" : "upload your CV first",
      placeholder: !hasCv || totalApplications === 0 ? "—" : null,
    },
  ];

  const tags = ["#CFE9DD", "#ffb900", "#00d2d2", "#F7D5CB"];
  return (
    <div className="mb-10 mt-4 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
      {stats.map(({ value, suffix, label, sub, placeholder }, i) => (
        <MetricCard key={label} tag={tags[i]} label={label} sub={sub} value={placeholder ?? (<><AnimatedNumber value={value} />{suffix}</>)} />
      ))}
    </div>
  );
}
