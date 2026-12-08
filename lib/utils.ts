// lib/utils.ts
// ─────────────────────────────────────────────────────────────────────────────
// Canonical utility functions — all general helpers are centralized here.
// ─────────────────────────────────────────────────────────────────────────────

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { PALETTE_COLORS } from "@/constants/shared";

// ── Tailwind merge ────────────────────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Color helpers ─────────────────────────────────────────────────────────────
// PALETTE_COLORS is canonical in @/constants/shared — every getColor is re-exported from there.
export { PALETTE_COLORS as PALETTE, getPaletteColor as getColor } from "@/constants/shared";

export const getInitials = (name: string): string =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

// ── Re-export dari constants/shared ──────────────────────────────────────────
export { STATUS_MAP as statusMap, RANK_COLORS as rankColors } from "@/constants/shared";

// ── Score color helpers ───────────────────────────────────────────────────────
export function getScoreColor(s: number): string {
  if (s >= 80) return "#0E5C52";
  if (s >= 65) return "#0073ea";
  if (s >= 50) return "#ffb900";
  return "#df2f4a";
}

export function getScoreGradient(s: number): string {
  if (s >= 80) return "linear-gradient(90deg,#0E5C52,#0073ea)";
  if (s >= 65) return "linear-gradient(90deg,#0073ea,#F2A33A)";
  if (s >= 50) return "linear-gradient(90deg,#ffb900,#ffb900)";
  return "linear-gradient(90deg,#df2f4a,#F2A33A)";
}

// ── Time helpers ──────────────────────────────────────────────────────────────

/**
 * timeAgo — day/week/month format.
 * Contoh: "Today", "3 days ago", "2 weeks ago"
 */
export const timeAgo = (dateStr: string): string => {
  const days = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 86400000,
  );
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return `${Math.floor(days / 30)} months ago`;
};

/**
 * timeAgoShort — short minutes/hours/days format.
 * Example: "5m ago", "2h ago", "3d ago"
 */
export const timeAgoShort = (dateStr: string): string => {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

/**
 * timeAgoNotif — notification format with "Just now" + a date fallback.
 * Example: "Just now", "5m ago", "2h ago", "3d ago", "Jan 12"
 */
export const timeAgoNotif = (dateStr: string): string => {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
  });
};

/**
 * timeAgoLong — long format for minutes/hours/days.
 * Example: "5 minutes ago", "2 hours ago", "3 days ago"
 */
export const timeAgoLong = (dateStr: string): string => {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  return `${Math.floor(diff / 86400)} days ago`;
};

// ── Date check helpers ────────────────────────────────────────────────────────
export const isToday = (d: string): boolean =>
  new Date(d).toDateString() === new Date().toDateString();

export const isTomorrow = (d: string): boolean => {
  const tom = new Date();
  tom.setDate(tom.getDate() + 1);
  return new Date(d).toDateString() === tom.toDateString();
};

// ── Date format helpers ───────────────────────────────────────────────────────
export const formatDeadline = (d: string | null): string =>
  d
    ? new Date(d).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";

export const formatDateLong = (d: string): string =>
  new Date(d).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const formatTime = (d: string): string =>
  new Date(d).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

// ── String helpers ────────────────────────────────────────────────────────────
export function parseRequirements(
  raw: string | string[] | null | undefined,
): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map((s) => s.trim()).filter(Boolean);
  return raw
    .split(/\\n|\n/)
    .map((s) => s.trim().replace(/^[-•*–]\s*/, ""))
    .filter(Boolean);
}

// ── Day label helper ──────────────────────────────────────────────────────────
export const getDayLabel = (d: string): string => {
  if (isToday(d)) return "Today";
  if (isTomorrow(d)) return "Tomorrow";
  return formatDateLong(d);
};

// ── Card color helper ─────────────────────────────────────────────────────────
// Canonical index-based getCardColor (uses PALETTE_COLORS from shared).
// Differs from getCardColor in hr/calendar.ts, which uses charCodeAt + the CARD_COLORS object.
export const getCardColor = (index: number): string =>
  PALETTE_COLORS[index % PALETTE_COLORS.length];
