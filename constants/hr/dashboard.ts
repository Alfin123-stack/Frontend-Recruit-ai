// constants/hr-dashboard.ts

import { FilterOption, LegendItem } from "@/types/hr/dashboard";
import { CheckCircle2, AlertCircle, XCircle } from "lucide-react";

export const HR_DASHBOARD_REVALIDATE = 60; // seconds

/** Base URL for all API calls — canonical in @/lib/api. */
export { API as API_BASE_URL } from "@/lib/api";

/** Maximum number of skills displayed per candidate. */
export const MAX_SKILLS_DISPLAYED = 5;

export const REC_ICON_MAP = { CheckCircle2, AlertCircle, XCircle } as const;

// RANK_COLORS → canonical di constants/shared.ts
export { RANK_COLORS } from "../shared";

export const TABLE_HEADERS = [
  "#",
  "Candidates",
  "AI Score",
  "Match",
  "Skills",
  "Recommendation",
  "Status",
  "Actions",
] as const;

export const STATUS_FILTER_OPTIONS: FilterOption[] = [
  { value: "all", label: "All Statuses" },
  { value: "applied", label: "Applied" },
  { value: "review", label: "In Review" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "rejected", label: "Rejected" },
];

// ── Constants ─────────────────────────────────────────────────────────────────
export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

export const CALENDAR_LEGENDS: LegendItem[] = [
  { dot: "bg-violet/60", label: "Today" },
  { dot: "bg-[#0073ea]/60", label: "Has schedule" },
];

export const INDUSTRIES = [
  "Teknologi & Software",
  "E-commerce & Retail",
  "Finance & Fintech",
  "Health & Medical",
  "Education",
  "Manufacturing",
  "Other",
] as const;

export const COMPANY_SIZES = [
  "1–10",
  "11–50",
  "51–200",
  "201–500",
  "500+",
] as const;
