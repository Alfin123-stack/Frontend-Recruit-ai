"use client";

import { useState, useCallback } from "react";
import type { Interview } from "@/types/calendar";
import type { EvaluationResult } from "@/components/hr/interviews/EvaluationModal";
import { sendRejectionAction } from "@/actions/rejectionActions";
import { apiFetch } from "@/lib/api";

export type EvaluationFlowStage =
  | "idle"
  | "evaluating"
  | "submitting"
  | "loading_offer"
  | "offer_confirm"
  | "offering"
  | "sending_rejection"
  | "done_offer"
  | "done_rejection"
  | "done_consider"
  | "error";

export interface EvaluationFlowState {
  stage: EvaluationFlowStage;
  interview: Interview | null;
  candidateEmail: string;
  companyName: string;
  evaluation: EvaluationResult | null;
  errorMessage: string;
}

/**
 * Orchestrates the post-interview flow:
 *   1. HR opens EvaluationModal            → stage: "evaluating"
 *   1b. Evaluation is persisted to backend → stage: "submitting"
 *   2a. Hire → confirm before offer letter → stage: "offer_confirm"
 *   2a'. HR confirms → opens OfferLetterModal → stage: "offering"
 *   2b. Reject → sends rejection email     → stage: "sending_rejection" → "done_rejection"
 *   2c. Consider → saved, no email sent    → stage: "done_consider"
 *   3. Offer sent                           → stage: "done_offer"
 *
 * Usage:
 *   const flow = useEvaluationFlow(token, fetchData);
 *   flow.start(interview, candidateEmail, companyName);
 *
 * `onSuccess` (optional) is called every time an evaluation is saved
 * to the backend (hire/reject/consider) — used by the parent to refetch the
 * interview list so the UI (status/Evaluate button) updates immediately
 * without a manual reload.
 */
