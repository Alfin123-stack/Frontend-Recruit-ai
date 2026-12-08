"use client";

export const SCORECARD_CRITERIA = [
  "Technical skills",
  "Problem solving",
  "Communication",
  "Collaboration",
  "Motivation for the role",
] as const;

// Structured scorecard: rating each criterion 1–5 makes evaluations comparable across interviewers and
// gives candidates' decisions a visible basis (all criteria are optional).
export default function EvaluationScorecard({
  value,
  onChange,
}: {
  value: Record<string, number>;
  onChange: (next: Record<string, number>) => void;
}) {
  return (
    <div className="flex flex-col gap-2" role="group" aria-label="Scorecard">
      {SCORECARD_CRITERIA.map((name) => (
        <div key={name} className="flex items-center justify-between gap-3">
          <span className="text-[0.78rem] text-ink">{name}</span>
          <div className="flex gap-1" role="radiogroup" aria-label={name}>
            {[1, 2, 3, 4, 5].map((n) => {
              const active = value[name] === n;
              return (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={`${name}: ${n} of 5`}
                  onClick={() => {
                    const next = { ...value };
                    if (active) delete next[name];
                    else next[name] = n;
                    onChange(next);
                  }}
                  className="h-7 w-7 rounded-[7px] border text-[0.72rem] font-bold transition-colors cursor-pointer"
                  style={{
                    background: active ? "var(--c-pri)" : "transparent",
                    color: active ? "var(--c-onpri)" : "var(--c-muted)",
                    borderColor: active ? "var(--c-pri)" : "color-mix(in srgb, var(--c-ink) 12%, transparent)",
                  }}>
                  {n}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
