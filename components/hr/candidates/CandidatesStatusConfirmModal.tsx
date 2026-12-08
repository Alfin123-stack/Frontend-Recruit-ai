"use client";

import { createPortal } from "react-dom";
import { m as motion, AnimatePresence } from "framer-motion";
import { ThumbsUp, ThumbsDown, RotateCcw, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { CandidateStatus } from "@/types/candidates";

// ─────────────────────────────────────────────────────────────────────────────
// Statuses HR can change manually via the action dropdown/modal in
// the Candidates Table — excluding the 4 offer-flow statuses (offered/declined/
// expired/hired), which can only change through Evaluate & Offer on the
// Interviews page.
// ─────────────────────────────────────────────────────────────────────────────
export type ConfirmableStatus = "shortlisted" | "review" | "rejected";

// ─────────────────────────────────────────────────────────────────────────────
// LOCK RULE — shared by CandidatesActionDropdown &
// CandidatesModal so the rule stays consistent in one place.
//
// - Candidate already "shortlisted" → Review & Reject buttons are locked.
// - Candidate already "rejected"    → Shortlist & Review buttons are locked.
// - Candidate "review" (or any other status outside the 2 above) → nothing
//   is locked, HR is still free to move to Shortlist/Reject.
// ─────────────────────────────────────────────────────────────────────────────
export function isStatusLocked(
  currentStatus: CandidateStatus,
  targetStatus: ConfirmableStatus,
): boolean {
  if (currentStatus === "shortlisted") {
    return targetStatus === "review" || targetStatus === "rejected";
  }
  if (currentStatus === "rejected") {
    return targetStatus === "review" || targetStatus === "shortlisted";
  }
  return false;
}

interface StatusConfirmConfig {
  title: string;
  description: (name: string) => string;
  confirmLabel: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  border: string;
}

const CONFIRM_CONFIG: Record<ConfirmableStatus, StatusConfirmConfig> = {
  shortlisted: {
    title: "Shortlist this candidate?",
    description: (name) =>
      `${name} will move to the shortlisted stage and be ready to schedule for an interview.`,
    confirmLabel: "Yes, Shortlist",
    icon: ThumbsUp,
    color: "var(--c-pri)",
    bg: "color-mix(in srgb, var(--c-pri) 12%, transparent)",
    border: "color-mix(in srgb, var(--c-pri) 30%, transparent)",
  },
  review: {
    title: "Move to In Review?",
    description: (name) =>
      `${name} will be marked as under further review.`,
    confirmLabel: "Yes, Move",
    icon: RotateCcw,
    color: "var(--c-info)",
    bg: "rgba(0,115,234,0.12)",
    border: "rgba(0,115,234,0.3)",
  },
  rejected: {
    title: "Reject this candidate?",
    description: (name) =>
      `${name} will be marked as rejected. This status can still be changed until the offer process begins.`,
    confirmLabel: "Yes, Reject",
    icon: ThumbsDown,
    color: "var(--c-bad)",
    bg: "rgba(244,63,94,0.12)",
    border: "rgba(244,63,94,0.3)",
  },
};

// ADDED: single source of truth for the success toast after the status
// actually changes — called from handleConfirm in
// CandidatesActionDropdown.tsx & CandidatesModal.tsx so the label stays
// in sync with CONFIRM_CONFIG above (if the title/label changes later,
// there is no need to change the toast message in 2 separate places).
//
// The toast type is matched to the tone of each status: shortlisted → success
// (green), review → info-ish using toast.message with a cyan color via
// style, rejected → toast.error (red) because semantically this is a
// negative decision for the candidate even though it is not an app error.
export function showStatusToast(
  status: ConfirmableStatus,
  candidateName: string,
) {
  const cfg = CONFIRM_CONFIG[status];
  const message = `${candidateName} → ${
    status === "shortlisted"
      ? "Shortlisted"
      : status === "review"
        ? "In Review"
        : "Rejected"
  }`;

  if (status === "rejected") {
    toast.error(message, {
      description: "Candidate status successfully changed to Rejected.",
    });
    return;
  }

  if (status === "review") {
    toast(message, {
      description: "Candidate status successfully changed to In Review.",
      style: { borderLeft: `3px solid ${cfg.color}` },
    });
    return;
  }

  toast.success(message, {
    description: "Candidate status successfully changed to Shortlisted.",
  });
}

export function CandidatesStatusConfirmModal({
  status,
  candidateName,
  onConfirm,
  onCancel,
  loading = false,
}: {
  status: ConfirmableStatus;
  candidateName: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}) {
  const cfg = CONFIRM_CONFIG[status];
  const Icon = cfg.icon;

  const modal = (
    <AnimatePresence>
      <div data-sheet className="fixed inset-0 z-[9999] flex items-center justify-center bg-ink/70 backdrop-blur-sm p-4">
        <div
          className="absolute inset-0"
          onClick={loading ? undefined : onCancel}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-[360px] rounded-[24px] overflow-hidden"
          style={{
            background: "var(--c-soft)",
            border: "1px solid rgba(14,92,82,0.2)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
          }}>
          <div
            className="h-[3px] w-full"
            style={{
              background: `linear-gradient(90deg,${cfg.color},transparent)`,
            }}
          />
          <div className="p-6">
            <div
              className="w-12 h-12 rounded-[13px] flex items-center justify-center mx-auto mb-4"
              style={{
                background: cfg.bg,
                color: cfg.color,
                border: `1px solid ${cfg.border}`,
              }}>
              <Icon size={20} />
            </div>
            <div className="text-center mb-5">
              <div className="font-bold text-[1rem] text-ink mb-1">
                {cfg.title}
              </div>
              <p className="text-[0.8rem] text-nav leading-[1.65]">
                {cfg.description(candidateName)}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onCancel}
                disabled={loading}
                className="flex-1 py-[10px] rounded-[10px] text-[0.83rem] font-medium cursor-pointer transition-all disabled:opacity-40"
                style={{
                  background: "var(--c-soft)",
                  border: "1px solid rgba(14,92,82,0.15)",
                  color: "var(--c-muted)",
                }}>
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="flex-1 py-[10px] rounded-[10px] text-[0.83rem] font-bold cursor-pointer transition-all disabled:opacity-40 flex items-center justify-center gap-2"
                style={{
                  background: cfg.bg,
                  border: `1px solid ${cfg.border}`,
                  color: cfg.color,
                }}>
                {loading && <Loader2 size={13} className="animate-spin" />}
                {cfg.confirmLabel}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return typeof document !== "undefined"
    ? createPortal(modal, document.body)
    : null;
}