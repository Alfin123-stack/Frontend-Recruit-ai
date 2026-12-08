"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, Clock, Star, Sparkles } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface EvaluationRecord {
  id: string;
  score: number;
  recommendation: "hire" | "reject" | "consider";
  notes: string | null;
  created_at: string;
}

interface ApplicationsEvaluationSectionProps {
  applicationId: string;
  token: string;
}

const RECOMMENDATION_META: Record<
  EvaluationRecord["recommendation"],
  {
    label: string;
    icon: typeof CheckCircle2;
    color: string;
    bg: string;
    border: string;
    // Short fallback if HR didn't write notes (notes null/empty)
    fallbackDesc: string;
  }
> = {
  hire: {
    label: "Recommended",
    icon: CheckCircle2,
    color: "var(--c-pri)",
    bg: "color-mix(in srgb, var(--c-pri) 8%, transparent)",
    border: "color-mix(in srgb, var(--c-pri) 20%, transparent)",
    fallbackDesc: "HR recommends moving you forward to the next stage.",
  },
  consider: {
    label: "Under Consideration",
    icon: Clock,
    color: "var(--c-amber)",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
    fallbackDesc: "Your evaluation is still being considered by the HR team.",
  },
  reject: {
    label: "Not a Match Yet",
    icon: XCircle,
    color: "var(--c-bad)",
    bg: "rgba(239,68,68,0.06)",
    border: "rgba(239,68,68,0.18)",
    fallbackDesc:
      "Your qualifications don’t currently match the requirements for this position.",
  },
};

export default function ApplicationsEvaluationSection({
  applicationId,
  token,
}: ApplicationsEvaluationSectionProps) {
  const [evaluations, setEvaluations] = useState<EvaluationRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    apiFetch(`/api/evaluations/application/${applicationId}`, token)
      .then((data) => {
        if (!cancelled) setEvaluations(data ?? []);
      })
      .catch(() => {
        if (!cancelled) setEvaluations([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [applicationId, token]);

  // Only disappears completely once the fetch is done AND there is really no data.
  // While still loading, keep rendering (so the skeleton is visible).
  if (!loading && evaluations.length === 0) return null;

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Sparkles size={12} className="text-violet" />
        <span className="text-[0.73rem] font-bold text-nav uppercase tracking-[0.06em]">
          Hasil Evaluasi
        </span>
      </div>

      {loading ? (
        <div
          className="flex items-center gap-2 rounded-[12px] p-4"
          style={{
            background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <svg
            className="animate-spin"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="var(--c-pri)"
              strokeWidth="4"
            />
            <path
              className="opacity-90"
              fill="var(--c-pri)"
              d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4z"
            />
          </svg>
          <span className="text-[0.72rem] text-nav">
            Loading evaluation results...
          </span>
        </div>
      ) : (
        <div className="space-y-2">
          {evaluations.map((evaluation) => {
            const meta = RECOMMENDATION_META[evaluation.recommendation];
            const Icon = meta.icon;
            const hasNotes = Boolean(evaluation.notes?.trim());

            return (
              <div
                key={evaluation.id}
                className="rounded-[12px] p-4"
                style={{ background: meta.bg, border: `1px solid ${meta.border}` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="inline-flex items-center gap-1.5 text-[0.78rem] font-bold"
                    style={{ color: meta.color }}
                  >
                    <Icon size={13} />
                    {meta.label}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star size={11} fill={meta.color} color={meta.color} />
                    <span className="text-[0.8rem] font-black" style={{ color: meta.color }}>
                      {evaluation.score}
                    </span>
                    <span className="text-[0.62rem] text-reassure">/10</span>
                  </div>
                </div>

                {/* Feedback from HR — use the real notes if present, fall back to
                    a generic description if HR wrote nothing */}
                <p className="text-[0.72rem] text-nav leading-relaxed whitespace-pre-wrap">
                  {hasNotes ? evaluation.notes : meta.fallbackDesc}
                </p>

                <div className="text-[0.63rem] text-reassure mt-2">
                  {new Date(evaluation.created_at).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}