"use client";

import { m as motion, AnimatePresence } from "framer-motion";
import {
  X,
  Star,
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
  ClipboardCheck,
  Gauge,
  FileText,
  ThumbsUp,
} from "lucide-react";
import type { Interview } from "@/types/calendar";
import { useInterviewsEvaluation } from "@/hooks/dashboard/hr/useInterviewsEvaluation";
import RichTextEditor from "./RichTextEditorLazy";
import { isRichTextEmpty } from "./richTextUtils";
import EvaluationScorecard from "./EvaluationScorecard";

export type EvaluationResult = {
  score: number; // 1–10
  notes: string;
  recommendation: "hire" | "reject" | "consider";
  /** Optional structured scorecard, each criterion rated 1–5. */
  criteria?: { name: string; score: number }[];
  /** Optional reasoning for the decision (kept for accountability, never shown to the candidate). */
  override_reason?: string;
};

interface EvaluationModalProps {
  interview: Interview;
  candidateEmail: string;
  companyName: string;
  onClose: () => void;
  /** Called when HR clicks Hire — parent opens OfferLetterModal */
  onHire: (evaluation: EvaluationResult) => void;
  /** Called when HR clicks Reject — parent sends rejection email */
  onReject: (evaluation: EvaluationResult) => void;
  /** Called when HR clicks Consider — parent saves evaluation only, no email */
  onConsider: (evaluation: EvaluationResult) => void;
}

const SCORE_LABELS: Record<number, string> = {
  1: "Very poor",
  2: "Poor",
  3: "Below average",
  4: "Average",
  5: "Satisfactory",
  6: "Good",
  7: "Very good",
  8: "Excellent",
  9: "Outstanding",
  10: "Exceptional",
};

const RECOMMENDATIONS = [
  {
    id: "hire" as const,
    label: "Hire",
    icon: CheckCircle2,
    color: "var(--c-pri)",
    bg: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
    border: "color-mix(in srgb, var(--c-pri) 30%, transparent)",
  },
  {
    id: "consider" as const,
    label: "Consider",
    icon: Clock,
    color: "var(--c-amber)",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.3)",
  },
  {
    id: "reject" as const,
    label: "Reject",
    icon: XCircle,
    color: "var(--c-bad)",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.25)",
  },
];

function EvaluationSection({
  label,
  icon,
}: {
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 mt-1">
      <span className="text-violet/70">{icon}</span>
      <span className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-nav">
        {label}
      </span>
      <div className="flex-1 h-px bg-violet/10" />
    </div>
  );
}

