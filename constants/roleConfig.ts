import { Briefcase, Calendar, Target, User, Users } from "lucide-react";
import type { NotifNavItem } from "@/types/main/notifications";

// ─── Per-role navigation config ───────────────────────────────────────────────

export const ROLE_CONFIG: Record<
  "hr" | "candidate",
  { backHref: string; navItems: NotifNavItem[] }
> = {
  candidate: {
    backHref: "/dashboard/candidate",
    navItems: [
      {
        href: "/dashboard/candidate/applications",
        icon: Briefcase,
        label: "My Applications",
      },
      {
        href: "/dashboard/candidate/matches",
        icon: Target,
        label: "Job Matches",
      },
      {
        href: "/profile",
        icon: User,
        label: "Profile",
      },
    ],
  },
  hr: {
    backHref: "/dashboard/hr",
    navItems: [
      { href: "/dashboard/hr/jobs", icon: Briefcase, label: "Jobs" },
      { href: "/dashboard/hr/candidates", icon: Users, label: "Candidates" },
      {
        href: "/dashboard/hr/interviews",
        icon: Calendar,
        label: "Interview",
      },
    ],
  },
};
