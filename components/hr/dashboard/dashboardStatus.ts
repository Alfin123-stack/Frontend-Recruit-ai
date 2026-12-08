import { toast } from "sonner";
import { ThumbsUp, ThumbsDown, Eye, CheckCircle2, Send } from "lucide-react";
import type { CandidateUI } from "@/types/hr/dashboard";
import { getRec } from "@/lib/helpers/hr/dashboard";
import { REC_ICON_MAP } from "@/constants/hr/dashboard";

// ── Decision-state helpers ─────────────────────────────────────────────────
// Moved from the old DashboardCandidateRanking.tsx (component split) —
// shared by DashboardCandidateModal & DashboardJobGroupTable
// so the definition of "final / decided" lives in just one place.
export const DECIDED_STATUSES = new Set([
  "shortlisted",
  "offered",
  "hired",
  "rejected",
]);

export function isLocked(status: string) {
  return DECIDED_STATUSES.has(status);
}

// ── Status confirm dialog data ──────────────────────────────────────────────
export type ConfirmableStatus = "shortlisted" | "review" | "rejected";

export type StatusConfirmInfo = {
  title: string;
  description: (name: string) => string;
  confirmLabel: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  bg: string;
  border: string;
};

export const STATUS_CONFIRM_INFO: Record<ConfirmableStatus, StatusConfirmInfo> = {
  shortlisted: {
    title: "Shortlist this candidate?",
    description: (name) =>
      `${name} will move to the shortlisted stage and be ready to schedule for an interview.`,
    confirmLabel: "Yes, Shortlist",
    Icon: ThumbsUp,
    color: "#0E5C52",
    bg: "rgba(14,92,82,0.12)",
    border: "rgba(14,92,82,0.3)",
  },
  review: {
    title: "Move to In Review?",
    description: (name) =>
      `${name} will be marked as under further review.`,
    confirmLabel: "Yes, Move",
    Icon: Eye,
    color: "var(--c-info)",
    bg: "rgba(0,115,234,0.12)",
    border: "rgba(0,115,234,0.3)",
  },
  rejected: {
    title: "Reject this candidate?",
    description: (name) =>
      `${name} will be marked as rejected. This status can still be changed until the offer process begins.`,
    confirmLabel: "Yes, Reject",
    Icon: ThumbsDown,
    color: "var(--c-bad)",
    bg: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.3)",
  },
};

// ADDED: sonner toast after a candidate's status has actually changed (Shortlist
// / Review / Reject). Its tone follows STATUS_CONFIRM_INFO above — if the
// label changes later, the toast message follows automatically, no need to edit
// it manually elsewhere.
export function showStatusToast(status: ConfirmableStatus, candidateName: string) {
  const label =
    status === "shortlisted"
      ? "Shortlisted"
      : status === "review"
        ? "In Review"
        : "Rejected";
  const message = `${candidateName} → ${label}`;
  const description = `Candidate status successfully changed to ${label}.`;

  if (status === "rejected") {
    toast.error(message, { description });
    return;
  }
  if (status === "review") {
    toast(message, {
      description,
      style: { borderLeft: `3px solid ${STATUS_CONFIRM_INFO.review.color}` },
    });
    return;
  }
  toast.success(message, { description });
}

// ADDED: sonner toast for the send-onboarding-email action — it didn't exist in
// the previous version (it was only handled via the internal OnboardingModal / the button's
// disabled state, with no explicit notification).
export function showOnboardingSentToast(candidateName: string) {
  toast.success(`Onboarding email sent`, {
    description: `Onboarding details have been sent to ${candidateName}.`,
    style: { borderLeft: "3px solid #0E5C52" },
  });
}

// Scores can legitimately be 0, so a falsy check (`c.matchScore ? ... : "—"`)
// wrongly hides a real 0 — and since matchScore is sometimes still
// undefined/null while the AI match is being computed, the same falsy check causes
// a flicker to "—" even though the value is on its way. This makes the "no data yet" case
// explicit instead of piggybacking on truthiness.
export function hasScore(val: number | null | undefined): val is number {
  return typeof val === "number" && !Number.isNaN(val);
}

// ── Recommendation display ──────────────────────────────────────────────────
export type RecDisplay = {
  label: string;
  color: string;
  bg: string;
  border: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
};

export function getRecommendationDisplay(c: CandidateUI): RecDisplay {
  switch (c.status) {
    case "hired":
      return {
        label: "Hired",
        color: "#0E5C52",
        bg: "rgba(14,92,82,0.12)",
        border: "rgba(14,92,82,0.32)",
        Icon: CheckCircle2,
      };
    case "offered":
      return {
        label: "Offer Sent",
        color: "var(--c-info)",
        bg: "rgba(0,115,234,0.1)",
        border: "rgba(0,115,234,0.28)",
        Icon: Send,
      };
    case "shortlisted":
      return {
        label: "Shortlisted",
        color: "#0E5C52",
        bg: "rgba(14,92,82,0.08)",
        border: "rgba(14,92,82,0.22)",
        Icon: ThumbsUp,
      };
    case "rejected":
      return {
        label: "Rejected",
        color: "var(--c-bad)",
        bg: "rgba(239,68,68,0.08)",
        border: "rgba(239,68,68,0.22)",
        Icon: ThumbsDown,
      };
    default: {
      // No decision yet — fall back to the AI recommendation.
      const rec = getRec(c.resumeScore, c.matchScore);
      const RecIcon =
        REC_ICON_MAP[rec.iconName as keyof typeof REC_ICON_MAP] ?? CheckCircle2;
      return {
        label: rec.label,
        color: rec.color,
        bg: rec.bg,
        border: rec.border,
        Icon: RecIcon,
      };
    }
  }
}
