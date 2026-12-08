"use client";

// Must be a client component because it uses motion for the stats counter animation.

import { withAlpha } from "@/lib/colorAlpha";
import { m as motion } from "framer-motion";
import { Zap, Briefcase, TrendingUp, CheckCircle2 } from "lucide-react";

type MatchesHeaderProps = {
  totalJobs: number;
  unappliedCount: number;
  highMatchCount: number;
  appliedCount: number;
};

export default function MatchesHeader({
  totalJobs,
  unappliedCount,
  highMatchCount,
  appliedCount,
}: MatchesHeaderProps) {
  const stats = [
    {
      label: "Available Jobs",
      value: totalJobs,
      icon: Briefcase,
      color: "var(--c-pri)",
    },
    {
      label: "Not Applied",
      value: unappliedCount,
      icon: Zap,
      color: "var(--c-info)",
    },
    {
      label: "Match Tinggi (≥60%)",
      value: highMatchCount,
      icon: TrendingUp,
      color: "#F2A33A",
    },
    {
      label: "Applied",
      value: appliedCount,
      icon: CheckCircle2,
      color: "var(--c-amber)",
    },
  ];

  return (
    <div className="mb-5">
      {/* Title */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <div className="font-bold text-[1rem]">Job Matches</div>
          <div className="text-[0.73rem] text-white/35 mt-[2px]">
            Matched based on the skills from your CV analysis
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.35 }}
            className="bg-soft border border-ink/[0.07] rounded-[12px] px-4 py-[14px] flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-[8px] flex items-center justify-center flex-shrink-0"
              style={{ background: `${withAlpha(color,"15")}` }}>
              <Icon size={14} style={{ color }} />
            </div>
            <div>
              <div
                className="font-bold text-[1.15rem] leading-none tabular-nums"
                style={{ color }}>
                {value}
              </div>
              <div className="text-[0.65rem] text-white/30 mt-[3px] leading-tight">
                {label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