export function useEvaluationFlow(token: string, onSuccess?: () => void) {
  const [state, setState] = useState<EvaluationFlowState>({
    stage: "idle",
    interview: null,
    candidateEmail: "",
    companyName: "",
    evaluation: null,
    errorMessage: "",
  });

  /** Step 1 — HR clicks "Evaluate" on an interview card */
  const start = useCallback(
    (interview: Interview, candidateEmail: string, companyName: string) => {
      setState({
        stage: "evaluating",
        interview,
        candidateEmail,
        companyName,
        evaluation: null,
        errorMessage: "",
      });
    },
    [],
  );

  /**
   * Resume directly at the Offer Letter step for a candidate whose status is
   * already "evaluated" (HR chose Hire and the evaluation was saved to the
   * backend earlier) but whose offer letter hasn't been sent yet — e.g.
   * HR closed/cancelled the OfferLetterModal midway and then reloaded the
   * page, so the local `evaluation` state is gone.
   *
   * Unlike `start()`: this does NOT reopen the EvaluationModal (the evaluation
   * is final and must not be re-evaluated); instead it fetches the saved
   * "hire" evaluation via
   * GET /api/evaluations/application/:applicationId, then sets the
   * stage straight to "offering".
   *
   * FIX: deliberately goes straight to "offering", NOT "offer_confirm" — unlike
   * handleHire below. An HR user calling resumeOffer() has already
   * explicitly chosen to continue to the offer letter (usually via the
   * "Continue to Offer" button in the table of "evaluated" candidates),
   * so there's no need to ask again via the "offer_confirm" screen —
   * that only matters right after a new Hire evaluation is submitted, when
   * HR may not intend to continue to the offer letter right away.
   */
  const resumeOffer = useCallback(
    async (interview: Interview, candidateEmail: string, companyName: string) => {
      setState({
        stage: "loading_offer",
        interview,
        candidateEmail,
        companyName,
        evaluation: null,
        errorMessage: "",
      });

      try {
        const evaluations = await apiFetch(
          `/api/evaluations/application/${interview.application_id}`,
          token,
        );
        // Take the latest "hire" evaluation — the endpoint returns the evaluation
        // history (may be more than one if the interview was repeated or
        // evaluated more than once), ordered by created_at DESC from the
        // backend, so just take the first match.
        const hireEvaluation = (evaluations ?? []).find(
          (e: { recommendation: string }) => e.recommendation === "hire",
        );

        if (!hireEvaluation) {
          setState((prev) => ({
            ...prev,
            stage: "error",
            errorMessage:
              "The “Hire” evaluation for this candidate was not found. Try refreshing the page.",
          }));
          return;
        }

        setState((prev) => ({
          ...prev,
          stage: "offering",
          evaluation: {
            score: hireEvaluation.score,
            notes: hireEvaluation.notes ?? "",
            recommendation: "hire",
          },
        }));
      } catch (err) {
        setState((prev) => ({
          ...prev,
          stage: "error",
          errorMessage:
            err instanceof Error
              ? err.message
              : "Failed to load candidate evaluation data.",
        }));
      }
    },
    [token],
  );

  /**
   * Save the evaluation to POST /api/evaluations. Called in all three branches
   * (hire/reject/consider) because score & notes must be saved
   * regardless of HR's recommendation — previously the evaluation only lived in
   * React state and vanished once the modal closed, never reaching the backend.
   */
  const saveEvaluation = useCallback(
    async (interview: Interview, evaluation: EvaluationResult) => {
      await apiFetch("/api/evaluations", token, {
        method: "POST",
        body: JSON.stringify({
          application_id: interview.application_id,
          interview_id: interview.id,
          score: evaluation.score,
          recommendation: evaluation.recommendation,
          notes: evaluation.notes,
          ...(evaluation.criteria ? { criteria: evaluation.criteria } : {}),
          ...(evaluation.override_reason ? { override_reason: evaluation.override_reason } : {}),
        }),
      });
    },
    [token],
  );

  /**
   * Set the candidate's status to "evaluated". Used ONLY in handleHire,
   * after the evaluation is saved but BEFORE the offer letter is actually
   * sent — so if HR closes/cancels the OfferLetterModal midway, the
   * candidate's status doesn't get stuck at "offered" while no offer was
   * sent. Fire-and-forget: on failure, the flow isn't aborted
   * (the evaluation is already saved), it's just logged to the console.
   */
  const markEvaluated = useCallback(
    async (applicationId: string) => {
      try {
        await apiFetch(`/api/applications/${applicationId}/status`, token, {
          method: "PUT",
          body: JSON.stringify({ status: "evaluated" }),
        });
      } catch (err) {
        console.error(
          "[useEvaluationFlow] failed to update status to 'evaluated':",
          err,
        );
      }
    },
    [token],
  );

  /** Step 2a — HR chose "Hire" in EvaluationModal */
  const handleHire = useCallback(
    async (evaluation: EvaluationResult) => {
      const { interview } = state;
      if (!interview) return;

      setState((prev) => ({ ...prev, stage: "submitting", evaluation }));

      try {
        await saveEvaluation(interview, evaluation);
        onSuccess?.();
      } catch (err) {
        setState((prev) => ({
          ...prev,
          stage: "error",
          errorMessage:
            err instanceof Error ? err.message : "Failed to save evaluation.",
        }));
        return;
      }

      // ADDED: change status to "evaluated" before moving on to the offer
      // letter form (see the markEvaluated comment above).
      await markEvaluated(interview.application_id);

      // FIX: previously went straight to `stage: "offering"` here — as soon as the
      // Hire evaluation was saved, OfferLetterModal rendered automatically with no
      // pause. Now it stops at "offer_confirm" first: the Controller
      // shows a confirmation screen ("Create Offer Now" / "Later"),
      // and only proceeds to "offering" (i.e. OfferLetterModal is actually
      // opened) if HR explicitly clicks confirmOffer(). If HR picks
      // "Later", reset() is called from the Controller — the candidate's status stays
      // "evaluated" (just set above), so nothing is lost, and it can be
      // resumed via resumeOffer() at any time.
      setState((prev) => ({ ...prev, stage: "offer_confirm" }));
    },
    [state, saveEvaluation, markEvaluated, onSuccess],
  );

  /**
   * ADDITION — called from the "offer_confirm" confirmation screen when HR clicks
   * "Create Offer Now". The `stage === "offer_confirm"` guard prevents
   * stray calls (e.g. an old button that's still mounted) from changing the
   * stage of an unrelated state.
   */
  const confirmOffer = useCallback(() => {
    setState((prev) =>
      prev.stage === "offer_confirm" ? { ...prev, stage: "offering" } : prev,
    );
  }, []);

  /** Step 2b — HR chose "Reject" → save, then fire-and-forget email */
  const handleReject = useCallback(
    async (evaluation: EvaluationResult) => {
      const { interview, candidateEmail, companyName } = state;
      if (!interview) return;

      setState((prev) => ({ ...prev, stage: "submitting", evaluation }));

      try {
        await saveEvaluation(interview, evaluation);
        onSuccess?.();
      } catch (err) {
        setState((prev) => ({
          ...prev,
          stage: "error",
          errorMessage:
            err instanceof Error ? err.message : "Failed to save evaluation.",
        }));
        return;
      }

      setState((prev) => ({ ...prev, stage: "sending_rejection" }));

      const result = await sendRejectionAction({
        applicationId: interview.application_id,
        candidateName: interview.candidate_name ?? "Candidate",
        candidateEmail,
        jobTitle: interview.job_title ?? "",
        companyName,
        feedback: evaluation.notes,
      });

      if (!result.success) {
        setState((prev) => ({
          ...prev,
          stage: "error",
          errorMessage: result.error,
        }));
        return;
      }

      setState((prev) => ({ ...prev, stage: "done_rejection" }));
    },
    [state, saveEvaluation, onSuccess],
  );

  /** Step 2c — HR chose "Consider" → save only, no email, no notification */
  const handleConsider = useCallback(
    async (evaluation: EvaluationResult) => {
      const { interview } = state;
      if (!interview) return;

      setState((prev) => ({ ...prev, stage: "submitting", evaluation }));

      try {
        await saveEvaluation(interview, evaluation);
        onSuccess?.();
      } catch (err) {
        setState((prev) => ({
          ...prev,
          stage: "error",
          errorMessage:
            err instanceof Error ? err.message : "Failed to save evaluation.",
        }));
        return;
      }

      setState((prev) => ({ ...prev, stage: "done_consider" }));
    },
    [state, saveEvaluation, onSuccess],
  );

  /** Step 3 — Offer letter sent successfully */
  const handleOfferSent = useCallback(() => {
    setState((prev) => ({ ...prev, stage: "done_offer" }));
  }, []);

  /** Reset to idle (close all modals) */
  const reset = useCallback(() => {
    setState({
      stage: "idle",
      interview: null,
      candidateEmail: "",
      companyName: "",
      evaluation: null,
      errorMessage: "",
    });
  }, []);

  return {
    ...state,
    start,
    resumeOffer,
    handleHire,
    confirmOffer,
    handleReject,
    handleConsider,
    handleOfferSent,
    reset,
  };
}