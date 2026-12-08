import { useState } from "react";
import { toast } from "sonner";
import type { EvaluationResult } from "@/components/hr/interviews/EvaluationModal";

export interface UseInterviewsEvaluationParams {
  onHire: (evaluation: EvaluationResult) => void;
  onReject: (evaluation: EvaluationResult) => void;
  onConsider: (evaluation: EvaluationResult) => void;
}

export function useInterviewsEvaluation({
  onHire,
  onReject,
  onConsider,
}: UseInterviewsEvaluationParams) {
  const [score, setScore] = useState(7);
  const [notes, setNotes] = useState("");
  const [recommendation, setRecommendation] =
    useState<EvaluationResult["recommendation"]>("hire");
  const [criteria, setCriteria] = useState<Record<string, number>>({});
  const [rationale, setRationale] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!notes.trim()) {
      toast.error("Evaluation notes are required");
      return;
    }

    setSubmitting(true);
    try {
      const rated = Object.entries(criteria).map(([name, s]) => ({ name, score: s }));
      const evaluation: EvaluationResult = {
        score,
        notes,
        recommendation,
        ...(rated.length ? { criteria: rated } : {}),
        ...(rationale.trim() ? { override_reason: rationale.trim() } : {}),
      };

      if (recommendation === "hire") {
        onHire(evaluation);
        toast.success("Evaluation saved — continuing to offer letter");
      } else if (recommendation === "reject") {
        onReject(evaluation);
        toast.success("Evaluation saved — rejection is being sent");
      } else {
        onConsider(evaluation);
        toast.success("Evaluation saved successfully");
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to submit evaluation",
      );
    } finally {
      // parent handles close after async actions
      setSubmitting(false);
    }
  };

  return {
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
  };
}