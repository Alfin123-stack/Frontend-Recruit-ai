"use client";

import { openCv } from "@/lib/cvUrl";
import { withAlpha } from "@/lib/colorAlpha";
import { useState } from "react";
import { getRec, getScoreColor } from "@/lib/helpers/candidate/dashboard";
import { CandidateRaw, CandidateStatus } from "@/types/candidates";
import { m as motion } from "framer-motion";
import {
  X,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Building2,
  Clock,
  FileText,
  ExternalLink,
  Lock,
  ClipboardList,
} from "lucide-react";
import { STATUS_CONFIG } from "@/constants/candidates";
import {
  isStatusLocked,
  CandidatesStatusConfirmModal,
  showStatusToast,
  type ConfirmableStatus,
} from "./CandidatesStatusConfirmModal";

// Same lock set as CandidatesActionDropdown — kept in sync manually since
// each file already keeps its own local action-button config.
//
// FIX: "accepted" removed — it was also removed from CandidateStatus
// (types/candidates.ts), because deriveDisplayStatus() never
// actually returns this value to the UI.
const OFFER_FLOW_STATUSES: CandidateStatus[] = [
  "offered",
  "declined",
  "expired",
  "hired",
];

import { CandidateInsightsPanel } from "./CandidateInsightsPanel";

