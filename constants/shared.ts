import type { JobForm } from "@/types/jobs";

export const DAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const PALETTE_COLORS = [
  "#0E5C52",
  "#0073ea",
  "#0073ea",
  "#00d2d2",
  "#0E5C52",
  "#F2A33A",
  "#00d2d2",
  "#F2A33A",
  "#ffb900",
  "#ffb900",
  "#df2f4a",
  "#F2A33A",
] as const;

export const getPaletteColor = (i: number): string =>
  PALETTE_COLORS[i % PALETTE_COLORS.length];

export const RANK_COLORS = ["#ffb900", "#94a3b8", "#cd7f32"] as const;

export const STATUS_MAP: Record<string, { label: string; color: string }> = {
  applied:     { label: "Submitted",   color: "var(--c-info)" },
  review:      { label: "In Review",   color: "var(--c-amber)" },
  shortlisted: { label: "Shortlisted", color: "#0E5C52" },
  rejected:    { label: "Rejected",    color: "var(--c-bad)" },
};

export const IV_STATUS_MAP: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  scheduled: { label: "Scheduled",  color: "var(--c-info)", bg: "rgba(0,115,234,0.08)"  },
  done:      { label: "Completed",  color: "#0E5C52", bg: "rgba(14,92,82,0.08)" },
  cancelled: { label: "Cancelled",  color: "var(--c-bad)", bg: "rgba(239,68,68,0.08)"  },
};

export const EMPTY_FORM: JobForm = {
  title:        "",
  description:  "",
  requirements: "",
  salary:       "",
  location:     "",
  type:         "Full-time",
  skills:       "",
  benefits:     "",
  deadline:     "",
};

export const JOB_TYPE_FILTERS = [
  "All",
  "Remote",
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
];

export const STATUS_CONFIG_UI: Record<
  string,
  { text: string; color: string; bg: string; border: string }
> = {
  applied:     { text: "Application Submitted", color: "var(--c-amber)", bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.25)"  },
  review:      { text: "Under Review",          color: "var(--c-info)", bg: "rgba(0,115,234,0.08)",   border: "rgba(0,115,234,0.25)"   },
  shortlisted: { text: "You're Shortlisted!",   color: "#0E5C52", bg: "rgba(14,92,82,0.08)",  border: "rgba(14,92,82,0.25)"  },
  rejected:    { text: "Not Selected",          color: "var(--c-bad)", bg: "rgba(239,68,68,0.08)",   border: "rgba(239,68,68,0.25)"   },
};

export const LOCATION_FILTERS = [
  "All",
  "Jakarta",
  "Bandung",
  "Surabaya",
  "Remote",
];