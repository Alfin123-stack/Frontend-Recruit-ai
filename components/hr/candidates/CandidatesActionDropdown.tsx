"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { m as motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Eye,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  MoreHorizontal,
  Check,
  Lock,
  ClipboardList,
} from "lucide-react";
import { CandidateRaw, CandidateStatus } from "@/types/candidates";
import { STATUS_CONFIG } from "@/constants/candidates";
import {
  CandidatesStatusConfirmModal,
  isStatusLocked,
  showStatusToast,
  type ConfirmableStatus,
} from "./CandidatesStatusConfirmModal";

// Statuses only ever set automatically by a form/flow elsewhere (schedule
// interview, evaluation, offer letter, offer accept/decline, onboarding
// email), never by clicking a dropdown item manually. Once a candidate
// reaches one of these, Shortlist/Review/Reject are locked so HR can't
// accidentally overwrite an in-progress or finished stage.
//
// RENAME: previously "OFFER_FLOW_STATUSES" — no longer accurate because
// it now covers more than the offer flow (interview & evaluated happen
// BEFORE the offer letter is sent).
//
// FIX: "accepted" removed — it was also removed from CandidateStatus
// (types/candidates.ts), because deriveDisplayStatus() never actually
// returns this value to the UI.
//
// ADDED: "interview" (set automatically on Create Interview submit),
// "evaluated" (set automatically on EvaluationModal submit with a Hire
// recommendation, before the offer letter is sent), "onboard" (set
// automatically once the onboarding email is sent successfully).
const AUTOMATED_STATUSES: CandidateStatus[] = [
  "interview",
  "evaluated",
  "offered",
  "declined",
  "expired",
  "hired",
  "onboard",
];