export default function EvaluationModal({
  interview,
  companyName,
  onClose,
  onHire,
  onReject,
  onConsider,
}: EvaluationModalProps) {
  const {
    score,
    setScore,
    notes,
    setNotes,
    recommendation,
    setRecommendation,
    criteria,
    setCriteria,
    rationale,
    setRationale,
    submitting,
    handleSubmit,
  } = useInterviewsEvaluation({ onHire, onReject, onConsider });

  const isEdit = false; // kept for parity with JobsFormModal's icon-swap pattern

  return (
    <AnimatePresence>
      <div data-sheet className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-ink/40 backdrop-blur-[4px]">
        <div className="absolute inset-0" onClick={onClose} />
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[520px] max-h-[92dvh] flex flex-col bg-canvas border border-rule rounded-[24px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-violet/40 to-transparent flex-shrink-0" />

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-rule flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[10px] bg-violet/10 border border-rule flex items-center justify-center text-violet">
                <ClipboardCheck size={15} />
              </div>
              <div>
                <h2 className="font-medium tracking-[-0.02em] text-[0.95rem] text-ink leading-none">
                  Post-Interview Evaluation
                </h2>
                <p className="text-[0.72rem] text-nav mt-[3px]">
                  {interview.candidate_name} · {interview.job_title}
                </p>
              </div>
            </div>
            <button
              title="close"
              onClick={onClose}
              className="w-8 h-8 rounded-[7px] bg-ink/[0.03] border border-ink/[0.07] flex items-center justify-center text-nav hover:text-ink hover:border-violet/25 transition-all cursor-pointer">
              <X size={14} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
            <EvaluationSection label="Overall Score" icon={<Gauge size={12} />} />

            {/* Score */}
            <div className="flex flex-col gap-[5px]">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-[6px] text-[0.7rem] font-semibold text-nav tracking-[0.08em] uppercase">
                  <span className="opacity-60">
                    <Star size={10} />
                  </span>
                  Score
                </label>
                <div className="flex items-center gap-1">
                  <span className="text-[1.05rem] font-black text-violet">
                    {score}
                  </span>
                  <span className="text-[0.65rem] text-reassure">/10</span>
                  <span className="ml-2 text-[0.68rem] text-nav">
                    — {SCORE_LABELS[score]}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer mt-1"
                style={{
                  background: `linear-gradient(to right, #0E5C52 ${(score - 1) * 11.1}%, rgba(0,0,0,0.07) ${(score - 1) * 11.1}%)`,
                }}
              />
              <div className="flex justify-between mt-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <div
                    key={n}
                    className="flex flex-col items-center gap-[2px] cursor-pointer"
                    onClick={() => setScore(n)}>
                    <Star
                      size={9}
                      fill={n <= score ? "var(--c-pri)" : "transparent"}
                      color={n <= score ? "var(--c-pri)" : "color-mix(in srgb, var(--c-ink) 10%, transparent)"}
                    />
                    <span className="text-[0.55rem] text-reassure">{n}</span>
                  </div>
                ))}
              </div>
            </div>

            <EvaluationSection label="Scorecard (optional)" icon={<ClipboardCheck size={12} />} />
            <EvaluationScorecard value={criteria} onChange={setCriteria} />

            <EvaluationSection label="Details" icon={<FileText size={12} />} />

            {/* Notes */}
            <div className="flex flex-col gap-[5px]">
              <label className="flex items-center gap-[6px] text-[0.7rem] font-semibold text-nav tracking-[0.08em] uppercase">
                <span className="opacity-60">
                  <FileText size={10} />
                </span>
                Evaluation Notes <span className="text-[var(--c-bad)] normal-case">*</span>
              </label>
              <RichTextEditor
                value={notes}
                onChange={setNotes}
                placeholder="Write your evaluation — candidate's strengths, performance during interview, cultural fit..."
              />
            </div>

            <EvaluationSection
              label="Recommendation"
              icon={<ThumbsUp size={12} />}
            />

            {/* Recommendation */}
            <div className="flex flex-col gap-[5px]">
              <div className="grid grid-cols-3 gap-2">
                {RECOMMENDATIONS.map(({ id, label, icon: Icon, color, bg, border }) => (
                  <button
                    key={id}
                    onClick={() => setRecommendation(id)}
                    className="flex flex-col items-center gap-1.5 px-3 py-3 rounded-[10px] transition-all cursor-pointer border"
                    style={{
                      background:
                        recommendation === id ? bg : "color-mix(in srgb, var(--c-ink) 2%, transparent)",
                      borderColor:
                        recommendation === id ? border : "color-mix(in srgb, var(--c-ink) 6%, transparent)",
                      color: recommendation === id ? color : "var(--c-muted)",
                    }}>
                    <Icon size={16} />
                    <span className="text-[0.75rem] font-bold">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label htmlFor="eval-rationale" className="text-[0.7rem] font-semibold text-nav tracking-[0.08em] uppercase">
                Reasoning for your decision <span className="normal-case font-normal">(optional · internal)</span>
              </label>
              <textarea
                id="eval-rationale"
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                rows={2}
                maxLength={1000}
                placeholder="Especially useful if your decision differs from the AI suggestion"
                className="w-full resize-none rounded-[9px] bg-soft border border-rule px-3 py-2 text-[0.8rem] outline-none focus:border-violet/40"
              />
            </div>

            {/* Info box */}
            {recommendation === "hire" && (
              <div
                className="rounded-[10px] px-3 py-2.5 text-[0.75rem]"
                style={{
                  background: "color-mix(in srgb, var(--c-pri) 6%, transparent)",
                  border: "1px solid rgba(14,92,82,0.15)",
                  color: "var(--c-muted2)",
                }}>
                ✓ After submitting, you&apos;ll be prompted to fill in the offer letter details.
              </div>
            )}
            {recommendation === "reject" && (
              <div
                className="rounded-[10px] px-3 py-2.5 text-[0.75rem]"
                style={{
                  background: "rgba(239,68,68,0.05)",
                  border: "1px solid rgba(239,68,68,0.15)",
                  color: "var(--c-muted)",
                }}>
                ✗ Your notes will be sent as feedback to the candidate via in-app notification and email.
              </div>
            )}
            {recommendation === "consider" && (
              <div
                className="rounded-[10px] px-3 py-2.5 text-[0.75rem]"
                style={{
                  background: "rgba(245,158,11,0.05)",
                  border: "1px solid rgba(245,158,11,0.15)",
                  color: "var(--c-muted)",
                }}>
                ~ This saves the evaluation without sending any notification yet. You can decide later.
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex gap-2 px-6 py-4 border-t border-rule bg-canvas flex-shrink-0">
            <button
              onClick={onClose}
              className="flex-1 py-[10px] rounded-[10px] border border-rule text-nav text-[0.82rem] font-medium hover:border-violet/30 hover:text-ink transition-all cursor-pointer">
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isRichTextEmpty(notes) || submitting}
              className="flex-[2] flex items-center justify-center gap-2 py-[10px] rounded-[10px] text-[0.82rem] font-bold transition-all cursor-pointer border-0 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background:
                  recommendation === "hire"
                    ? "var(--c-pri)"
                    : recommendation === "reject"
                    ? "rgba(239,68,68,0.85)"
                    : "rgba(245,158,11,0.8)",
                color: recommendation === "hire" ? "#000" : "#fff",
              }}>
              {submitting ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Saving...
                </>
              ) : recommendation === "hire" ? (
                "Submit & Proceed to Offer"
              ) : recommendation === "reject" ? (
                "Submit & Send Rejection"
              ) : (
                "Save Evaluation"
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}