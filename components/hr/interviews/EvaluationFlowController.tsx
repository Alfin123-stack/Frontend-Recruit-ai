"use client";

import { m as motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Loader2, Clock, FileSignature, ArrowRight } from "lucide-react";
import EvaluationModal from "./EvaluationModal";
import OfferLetterModal from "./OfferLetterModal";
import { useEvaluationFlow } from "@/hooks/dashboard/hr/useEvaluationFlow";
import type { Interview } from "@/types/calendar";

interface EvaluationFlowControllerProps {
  /** Expose flow.start() to parent via ref or render prop */
  flow: ReturnType<typeof useEvaluationFlow>;
  companyName: string;
}

/**
 * Drop this component anywhere in the HR interviews page.
 * Parent controls when to open via flow.start(interview, email, company).
 *
 * Example in parent:
 *   const flow = useEvaluationFlow();
 *   ...
 *   <button onClick={() => flow.start(interview, candidate.email, company.name)}>
 *     Evaluate
 *   </button>
 *   <EvaluationFlowController flow={flow} companyName={company.name} />
 */
export default function EvaluationFlowController({
  flow,
  companyName,
}: EvaluationFlowControllerProps) {
  const {
    stage,
    interview,
    candidateEmail,
    evaluation,
    errorMessage,
    handleHire,
    confirmOffer,
    handleReject,
    handleConsider,
    handleOfferSent,
    reset,
  } = flow;

  return (
    <>
      {/* ── Step 1: Evaluation form ── */}
      {stage === "evaluating" && interview && (
        <EvaluationModal
          interview={interview}
          candidateEmail={candidateEmail}
          companyName={companyName}
          onClose={reset}
          onHire={handleHire}
          onReject={handleReject}
          onConsider={handleConsider}
        />
      )}

      {/* ── Step 1b: Saving evaluation to database ── */}
      {stage === "submitting" && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-surface/90 backdrop-blur-sm">
          <div
            className="rounded-[14px] px-8 py-6 flex flex-col items-center gap-3"
            style={{ background: "var(--c-surface)", border: "1px solid rgba(0,0,0,0.08)" }}>
            <Loader2 size={28} className="text-violet animate-spin" />
            <p className="text-[0.85rem] text-nav">Saving evaluation...</p>
          </div>
        </div>
      )}

      {/* ── Step 1c: Loading a previously-saved "hire" evaluation before
           resuming to the offer letter (resumeOffer()) ── */}
      {/* ADDED: stage "loading_offer" previously had no render at all
          here — while the GET /api/evaluations/application/:id fetch
          runs in resumeOffer(), the screen was just blank with no indication
          that anything was happening. */}
      {stage === "loading_offer" && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-surface/90 backdrop-blur-sm">
          <div
            className="rounded-[14px] px-8 py-6 flex flex-col items-center gap-3"
            style={{ background: "var(--c-surface)", border: "1px solid rgba(0,0,0,0.08)" }}>
            <Loader2 size={28} className="text-violet animate-spin" />
            <p className="text-[0.85rem] text-nav">Loading evaluation data...</p>
          </div>
        </div>
      )}

      {/* ── Step 2a-pre: confirmation before the offer letter form opens ── */}
      {/* FIX: previously, as soon as a Hire evaluation was saved, the stage went straight to
          "offering" and OfferLetterModal rendered automatically with no pause.
          Now handleHire in useEvaluationFlow stops first at stage
          "offer_confirm" — this screen is rendered there, and
          OfferLetterModal (below) only opens if HR explicitly clicks
          "Create Offer Now" (which calls flow.confirmOffer()).
          NOTE: resumeOffer() NEVER goes to "offer_confirm" —
          it goes straight to "offering", because the HR who calls resumeOffer
          has already explicitly chosen to continue to the offer letter (see the comment in
          useEvaluationFlow.ts), so there is no need to ask again here. */}
      <AnimatePresence>
        {stage === "offer_confirm" && interview && evaluation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-surface/90 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="rounded-[16px] px-8 py-8 flex flex-col items-center gap-3 text-center max-w-[340px]"
              style={{ background: "var(--c-surface)", border: "1px solid rgba(14,92,82,0.25)" }}>
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: "color-mix(in srgb, var(--c-pri) 12%, transparent)" }}>
                <CheckCircle2 size={28} className="text-violet" />
              </div>
              <h3 className="text-[1rem] font-black text-ink">
                Evaluation Saved
              </h3>
              <p className="text-[0.78rem] text-nav leading-relaxed">
                {interview.candidate_name ?? "This candidate"} is recommended for hire. Create the offer letter now, or continue later from the candidate page.
              </p>
              <div className="flex gap-2 w-full mt-2">
                <button
                  onClick={reset}
                  className="flex-1 py-[10px] rounded-[9px] text-[0.8rem] font-bold transition-all cursor-pointer border"
                  style={{
                    background: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
                    borderColor: "color-mix(in srgb, var(--c-ink) 8%, transparent)",
                    color: "var(--c-muted)",
                  }}>
                  Later
                </button>
                <button
                  onClick={confirmOffer}
                  className="flex-[1.4] flex items-center justify-center gap-2 py-[10px] rounded-full text-[0.8rem] font-bold bg-violet hover:bg-violet text-onpri transition-all cursor-pointer border-0">
                  <FileSignature size={14} />
                  Create Offer Now
                  <ArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Step 2a: Offer letter form ── */}
      {stage === "offering" && interview && evaluation && (
        <OfferLetterModal
          applicationId={interview.application_id}
          candidateName={interview.candidate_name ?? "Candidate"}
          candidateEmail={candidateEmail}
          jobTitle={interview.job_title ?? ""}
          companyName={companyName}
          evaluation={evaluation}
          onClose={reset}
          onSent={handleOfferSent}
        />
      )}

      {/* ── Step 2b: Rejection sending spinner ── */}
      {stage === "sending_rejection" && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-surface/90 backdrop-blur-sm">
          <div
            className="rounded-[14px] px-8 py-6 flex flex-col items-center gap-3"
            style={{ background: "var(--c-surface)", border: "1px solid rgba(0,0,0,0.08)" }}>
            <Loader2 size={28} className="text-violet animate-spin" />
            <p className="text-[0.85rem] text-nav">Sending rejection notification...</p>
          </div>
        </div>
      )}

      {/* ── Done: Offer sent ── */}
      <AnimatePresence>
        {stage === "done_offer" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-surface/90 backdrop-blur-sm"
            onClick={reset}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="rounded-[16px] px-8 py-8 flex flex-col items-center gap-3 text-center max-w-[320px]"
              style={{ background: "var(--c-surface)", border: "1px solid rgba(14,92,82,0.25)" }}>
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: "color-mix(in srgb, var(--c-pri) 12%, transparent)" }}>
                <CheckCircle2 size={28} className="text-violet" />
              </div>
              <h3 className="text-[1rem] font-black text-ink">Offer Sent!</h3>
              <p className="text-[0.78rem] text-nav leading-relaxed">
                The offer letter has been sent via email and in-app notification.
                You will be notified when the candidate responds.
              </p>
              <button
                onClick={reset}
                className="mt-1 px-6 py-2 rounded-full text-[0.8rem] font-bold bg-violet hover:bg-violet text-onpri transition-all cursor-pointer border-0">
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Done: Rejection sent ── */}
      <AnimatePresence>
        {stage === "done_rejection" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-surface/90 backdrop-blur-sm"
            onClick={reset}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="rounded-[16px] px-8 py-8 flex flex-col items-center gap-3 text-center max-w-[320px]"
              style={{ background: "var(--c-surface)", border: "1px solid rgba(0,0,0,0.08)" }}>
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: "rgba(107,114,128,0.1)" }}>
                <XCircle size={28} className="text-reassure" />
              </div>
              <h3 className="text-[1rem] font-black text-ink">Rejection Sent</h3>
              <p className="text-[0.78rem] text-nav leading-relaxed">
                The candidate has been notified via email and in-app notification
                with your feedback.
              </p>
              <button
                onClick={reset}
                className="mt-1 px-6 py-2 rounded-[9px] text-[0.8rem] font-bold transition-all cursor-pointer border"
                style={{
                  background: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
                  borderColor: "color-mix(in srgb, var(--c-ink) 8%, transparent)",
                  color: "var(--c-muted)",
                }}>
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Done: Evaluation saved as "Consider" ── */}
      <AnimatePresence>
        {stage === "done_consider" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-surface/90 backdrop-blur-sm"
            onClick={reset}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="rounded-[16px] px-8 py-8 flex flex-col items-center gap-3 text-center max-w-[320px]"
              style={{ background: "var(--c-surface)", border: "1px solid rgba(245,158,11,0.25)" }}>
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: "rgba(245,158,11,0.12)" }}>
                <Clock size={28} className="text-[var(--c-amber)]" />
              </div>
              <h3 className="text-[1rem] font-black text-ink">Evaluation Saved</h3>
              <p className="text-[0.78rem] text-nav leading-relaxed">
                Marked as &quot;Consider&quot;. No notification was sent — you can decide later.
              </p>
              <button
                onClick={reset}
                className="mt-1 px-6 py-2 rounded-[9px] text-[0.8rem] font-bold transition-all cursor-pointer border"
                style={{
                  background: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
                  borderColor: "color-mix(in srgb, var(--c-ink) 8%, transparent)",
                  color: "var(--c-muted)",
                }}>
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Error state ── */}
      <AnimatePresence>
        {stage === "error" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-surface/90 backdrop-blur-sm"
            onClick={reset}>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="rounded-[16px] px-8 py-8 flex flex-col items-center gap-3 text-center max-w-[320px]"
              style={{ background: "var(--c-surface)", border: "1px solid rgba(239,68,68,0.25)" }}>
              <XCircle size={28} className="text-[var(--c-bad)]" />
              <h3 className="text-[1rem] font-black text-ink">Something went wrong</h3>
              <p className="text-[0.78rem] text-[var(--c-bad)]">{errorMessage}</p>
              <button
                onClick={reset}
                className="px-6 py-2 rounded-[9px] text-[0.8rem] font-bold text-ink bg-[#df2f4a] hover:bg-[#df2f4a] transition-all cursor-pointer border-0">
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}