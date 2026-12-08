"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Flag, History } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type HistoryRow = {
  id: string;
  from_status: string | null;
  to_status: string;
  reason: string | null;
  created_at: string;
};

const LABEL: Record<string, string> = {
  applied: "Submitted",
  review: "In Review",
  shortlisted: "Shortlisted",
  interview: "Interview",
  evaluated: "Evaluated",
  offered: "Offer sent",
  hired: "Hired",
  onboard: "Onboarding",
  rejected: "Not continued",
};

const REVIEW_PREFIX = "Human review requested";

// Status history for the candidate + the right to ask for a human review of a rejection.
export default function ApplicationStatusTimeline({
  applicationId,
  status,
  token,
}: {
  applicationId: string;
  status: string;
  token: string;
}) {
  const [rows, setRows] = useState<HistoryRow[] | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const load = async () => {
    try {
      const res = await fetch(`${API}/api/applications/${applicationId}/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRows(res.ok ? ((await res.json()) as HistoryRow[]) : []);
    } catch {
      setRows([]);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [applicationId]);

  const reviewRequested = (rows ?? []).some((r) => r.reason?.startsWith(REVIEW_PREFIX));
  const steps = (rows ?? []).filter((r) => !r.reason?.startsWith(REVIEW_PREFIX));

  const requestReview = async () => {
    setSending(true);
    try {
      const res = await fetch(`${API}/api/applications/${applicationId}/request-review`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(message.trim() ? { message: message.trim() } : {}),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error || "Could not send your request.");
      toast.success("Your request was sent. The recruiter will review the decision.");
      setShowForm(false);
      setMessage("");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send your request.");
    } finally {
      setSending(false);
    }
  };

  if (rows === null) return null;
  if (steps.length === 0 && status !== "rejected") return null;

  return (
    <div>
      {steps.length > 0 && (
        <>
          <div className="flex items-center gap-2 mb-3 text-[0.7rem] font-bold uppercase tracking-[0.06em] text-nav">
            <History size={12} /> Status history
          </div>
          <ol className="relative border-l border-rule ml-1.5 pl-4 space-y-3 mb-4">
            {steps.map((r) => (
              <li key={r.id} className="relative">
                <span className="absolute -left-[21px] top-[5px] w-2 h-2 rounded-full bg-violet" />
                <div className="text-[0.8rem] font-semibold text-ink">{LABEL[r.to_status] ?? r.to_status}</div>
                <div className="text-[0.7rem] text-nav">
                  {new Date(r.created_at).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}
                </div>
              </li>
            ))}
          </ol>
        </>
      )}

      {status === "rejected" && (
        <div className="rounded-[10px] border border-rule p-3">
          {reviewRequested ? (
            <p className="text-[0.76rem] text-nav flex items-center gap-2">
              <Flag size={12} className="text-violet" /> You asked for a human review of this decision.
            </p>
          ) : !showForm ? (
            <div className="flex items-center justify-between gap-3">
              <p className="text-[0.76rem] text-nav">Think this decision should be looked at again?</p>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="text-[0.76rem] font-semibold text-violet whitespace-nowrap hover:underline">
                Request human review
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={1000}
                rows={3}
                placeholder="Optional: tell the recruiter what you would like them to reconsider"
                aria-label="Message for the recruiter"
                className="w-full rounded-[9px] bg-soft border border-rule px-3 py-2 text-[0.8rem] outline-none resize-none"
              />
              <div className="flex gap-2 justify-end">
                <button type="button" onClick={() => setShowForm(false)} className="text-[0.76rem] text-nav hover:text-ink px-3 py-1.5">
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={requestReview}
                  disabled={sending}
                  className="text-[0.76rem] font-semibold bg-violet text-onpri rounded-full px-4 py-1.5 disabled:opacity-50">
                  {sending ? "Sending…" : "Send request"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
