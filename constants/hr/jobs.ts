import { Briefcase, Sparkles, TrendingUp, Users } from "lucide-react";

export const STAT_CONFIGS = [
  {
    key: "totalActive" as const,
    label: "Active Positions",
    col: "#0E5C52",
    Icon: Briefcase,
  },
  {
    key: "totalApplicants" as const,
    label: "Total Applicants",
    col: "#0073ea",
    Icon: Users,
  },
  {
    key: "totalShortlisted" as const,
    label: "Shortlisted",
    col: "#ffb900",
    Icon: Sparkles,
  },
  {
    key: "overallAvgMatch" as const,
    label: "Avg Match Score",
    col: "#F2A33A",
    Icon: TrendingUp,
    isPercent: true,
  },
];
