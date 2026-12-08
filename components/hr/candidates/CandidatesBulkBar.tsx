"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Loader2, RotateCcw, ThumbsDown, ThumbsUp, X } from "lucide-react";
import type { BulkResult } from "@/hooks/dashboard/hr/useCandidatesData";

type BulkStatus = "review" | "shortlisted" | "rejected";

const ACTIONS: { status: BulkStatus; label: string; Icon: React.ElementType }[] = [
  { status: "review", label: "Move to review", Icon: RotateCcw },
  { status: "shortlisted", label: "Shortlist", Icon: ThumbsUp },
  { status: "rejected", label: "Reject", Icon: ThumbsDown },
];

// Bulk actions for early-stage candidates. Later stages (offer, hired, onboarding) are always one by one.
export function CandidatesBulkBar({
  count,
  onClear,
  onRun,
}: {
  count: number;
  onClear: () => void;
  onRun: (status: BulkStatus) => Promise<BulkResult>;
}) {
  const [confirming, setConfirming] = useState<BulkStatus | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (status: BulkStatus) => {
    setBusy(true);
    try {
      const res = await onRun(status);
      if (res.failed === 0) {
        toast.success(`${res.succeeded} candidate${res.succeeded === 1 ? "" : "s"} updated`);
      } else {
        const why = res.results.find((r) => !r.ok)?.error;
        toast.warning(`${res.succeeded} updated, ${res.failed} skipped`, {
          description: why ? `Example: ${why}` : undefined,
        });
      }
      onClear();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Bulk update failed");
    } finally {
      setBusy(false);
      setConfirming(null);
    }
  };

  return (
    <div
      role="region"
      aria-label="Bulk actions"
      className="sticky bottom-3 z-20 mx-4 sm:mx-6 mb-3 flex flex-wrap items-center gap-2 rounded-[14px] border border-rule bg-canvas px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
      <span className="flex items-center gap-2 text-[12.5px] font-semibold text-ink">
        <CheckCircle2 size={14} className="text-violet" /> {count} selected
      </span>
      <span className="flex-1" />
      {confirming ? (
        <>
          <span className="text-[12px] text-nav">
            {confirming === "rejected"
              ? `Reject ${count}? Candidates get an in-app notification (no email is sent in bulk).`
              : `Apply to ${count} candidates?`}
          </span>
          <button
            type="button"
            disabled={busy}
            onClick={() => run(confirming)}
            className="inline-flex items-center gap-1.5 rounded-full bg-violet px-4 py-1.5 text-[12px] font-semibold text-onpri disabled:opacity-50">
            {busy && <Loader2 size={12} className="animate-spin" />} Confirm
          </button>
          <button type="button" onClick={() => setConfirming(null)} className="px-2 py-1.5 text-[12px] text-nav hover:text-ink">
            Back
          </button>
        </>
      ) : (
        <>
          {ACTIONS.map(({ status, label, Icon }) => (
            <button
              key={status}
              type="button"
              onClick={() => setConfirming(status)}
              className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1.5 text-[12px] font-semibold text-ink hover:border-violet/40 transition-colors">
              <Icon size={12} /> {label}
            </button>
          ))}
          <button type="button" onClick={onClear} aria-label="Clear selection" className="p-1.5 text-nav hover:text-ink">
            <X size={14} />
          </button>
        </>
      )}
    </div>
  );
}
