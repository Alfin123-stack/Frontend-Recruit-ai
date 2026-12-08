import { computeStats } from "@/lib/helpers/candidate/applications";
import { Application, Interview } from "@/types/candidate/dashboard";
import { BarChart2, Briefcase, Calendar, TrendingUp } from "lucide-react";


interface StatsBarProps {
  applications: Application[];
  interviews: Interview[];
}

export default function ApplicationsStatsBar({
  applications,
  interviews,
}: StatsBarProps) {
  const { total, inProgress, responseRate, upcomingIv } = computeStats(
    applications,
    interviews,
  );

  const stats = [
    {
      label: "Total Applications",
      value: total,
      Icon: Briefcase,
      color: "text-violet",
      bg: "bg-violet/8",
    },
    {
      label: "In Progress",
      value: inProgress,
      Icon: TrendingUp,
      color: "text-[var(--c-info)]",
      bg: "bg-[#0073ea]/8",
    },
    {
      label: "Response Rate",
      value: `${responseRate}%`,
      Icon: BarChart2,
      color: "text-violet",
      bg: "bg-quote-pink/8",
    },
    {
      label: "Upcoming Interviews",
      value: upcomingIv,
      Icon: Calendar,
      color: "text-[var(--c-amber)]",
      bg: "bg-[#ffb900]/8",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
      {stats.map(({ label, value, Icon, color, bg }) => (
        <div
          key={label}
          className="bg-canvas border border-rule rounded-[14px] p-4">
          <div
            className={`w-8 h-8 rounded-[8px] ${bg} flex items-center justify-center mb-3`}>
            <Icon size={15} className={color} />
          </div>
          <div
            className={`text-[1.4rem] font-black ${color} leading-none mb-1`}>
            {value}
          </div>
          <div className="text-[0.68rem] text-nav leading-tight">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
