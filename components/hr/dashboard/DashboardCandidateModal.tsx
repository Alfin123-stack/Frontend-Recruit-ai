"use client";

import { openCv } from "@/lib/cvUrl";
import { withAlpha } from "@/lib/colorAlpha";
import { useState, useMemo } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import {
  ThumbsUp,
  ThumbsDown,
  Eye,
  Building2,
  X,
  FileText,
  Clock,
  ExternalLink,
  CheckCircle2,
  Brain,
  AlertTriangle,
  ClipboardList,
} from "lucide-react";
import type {
  CandidateUI,
  InsightPanel,
  ScoreItem,
  StatusAction,
} from "@/types/hr/dashboard";
// FIX: needed so onStatusChange can be tightened to CandidateStatus
// — it used to be a free-form `string`, which made `onStatusChange={updateStatus}`
// from DashboardClient.tsx fail type-checking once updateStatus there
// was tightened to (id: string, status: CandidateStatus) => void.
import type { CandidateStatus } from "@/types/candidates";
import { getScoreColor, getScoreGradient, statusMap, computeInsight } from "@/lib/helpers/hr/dashboard";
import {
  isLocked,
  hasScore,
  showStatusToast,
  getRecommendationDisplay,
  type ConfirmableStatus,
} from "./dashboardStatus";
import { DashboardStatusConfirmModal } from "./DashboardStatusConfirmModal";

