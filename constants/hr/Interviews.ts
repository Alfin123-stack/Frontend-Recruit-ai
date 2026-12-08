// constants/hr/Interviews.ts

import type {
  InterviewStatusKey,
  InterviewStatusStyle,
} from "@/types/hr/interviews";

export const INTERVIEW_STATUS_STYLE: Record<
  InterviewStatusKey,
  InterviewStatusStyle
> = {
  scheduled: {
    bg: "bg-violet/[0.08]",
    color: "text-violet",
    border: "border-violet/20",
    dot: "bg-violet",
    label: "Scheduled",
  },
  scheduled_late: {
    bg: "bg-[#ffb900]/[0.08]",
    color: "text-[var(--c-amber)]",
    border: "border-[#ffb900]/[0.22]",
    dot: "bg-[#ffb900]",
    label: "Overdue",
  },
  done: {
    bg: "bg-quote-pink/[0.08]",
    color: "text-quote-pink",
    border: "border-quote-pink/[0.22]",
    dot: "bg-quote-pink",
    label: "Completed",
  },
  overdue: {
    bg: "bg-[#ffb900]/[0.07]",
    color: "text-[var(--c-amber)]",
    border: "border-[#ffb900]/[0.22]",
    dot: "bg-[#ffb900]",
    label: "Overdue",
  },
  cancelled: {
    bg: "bg-[#df2f4a]/[0.07]",
    color: "text-[var(--c-bad)]",
    border: "border-[#df2f4a]/[0.18]",
    dot: "bg-[#df2f4a]",
    label: "Cancelled",
  },
};

// ── Status Config (hex colors — used in non-Tailwind components) ─────────────
// Moved from types/hr/interviews.ts
export const INTERVIEW_STATUS_CONFIG: Record<
  string,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  scheduled: { label: "Scheduled", color: "#0E5C52", bg: "rgba(14,92,82,0.10)",  border: "rgba(14,92,82,0.28)",  dot: "#0E5C52" },
  done:      { label: "Completed", color: "#0E5C52", bg: "rgba(14,92,82,0.10)",  border: "rgba(14,92,82,0.28)",  dot: "#0E5C52" },
  overdue:   { label: "Overdue",   color: "var(--c-amber)", bg: "rgba(245,158,11,0.10)",  border: "rgba(245,158,11,0.28)",  dot: "#ffb900" },
  cancelled: { label: "Cancelled", color: "var(--c-bad)", bg: "rgba(239,68,68,0.10)",   border: "rgba(239,68,68,0.28)",   dot: "#df2f4a" },
};

// ── Round Config ──────────────────────────────────────────────────────────────
// Moved from types/hr/interviews.ts
export const INTERVIEW_ROUND_CONFIG: Record<string, { color: string; bg: string; border: string }> = {
  "First Interview":  { color: "var(--c-info)", bg: "rgba(0,115,234,0.08)",   border: "rgba(0,115,234,0.25)"   },
  "Second Interview": { color: "#F2A33A", bg: "rgba(242,163,58,0.08)",  border: "rgba(242,163,58,0.25)"  },
  "Final Interview":  { color: "var(--c-amber)", bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.25)"  },
};

export const INTERVIEW_ACCENT_CLASSES = [
  { bg: "bg-violet/[0.18]", text: "text-violet", id: "text-violet/60" },
  { bg: "bg-[#0073ea]/[0.18]",    text: "text-[var(--c-info)]",    id: "text-[var(--c-info)]/60"    },
  { bg: "bg-quote-pink/[0.18]",  text: "text-quote-pink",  id: "text-quote-pink/60"  },
  { bg: "bg-[#ffb900]/[0.18]",   text: "text-[var(--c-amber)]",   id: "text-[var(--c-amber)]/60"   },
  { bg: "bg-[#df2f4a]/[0.18]",    text: "text-[var(--c-bad)]",    id: "text-[var(--c-bad)]/60"    },
  { bg: "bg-[#ffb900]/[0.18]",  text: "text-[var(--c-amber)]",  id: "text-[var(--c-amber)]/60"  },
  { bg: "bg-[#00d2d2]/[0.18]",    text: "text-[var(--c-info)]",    id: "text-[var(--c-info)]/60"    },
  { bg: "bg-quote-pink/[0.18]",  text: "text-quote-pink",  id: "text-quote-pink/60"  },
] as const;