export function CandidatesActionDropdown({
  candidate,
  onStatusChange,
  onView,
  onSendOnboarding,
}: {
  candidate: CandidateRaw;
  onStatusChange: (id: string, status: CandidateStatus) => void;
  onView: () => void;
  // Opens OnboardingModal for this candidate. Only shown in the menu when
  // candidate.status === "hired". Requires the field
  // `onboarding_sent?: boolean` on the CandidateRaw type (types/candidates.ts).
  onSendOnboarding: (candidate: CandidateRaw) => void;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);
  // ADDED: status awaiting HR confirmation via
  // CandidatesStatusConfirmModal — previously, clicking Shortlist/Review/Reject
  // called onStatusChange directly with no confirmation dialog, even though
  // CandidatesStatusConfirmModal was fully built but never rendered anywhere
  // (dead code). Now clicking a status item only sets this pending status;
  // the actual execution happens in handleConfirm after HR clicks "Yes, ..."
  // in the modal.
  const [pendingStatus, setPendingStatus] = useState<ConfirmableStatus | null>(
    null,
  );

  const isLocked = AUTOMATED_STATUSES.includes(
    candidate.status as CandidateStatus,
  );
  // FIX: this condition used to check `status === "accepted" || status ===
  // "hired"`. That was half dead code — the backend (updateOfferStatus) sets
  // `status` straight to "hired" in the same row when offer_status becomes
  // "accepted", so "accepted" never actually reaches the UI as a
  // `candidate.status` value (see deriveDisplayStatus in
  // useCandidatesData.ts). Simplified to the only condition that can occur.
  const canSendOnboarding = candidate.status === "hired";

  const updatePos = useCallback(() => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    // Locked state renders a shorter menu (1 item instead of 4) — except
    // "hired" status, which gets 1 extra item (the onboarding button).
    const dropdownH = isLocked ? (canSendOnboarding ? 130 : 90) : 160;
    const spaceBelow = window.innerHeight - rect.bottom;
    const top =
      spaceBelow < dropdownH ? rect.top - dropdownH - 4 : rect.bottom + 4;
    setPos({ top, left: rect.right - 160 });
  }, [isLocked, canSendOnboarding]);

  const handleOpen = (e: React.MouseEvent) => {
    e.stopPropagation();
    updatePos();
    setOpen((o) => !o);
  };

  // NOTE: onStatusChange is typed `(id, status) => void` — there is no Promise
  // to await here, so `loading` in
  // CandidatesStatusConfirmModal does not really represent an in-flight
  // request; it just closes the modal right after the call. If
  // onStatusChange in useCandidatesData becomes async later, make
  // handleConfirm async + await, then set a real loading state before
  // setPendingStatus(null).
  const handleConfirm = () => {
    if (!pendingStatus) return;
    onStatusChange(candidate.id, pendingStatus);
    // ADDED: visual confirmation toast after the status is changed successfully.
    showStatusToast(pendingStatus, candidate.name);
    setPendingStatus(null);
  };

  const handleCancel = () => setPendingStatus(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  // ── Action items (View Detail is always active, unrelated to status) ───
  const viewItem = {
    label: "View Detail",
    icon: Eye,
    action: () => {
      onView();
      setOpen(false);
    },
    color: "var(--c-ink)",
  };

  // ── Status items — each checked against the candidate's current status ─
  const statusItems: Array<{
    label: string;
    status: CandidateStatus;
    icon: React.ElementType;
    color: string;
  }> = [
    {
      label: "Shortlist",
      status: "shortlisted",
      icon: ThumbsUp,
      color: "var(--c-pri)",
    },
    {
      label: "In Review",
      status: "review",
      icon: RotateCcw,
      color: "var(--c-info)",
    },
    {
      label: "Reject",
      status: "rejected",
      icon: ThumbsDown,
      color: "var(--c-bad)",
    },
  ];

  const menu = (
    <AnimatePresence>
      {open && (
        <>
          <div
            className="fixed inset-0 z-[9998]"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.12 }}
            className="fixed z-[9999] rounded-[10px] overflow-hidden w-44"
            style={{
              top: pos.top,
              left: pos.left,
              background: "var(--c-soft)",
              border: "1px solid rgba(14,92,82,0.2)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
            }}>
            {/* View Detail */}
            <button
              type="button"
              title={viewItem.label}
              onClick={(e) => {
                e.stopPropagation();
                viewItem.action();
              }}
              className="flex items-center gap-2 w-full px-3 py-[9px] text-[12px] font-semibold text-left transition-colors hover:bg-[rgba(14,92,82,0.06)]"
              style={{ color: viewItem.color }}>
              <viewItem.icon size={12} />
              {viewItem.label}
            </button>

            <div
              className="h-px mx-1"
              style={{ background: "color-mix(in srgb, var(--c-pri) 10%, transparent)" }}
            />

            {/* Status actions — hidden once the candidate is past the
                manual review stage (interview/evaluated/offer
                flow/onboard). Those stages only ever change via their own
                form/flow (Create Interview, Evaluate & Offer, onboarding
                email), not this menu. */}
            {isLocked ? (
              <>
                {/* Send Onboarding Email button — only for "hired"
                    status. */}
                {canSendOnboarding && (
                  <button
                    type="button"
                    title={
                      candidate.onboarding_sent
                        ? "Onboarding email has been sent"
                        : "Send Onboarding Email"
                    }
                    disabled={candidate.onboarding_sent}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSendOnboarding(candidate);
                      setOpen(false);
                    }}
                    className="flex items-center gap-2 w-full px-3 py-[9px] text-[12px] font-semibold text-left transition-colors hover:bg-[rgba(14,92,82,0.06)] disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ color: "var(--c-pri)" }}>
                    <ClipboardList size={12} />
                    {candidate.onboarding_sent
                      ? "Onboarding Sent"
                      : "Send Onboarding Email"}
                  </button>
                )}
                <div
                  className="flex items-center gap-2 w-full px-3 py-[9px] text-[11px] font-medium text-left"
                  style={{ color: "var(--c-muted)" }}>
                  <Lock size={11} />
                  Managed via Interview &amp; Offer flow
                </div>
              </>
            ) : (
              statusItems.map(({ label, status, icon: Icon, color }) => {
                const isActive = candidate.status === status;
                // FIX: previously only `isActive` was checked here —
                // if the candidate was already "shortlisted", the "In Review"
                // and "Reject" buttons could still be clicked from this dropdown (unlike
                // CandidatesModal.tsx, which correctly uses
                // isStatusLocked). Likewise if already "rejected",
                // "In Review" and "Shortlist" should be locked. Now it
                // uses the same rule, a single source of truth, as
                // CandidatesModal.
                const isCrossLocked = isStatusLocked(
                  candidate.status as CandidateStatus,
                  status as ConfirmableStatus,
                );
                const disabled = isActive || isCrossLocked;
                return (
                  <button
                    key={status}
                    type="button"
                    title={
                      isActive
                        ? `Candidate is already ${label}`
                        : isCrossLocked
                          ? `Can’t be changed — candidate is already ${
                              STATUS_CONFIG[candidate.status as CandidateStatus]
                                ?.label ?? candidate.status
                            }`
                          : `Change status to ${label}`
                    }
                    disabled={disabled}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (disabled) return;
                      // FIX: previously `onStatusChange(candidate.id, status)`
                      // was called directly here with no confirmation. Now it
                      // only opens CandidatesStatusConfirmModal — the actual execution
                      // moved to handleConfirm.
                      setPendingStatus(status as ConfirmableStatus);
                      setOpen(false);
                    }}
                    className="flex items-center justify-between gap-2 w-full px-3 py-[9px] text-[12px] font-semibold text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      color,
                      background: isActive ? `${withAlpha(color,"14")}` : "transparent",
                    }}
                    onMouseEnter={(e) => {
                      if (!disabled)
                        (e.currentTarget as HTMLButtonElement).style.background =
                          "color-mix(in srgb, var(--c-pri) 6%, transparent)";
                    }}
                    onMouseLeave={(e) => {
                      if (!disabled)
                        (e.currentTarget as HTMLButtonElement).style.background =
                          "transparent";
                    }}>
                    <span className="flex items-center gap-2">
                      <Icon size={12} />
                      {label}
                    </span>
                    {isActive && <Check size={12} />}
                  </button>
                );
              })
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <div>
      <button
        ref={btnRef}
        type="button"
        title="Candidate action options"
        onClick={handleOpen}
        className="w-7 h-7 flex items-center justify-center rounded-[7px] transition-colors text-nav hover:bg-[rgba(14,92,82,0.08)]"
        style={{
          background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
          border: "1px solid rgba(14,92,82,0.12)",
        }}>
        <MoreHorizontal size={14} />
      </button>
      {typeof document !== "undefined" && createPortal(menu, document.body)}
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