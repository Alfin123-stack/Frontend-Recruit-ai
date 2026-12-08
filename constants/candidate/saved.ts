import { FilterValue, InsightType } from "@/types/candidate/saved";
import { AlertCircle, Brain, Sparkles } from "lucide-react";

export { PALETTE_COLORS as COLORS } from "../shared";

export const FILTER_OPTIONS: { val: FilterValue; label: string }[] = [
  { val: "all", label: "All" },
  { val: "active", label: "Active" },
  { val: "expiring", label: "⚡ Expiring Soon" },
  { val: "expired", label: "Expired" },
];

export const INSIGHT_CONFIG: Record<
  InsightType,
  {
    color: string;
    bg: string;
    border: string;
    Icon: React.ComponentType<{ size?: number; className?: string }>;
  }
> = {
  tip: {
    color: "text-quote-pink",
    bg: "bg-quote-pink/[0.06]",
    border: "border-quote-pink/15",
    Icon: Brain,
  },
  warning: {
    color: "text-[var(--c-amber)]",
    bg: "bg-[#ffb900]/[0.06]",
    border: "border-[#ffb900]/15",
    Icon: AlertCircle,
  },
  success: {
    color: "text-violet",
    bg: "bg-violet/[0.06]",
    border: "border-violet/15",
    Icon: Sparkles,
  },
};