export function CandidatesModal({
  candidate,
  onClose,
  onStatusChange,
  onSendOnboarding,
}: {
  candidate: CandidateRaw;
  onClose: () => void;
  onStatusChange: (id: string, status: CandidateStatus) => void;
  // Same as in CandidatesActionDropdown — opens OnboardingModal for this
  // candidate, only relevant when status === "hired".
  onSendOnboarding: (candidate: CandidateRaw) => void;
}) {
  const rec = getRec(candidate.resumeScore, candidate.matchScore);
  const RecIcon = rec.icon;
  const st = STATUS_CONFIG[candidate.status as CandidateStatus];
  const isLocked = OFFER_FLOW_STATUSES.includes(
    candidate.status as CandidateStatus,
  );
  // FIX: this condition used to check `status === "accepted" || status ===
  // "hired"`. The backend (updateOfferStatus) sets `status` straight to
  // "hired" in the same row when offer_status becomes "accepted", so
  // "accepted" never actually reaches the UI as a `candidate.status` value
  // (see deriveDisplayStatus in useCandidatesData.ts). Simplified to the
  // only condition that can actually occur.
  const canSendOnboarding = candidate.status === "hired";

  // ADDED: same as in CandidatesActionDropdown — clicking
  // Shortlist/Review/Reject used to call onStatusChange +
  // onClose directly without a confirmation dialog. CandidatesStatusConfirmModal already exists
  // in full but was never rendered anywhere. Now a button click
  // only sets the pending status; execution + closing the detail modal moved to
  // handleConfirm.
  const [pendingStatus, setPendingStatus] = useState<ConfirmableStatus | null>(
    null,
  );

  // NOTE: same as in CandidatesActionDropdown — onStatusChange
  // is typed `(id, status) => void`, there's no Promise to await, so
  // `loading` in CandidatesStatusConfirmModal doesn't represent a real
  // in-flight request.
  const handleConfirm = () => {
    if (!pendingStatus) return;
    onStatusChange(candidate.id, pendingStatus);
    // ADDED: visual confirmation toast after the status is changed successfully.
    showStatusToast(pendingStatus, candidate.name);
    setPendingStatus(null);
    onClose();
  };

  const handleCancel = () => setPendingStatus(null);

  const actionButtons: Array<{
    label: string;
    status: ConfirmableStatus;
    Icon: React.ElementType;
    color: string;
    bg: string;
    border: string;
  }> = [
    {
      label: "Shortlist",
      status: "shortlisted",
      Icon: ThumbsUp,
      color: "var(--c-pri)",
      bg: "color-mix(in srgb, var(--c-pri) 8%, transparent)",
      border: "color-mix(in srgb, var(--c-pri) 22%, transparent)",
    },
    {
      label: "Review",
      status: "review",
      Icon: RotateCcw,
      color: "var(--c-info)",
      bg: "rgba(0,115,234,0.07)",
      border: "rgba(0,115,234,0.2)",
    },
    {
      label: "Reject",
      status: "rejected",
      Icon: ThumbsDown,
      color: "var(--c-bad)",
      bg: "rgba(244,63,94,0.07)",
      border: "rgba(244,63,94,0.2)",
    },
  ];

  return (
    <div data-sheet className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/70 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-[520px] max-h-[90dvh] overflow-y-auto rounded-[24px]"
        style={{
          background: "var(--c-soft)",
          border: "1px solid rgba(14,92,82,0.2)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
        }}>
        <div
          className="h-[3px] w-full rounded-t-[20px]"
          style={{
            background: st
              ? `linear-gradient(90deg,${st.color},transparent)`
              : "transparent",
          }}
        />

        {/* Header */}
        <div
          className="flex items-start justify-between px-6 pt-5 pb-4"
          style={{ borderBottom: "1px solid rgba(14,92,82,0.1)" }}>
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-[12px] flex items-center justify-center font-semibold text-[0.9rem] flex-shrink-0"
              style={{
                background: `${withAlpha(candidate.color,"18")}`,
                color: candidate.color,
              }}>
              {candidate.avatar}
            </div>
            <div>
              <div className="font-bold text-ink text-[15px]">
                {candidate.name}
              </div>
              <div className="text-[12px] text-nav mt-[2px]">
                {candidate.job}
              </div>
              <div className="flex items-center gap-2 mt-2">
                {st && (
                  <span
                    className="inline-flex items-center gap-[5px] px-2 py-[3px] rounded-full text-[11px] font-bold"
                    style={{
                      background: st.bg,
                      color: st.color,
                      border: `1px solid ${st.border}`,
                    }}>
                    <span
                      className="w-[5px] h-[5px] rounded-full"
                      style={{ background: st.color }}
                    />
                    {st.label}
                  </span>
                )}
                <span
                  className="inline-flex items-center gap-[5px] px-2 py-[3px] rounded-full text-[11px] font-bold"
                  style={{
                    background: rec.bg,
                    color: rec.color,
                    border: `1px solid ${rec.border}`,
                  }}>
                  <RecIcon size={10} />
                  {rec.short}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            title="Close modal"
            onClick={onClose}
            className="w-8 h-8 rounded-[8px] flex items-center justify-center transition-colors text-nav hover:bg-[rgba(14,92,82,0.08)]"
            style={{
              background: "var(--c-soft)",
              border: "1px solid rgba(14,92,82,0.15)",
            }}>
            <X size={13} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Score cards */}
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                label: "AI Score",
                val: candidate.resumeScore,
                suffix: "/100",
                gradient: "linear-gradient(90deg,#0E5C52,#0073ea)",
              },
              {
                label: "Match Score",
                val: candidate.matchScore,
                suffix: "%",
                gradient: "linear-gradient(90deg,#F2A33A,#0073ea)",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-[12px] p-4"
                style={{
                  background: "var(--c-soft)",
                  border: "1px solid rgba(14,92,82,0.12)",
                }}>
                <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-nav mb-2">
                  {s.label}
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className="font-semibold text-[2rem] leading-none"
                    style={{ color: getScoreColor(s.val) }}>
                    {s.val || "—"}
                  </span>
                  <span className="text-[11px] text-nav mb-1">
                    {s.suffix}
                  </span>
                </div>
                <div
                  className="h-[4px] rounded-full overflow-hidden"
                  style={{ background: "color-mix(in srgb, var(--c-ink) 5%, transparent)" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.val}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: s.gradient }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Recommendation badge */}
          <div
            className="flex items-center gap-2 px-4 py-3 rounded-[10px] text-[13px] font-semibold"
            style={{
              background: rec.bg,
              color: rec.color,
              border: `1px solid ${rec.border}`,
            }}>
            <RecIcon size={14} />
            {rec.label}
          </div>

          {/* Skills */}
          {candidate.skills.length > 0 && (
            <div>
              <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-nav mb-2">
                Detected Skills
              </div>
              <div className="flex flex-wrap gap-[6px]">
                {candidate.skills.map((s, i) => (
                  <span
                    key={i}
                    className="px-[9px] py-[4px] rounded-[6px] text-[12px] text-ink"
                    style={{
                      background: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
                      border: "1px solid rgba(0,0,0,0.08)",
                    }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <CandidateInsightsPanel candidate={candidate} />

          {/* Meta info */}
          <div
            className="rounded-[12px] p-3 space-y-2"
            style={{
              background: "var(--c-soft)",
              border: "1px solid rgba(14,92,82,0.12)",
            }}>
            <div className="flex items-center gap-2 text-[12px] text-nav">
              <Building2 size={12} className="flex-shrink-0" />
              {candidate.job}
            </div>
            <div className="flex items-center gap-2 text-[12px] text-nav">
              <Clock size={12} className="flex-shrink-0" />
              Applied {candidate.appliedDate}
            </div>
          </div>

          {/* CV link */}
          {candidate.cv_url ? (
            <a
              href="#" onClick={(e) => { e.preventDefault(); void openCv(candidate.id); }}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between w-full px-4 py-[10px] rounded-[10px] text-[13px] font-semibold no-underline text-violet hover:bg-[rgba(14,92,82,0.06)] transition-colors"
              style={{
                background: "var(--c-soft)",
                border: "1px solid rgba(14,92,82,0.15)",
              }}>
              <div className="flex items-center gap-2">
                <FileText size={14} />
                View Candidate CV
              </div>
              <ExternalLink size={12} />
            </a>
          ) : (
            <div
              className="flex items-center justify-center gap-2 w-full py-[10px] rounded-[10px] text-[13px] text-nav"
              style={{
                background: "var(--c-soft)",
                border: "1px solid rgba(14,92,82,0.1)",
              }}>
              <FileText size={14} />
              CV not available
            </div>
          )}

          {/* Action buttons — hidden once in the offer flow; that stage is
              only ever changed via Evaluate & Offer, not this modal. */}
          {isLocked ? (
            <>
              {/* Send Onboarding Email — only for "hired" status. */}
              {canSendOnboarding && (
                <button
                  type="button"
                  title={
                    candidate.onboarding_sent
                      ? "Onboarding email has been sent"
                      : "Send onboarding details to this candidate"
                  }
                  onClick={() => onSendOnboarding(candidate)}
                  disabled={candidate.onboarding_sent}
                  className="flex items-center justify-center gap-2 w-full py-[10px] rounded-[10px] font-bold text-[13px] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
                    color: "var(--c-pri)",
                    border: "1px solid rgba(14,92,82,0.28)",
                  }}>
                  <ClipboardList size={14} />
                  {candidate.onboarding_sent
                    ? "Onboarding Email Already Sent"
                    : "Send Onboarding Email"}
                </button>
              )}
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-[10px] text-[12px] font-medium"
                style={{
                  background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
                  border: "1px solid rgba(0,0,0,0.08)",
                  color: "var(--c-muted)",
                }}>
                <Lock size={13} className="flex-shrink-0" />
                Status is managed via the Evaluate &amp; Offer flow on the
                Interviews page.
              </div>
            </>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {actionButtons.map(({ label, status, Icon, color, bg, border }) => {
                const isActive = candidate.status === status;

                // ADDED: same lock rule as
                // CandidatesActionDropdown (single source of truth in
                // CandidatesStatusConfirmModal.tsx) — if the candidate is already
                // shortlisted, Review & Reject are locked; if already
                // rejected, Shortlist & Review are locked. The "review" status
                // doesn't lock anything.
                const isCrossLocked = isStatusLocked(
                  candidate.status as CandidateStatus,
                  status,
                );
                const disabled = isActive || isCrossLocked;

                const title = isActive
                  ? `Candidate is already ${label}`
                  : isCrossLocked
                    ? `Can’t be changed — candidate is already ${
                        STATUS_CONFIG[candidate.status as CandidateStatus]
                          ?.label ?? candidate.status
                      }`
                    : `Change candidate status to ${label}`;

                return (
                  <button
                    key={status}
                    type="button"
                    title={title}
                    onClick={() => {
                      // FIX: previously `onStatusChange(candidate.id, status);
                      // onClose();` was called right here without
                      // confirmation. Now it only opens
                      // CandidatesStatusConfirmModal — execution + closing the
                      // detail modal moved to handleConfirm.
                      setPendingStatus(status);
                    }}
                    disabled={disabled}
                    className="flex items-center justify-center gap-[6px] py-[9px] rounded-[10px] font-bold text-[13px] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{
                      background: bg,
                      color,
                      border: `1px solid ${border}`,
                    }}>
                    <Icon size={13} />
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
      {/* ADDED: confirmation before the status actually changes */}
      {pendingStatus && (
        <CandidatesStatusConfirmModal
          status={pendingStatus}
          candidateName={candidate.name}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}