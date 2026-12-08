
import { ViewMode } from "@/types/calendar";

// Re-export from shared so existing consumers do not need to change imports
export { DAYS_EN, IV_STATUS_MAP } from "./shared";

// ─── View Modes (from hr/calendar.ts) ────────────────────────────────────────
export const VIEW_MODES: { key: ViewMode; label: string }[] = [
  { key: "month", label: "Month" },
  { key: "week", label: "Week" },
  { key: "day", label: "Day" },
];

// ─── Status Config (from root calendar.ts — used by HR calendar) ─────────────
export const STATUS_CFG: Record<
  string,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  scheduled: {
    label: "Scheduled",
    color: "#0E5C52",
    bg: "rgba(14,92,82,0.15)",
    border: "rgba(14,92,82,0.35)",
    dot: "#0E5C52",
  },
  done: {
    label: "Completed",
    color: "#0E5C52",
    bg: "rgba(14,92,82,0.15)",
    border: "rgba(14,92,82,0.35)",
    dot: "#0E5C52",
  },
  overdue: {
    label: "Overdue",
    color: "var(--c-amber)",
    bg: "rgba(245,158,11,0.15)",
    border: "rgba(245,158,11,0.35)",
    dot: "#ffb900",
  },
  cancelled: {
    label: "Cancelled",
    color: "var(--c-bad)",
    bg: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.3)",
    dot: "#df2f4a",
  },
};

// ─── Card Colors ──────────────────────────────────────────────────────────────
export const CARD_COLORS = [
  {
    bg: "rgba(14,92,82,0.18)",
    border: "rgba(14,92,82,0.0)",
    text: "#c7c8ff",
    sub: "#8b8ef0",
  },
  {
    bg: "rgba(251,191,36,0.15)",
    border: "rgba(251,191,36,0.0)",
    text: "#fde68a",
    sub: "#ffb900",
  },
  {
    bg: "rgba(14,92,82,0.15)",
    border: "rgba(14,92,82,0.0)",
    text: "#037f4c",
    sub: "#0E5C52",
  },
  {
    bg: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.0)",
    text: "#fca5a5",
    sub: "#df2f4a",
  },
  {
    bg: "rgba(242,163,58,0.15)",
    border: "rgba(242,163,58,0.0)",
    text: "#ddd6fe",
    sub: "#F2A33A",
  },
  {
    bg: "rgba(0,115,234,0.13)",
    border: "rgba(0,115,234,0.0)",
    text: "#a5f3fc",
    sub: "#0073ea",
  },
];

// ─── Date Constants (English) ─────────────────────────────────────────────────
export const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const VISIBLE_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

export const CELL_H = 80;

// ─── Scrollbar CSS ────────────────────────────────────────────────────────────
export const SCROLLBAR_STYLE = `
  .cal-scroll::-webkit-scrollbar { width: 4px; height: 4px; }
  .cal-scroll::-webkit-scrollbar-track { background: transparent; }
  .cal-scroll::-webkit-scrollbar-thumb { background: rgba(14,92,82,0.15); border-radius: 99px; }
  .cal-scroll::-webkit-scrollbar-thumb:hover { background: rgba(14,92,82,0.28); }
  .cal-scroll { scrollbar-width: thin; scrollbar-color: rgba(14,92,82,0.15) transparent; }
`;