export function DashboardCandidateModal({
  candidate,
  onClose,
  onStatusChange,
  onSendOnboarding,
}: {
  candidate: CandidateUI;
  onClose: () => void;
  onStatusChange: (id: string, status: CandidateStatus) => void;
  // ADDED: opens OnboardingModal for this candidate. Only relevant when
  // offer_status === "accepted" — see the button in the modal body below.
  onSendOnboarding: (c: CandidateUI) => void;
}) {
  const st = statusMap[candidate.status] ?? {
    label: candidate.status,
    color: "var(--c-muted)",
  };
  const rec = getRecommendationDisplay(candidate);
  const ins = useMemo(() => computeInsight(candidate), [candidate]);

  const RecIcon = rec.Icon;

  const scoreItems: ScoreItem[] = [
    { label: "AI Score", val: candidate.resumeScore, suffix: "/100" },
    { label: "Match Score", val: candidate.matchScore, suffix: "%" },
  ];

  const insightPanels: InsightPanel[] = [
    {
      title: "Strengths",
      items: ins.strengths.slice(0, 3),
      color: "var(--c-pri)",
      bg: "color-mix(in srgb, var(--c-pri) 6%, transparent)",
      border: "color-mix(in srgb, var(--c-pri) 15%, transparent)",
      Icon: CheckCircle2,
    },
    {
      title: "Needs attention",
      items: ins.weaknesses.slice(0, 3),
      color: "var(--c-bad)",
      bg: "rgba(239,68,68,0.05)",
      border: "rgba(239,68,68,0.15)",
      Icon: AlertTriangle,
    },
  ];

  const locked = isLocked(candidate.status);

  // Status awaiting HR confirmation via DashboardStatusConfirmModal —
  // clicking a button only sets the pending status; execution + toast + closing
  // the detail modal happen in handleConfirm.
  const [pendingStatus, setPendingStatus] = useState<ConfirmableStatus | null>(
    null,
  );

  const handleConfirm = () => {
    if (!pendingStatus) return;
    onStatusChange(candidate.id, pendingStatus);
    showStatusToast(pendingStatus, candidate.name);
    setPendingStatus(null);
    onClose();
  };

  const handleCancel = () => setPendingStatus(null);

  const statusActions: StatusAction[] = [
    {
      label: "Shortlist",
      status: "shortlisted",
      Icon: ThumbsUp,
      color: "var(--c-pri)",
      bg: "color-mix(in srgb, var(--c-pri) 8%, transparent)",
      border: "color-mix(in srgb, var(--c-pri) 25%, transparent)",
    },
    {
      label: "Review",
      status: "review",
      Icon: Eye,
      color: "var(--c-info)",
      bg: "rgba(0,115,234,0.07)",
      border: "rgba(0,115,234,0.2)",
    },
    {
      label: "Reject",
      status: "rejected",
      Icon: ThumbsDown,
      color: "var(--c-bad)",
      bg: "rgba(239,68,68,0.07)",
      border: "rgba(239,68,68,0.2)",
    },
  ];

  return (
    <div
      data-sheet className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/40 backdrop-blur-[4px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Candidate detail ${candidate.name}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-[520px] max-h-[92dvh] overflow-y-auto rounded-[24px] bg-canvas border border-rule"
        style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.6)" }}>
        <div
          className="h-[3px] rounded-t-[20px]"
          style={{
            background: `linear-gradient(90deg,${st.color},transparent)`,
          }}
        />

        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4 border-b border-ink/[0.07]">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-12 h-12 rounded-[13px] flex items-center justify-center text-[0.9rem] font-black flex-shrink-0"
              style={{
                background: `${withAlpha(candidate.color,"18")}`,
                border: `1px solid ${withAlpha(candidate.color,"30")}`,
                color: candidate.color,
              }}>
              {candidate.avatar}
            </div>
            <div className="min-w-0">
              <div className="font-black text-[0.95rem] text-ink">
                {candidate.name}
              </div>
              <div className="text-[0.75rem] text-nav mt-[2px] truncate">
                {candidate.job}
              </div>
              <div className="flex gap-2 mt-2 flex-wrap">
                <span
                  className="text-[0.68rem] font-bold px-2 py-[3px] rounded-full flex items-center gap-1"
                  style={{
                    background: `${withAlpha(st.color,"18")}`,
                    color: st.color,
                    border: `1px solid ${withAlpha(st.color,"30")}`,
                  }}>
                  <span
                    className="w-[5px] h-[5px] rounded-full"
                    style={{ background: st.color }}
                    aria-hidden="true"
                  />
                  {st.label}
                </span>
                <span
                  className="text-[0.68rem] font-bold px-2 py-[3px] rounded-full flex items-center gap-1 border"
                  style={{
                    background: rec.bg,
                    color: rec.color,
                    borderColor: rec.border,
                  }}>
                  <RecIcon size={10} aria-hidden="true" /> {rec.label}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            title="Close candidate detail"
            aria-label="Close candidate detail"
            onClick={onClose}
            className="w-8 h-8 rounded-[9px] bg-ink/[0.05] border border-ink/10 flex items-center justify-center cursor-pointer text-nav hover:text-ink hover:bg-ink/[0.08] transition-colors flex-shrink-0">
            <X size={13} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-4">
          {/* Scores */}
          <div className="grid grid-cols-2 gap-3">
            {scoreItems.map((s) => (
              <div
                key={s.label}
                className="rounded-[13px] p-4 bg-ink/[0.03] border border-ink/[0.07]">
                <div className="text-[0.62rem] font-bold uppercase tracking-widest text-nav mb-2">
                  {s.label}
                </div>
                <div className="flex items-end gap-1 mb-3">
                  <span
                    className="font-black text-[2rem] leading-none"
                    style={{ color: getScoreColor(s.val) }}>
                    {hasScore(s.val) ? s.val : "—"}
                  </span>
                  <span className="text-[0.7rem] text-nav mb-[2px]">
                    {s.suffix}
                  </span>
                </div>
                <div className="h-1 rounded-full bg-ink/[0.05] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${hasScore(s.val) ? s.val : 0}%` }}
                    transition={{ duration: 0.9 }}
                    className="h-full rounded-full"
                    style={{ background: getScoreGradient(s.val) }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* AI Analysis */}
          <div className="rounded-[13px] p-4 bg-violet/[0.04] border border-rule">
            <div className="flex items-center gap-2 mb-3">
              <Brain
                size={13}
                className="text-violet"
                aria-hidden="true"
              />
              <span className="text-[0.72rem] font-bold text-violet">
                AI Analysis
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {insightPanels.map(
                ({ title, items, color, bg, border, Icon }) => (
                  <div
                    key={title}
                    className="rounded-[9px] p-3"
                    style={{ background: bg, border: `1px solid ${border}` }}>
                    <div
                      className="text-[0.6rem] font-black uppercase tracking-widest mb-2 flex items-center gap-1"
                      style={{ color }}>
                      <Icon size={9} aria-hidden="true" /> {title}
                    </div>
                    {items.map((s, i) => (
                      <div
                        key={i}
                        className="text-[0.68rem] mb-1 flex items-start gap-1"
                        style={{ color: `${withAlpha(color,"cc")}` }}>
                        <span
                          className="mt-[5px] w-1 h-1 rounded-full flex-shrink-0"
                          style={{ background: color }}
                          aria-hidden="true"
                        />
                        {s}
                      </div>
                    ))}
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Skills */}
          {candidate.skills.length > 0 && (
            <div>
              <div className="text-[0.62rem] font-bold uppercase tracking-widest text-nav mb-2">
                Skills Terdeteksi
              </div>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((s, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-[7px] text-[0.75rem] text-ink bg-ink/[0.04] border border-ink/[0.08]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Meta */}
          <div className="rounded-[12px] p-3 bg-ink/[0.02] border border-ink/[0.06] space-y-2">
            <div className="flex items-center gap-2 text-[0.75rem] text-nav">
              <Building2
                size={12}
                className="text-nav"
                aria-hidden="true"
              />
              {candidate.job}
            </div>
            <div className="flex items-center gap-2 text-[0.75rem] text-nav">
              <Clock size={12} className="text-nav" aria-hidden="true" />
              Dilamar {candidate.appliedDate}
            </div>
          </div>

          {/* CV Link */}
          {candidate.cv_url ? (
            <a
              href="#" onClick={(e) => { e.preventDefault(); void openCv(candidate.id); }}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3 rounded-[11px] no-underline bg-violet/[0.07] border border-rule text-violet text-[0.82rem] font-semibold hover:bg-violet/[0.12] transition-colors">
              <div className="flex items-center gap-2">
                <FileText size={14} aria-hidden="true" /> View Candidate CV
              </div>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : (
            <div className="flex items-center justify-center gap-2 p-3 rounded-[11px] bg-ink/[0.02] border border-ink/[0.06] text-[0.82rem] text-nav">
              <FileText size={14} aria-hidden="true" /> CV not available
            </div>
          )}

          {/* Send Onboarding Email — only shown once the offer has been accepted
              by the candidate. Needs the fields `offer_status`, `onboarding_sent`, `email`
              on CandidateUI (types/hr/dashboard.ts):
              offer_status?: "pending" | "accepted" | "declined" | null;
              onboarding_sent?: boolean;
              email?: string;
              FIX: the backend sets status="hired" as soon as the offer is accepted
              (offer_status="accepted" is a separate field) — combine
              both so it still matches even if offer_status is not yet mapped
              from the API. */}
          {(candidate.offer_status === "accepted" ||
            candidate.status === "hired") && (
            <button
              type="button"
              title={
                candidate.onboarding_sent
                  ? "Onboarding email has been sent"
                  : "Send onboarding details to this candidate"
              }
              onClick={() => onSendOnboarding(candidate)}
              disabled={candidate.onboarding_sent}
              className="flex items-center justify-center gap-2 p-3 rounded-[11px] font-bold text-[0.82rem] cursor-pointer transition-all duration-150 hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
                color: "var(--c-pri)",
                border: "1px solid rgba(14,92,82,0.28)",
              }}>
              <ClipboardList size={13} aria-hidden="true" />
              {candidate.onboarding_sent
                ? "Onboarding Email Already Sent"
                : "Send Onboarding Email"}
            </button>
          )}

          {/* Action buttons */}
          <div className="grid grid-cols-3 gap-2">
            {statusActions.map(({ label, status, Icon, color, bg, border }) => (
              <button
                key={status}
                type="button"
                title={locked ? `${st.label} — decision is final` : label}
                aria-label={`${label} candidate ${candidate.name}`}
                onClick={() => setPendingStatus(status as ConfirmableStatus)}
                disabled={locked || candidate.status === status}
                className="flex items-center justify-center gap-2 p-3 rounded-[11px] font-bold text-[0.82rem] cursor-pointer transition-all duration-150 hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{
                  background: bg,
                  color,
                  border: `1px solid ${border}`,
                }}>
                <Icon size={13} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          {locked && (
            <p className="text-[0.68rem] text-nav text-center -mt-2">
              This candidate is already &quot;{st.label}&quot; — it can&apos;t be changed via quick actions.
            </p>
          )}
        </div>
      </motion.div>
      {pendingStatus && (
        <DashboardStatusConfirmModal
          status={pendingStatus}
          candidateName={candidate.name}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
