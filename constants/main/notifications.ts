import { BarChart3, Bell, Calendar, FileText, Gift, XCircle } from "lucide-react";
import type { FilterId, StatDef } from "@/types/main/notifications";

export const FILTER_LABELS: Record<string, string> = {
  all: "All",
  unread: "Unread",
  read: "Read",
};

export const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "status_update", label: "Status" },
  { id: "interview", label: "Interview" },
  { id: "offer_letter", label: "Offers" },
  { id: "rejection", label: "Rejections" },
  { id: "general", label: "General" },
];

export const DEFAULT_STATS: StatDef[] = [
  {
    label: "Total",
    getValue: (n) => n.length,
    color: "text-violet",
    bg: "bg-violet/10",
    icon: BarChart3,
  },
  {
    label: "Unread",
    getValue: (n) => n.filter((x) => !x.read).length,
    color: "text-[var(--c-amber)]",
    bg: "bg-[#ffb900]/10",
    icon: Bell,
  },
  {
    label: "Interview",
    getValue: (n) => n.filter((x) => x.type === "interview").length,
    color: "text-[var(--c-info)]",
    bg: "bg-[#0073ea]/10",
    icon: Calendar,
  },
];

export const TYPE_CONFIG = {
  status_update: {
    gradient: "from-violet/10 to-[#00d2d2]/5",
    border: "border-violet/20",
    accentColors: "linear-gradient(180deg,#0E5C52,#037f4c)",
    shimmerColors:
      "linear-gradient(90deg,transparent 5%,#0E5C52 40%,#037f4c 60%,transparent 95%)",
    iconBg: "bg-violet/10",
    iconColor: "text-violet",
    iconEl: FileText,
    dotColor: "bg-violet",
    pillBg: "bg-violet/10",
    pillText: "text-violet",
    label: "Status",
  },
  interview: {
    gradient: "from-[#0073ea]/10 to-[#0073ea]/5",
    border: "border-[#0073ea]/20",
    accentColors: "linear-gradient(180deg,#0073ea,#0284c7)",
    shimmerColors:
      "linear-gradient(90deg,transparent 5%,#0073ea 40%,#0284c7 60%,transparent 95%)",
    iconBg: "bg-[#0073ea]/10",
    iconColor: "text-[var(--c-info)]",
    iconEl: Calendar,
    dotColor: "bg-[#0073ea]",
    pillBg: "bg-[#0073ea]/10",
    pillText: "text-[var(--c-info)]",
    label: "Interview",
  },
  offer_letter: {
    gradient: "from-violet/15 to-[#0073ea]/5",
    border: "border-violet/30",
    accentColors: "linear-gradient(180deg,#0E5C52,#0073ea)",
    shimmerColors:
      "linear-gradient(90deg,transparent 5%,#0E5C52 40%,#0073ea 60%,transparent 95%)",
    iconBg: "bg-violet/15",
    iconColor: "text-violet",
    iconEl: Gift,
    dotColor: "bg-violet",
    pillBg: "bg-violet/15",
    pillText: "text-violet",
    label: "Offer",
  },
  rejection: {
    gradient: "from-reassure/10 to-reassure/5",
    border: "border-rule/20",
    accentColors: "linear-gradient(180deg,#5C6B67,#4b5563)",
    shimmerColors:
      "linear-gradient(90deg,transparent 5%,#5C6B67 40%,#4b5563 60%,transparent 95%)",
    iconBg: "bg-soft/10",
    iconColor: "text-reassure",
    iconEl: XCircle,
    dotColor: "bg-soft",
    pillBg: "bg-soft/10",
    pillText: "text-reassure",
    label: "Rejection",
  },
  general: {
    gradient: "from-quote-pink/10 to-quote-pink/5",
    border: "border-quote-pink/20",
    accentColors: "linear-gradient(180deg,#0E5C52,#7c3aed)",
    shimmerColors:
      "linear-gradient(90deg,transparent 5%,#0E5C52 40%,#7c3aed 60%,transparent 95%)",
    iconBg: "bg-quote-pink/10",
    iconColor: "text-quote-pink",
    iconEl: Bell,
    dotColor: "bg-quote-pink",
    pillBg: "bg-quote-pink/10",
    pillText: "text-quote-pink",
    label: "General",
  },
} as const;
