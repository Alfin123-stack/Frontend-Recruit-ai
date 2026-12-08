// ─────────────────────────────────────────────────────────────────────────────

export type InterviewType = "online" | "onsite";

export type InterviewStatus = "scheduled" | "done" | "cancelled" | "overdue";

export type ViewMode = "month" | "week" | "day";

export type Interview = {
  id: string;
  application_id: string;
  scheduled_at: string;
  type: InterviewType;
  location: string | null;
  notes?: string | null;
  status: InterviewStatus;

  // ===== ADDITIONS =====
  // FIX: previously "pending" — not a valid value for the `status` column in
  // applications (see validStatuses in applicationController.js: applied,
  // review, shortlisted, interview, evaluated, offered, hired, onboard,
  // rejected — there is no "pending", that is the name of the offer_status column in the line
  // below). "applied" and "review" were also previously missing from this
  // union.
  // FIX 2: "interview", "evaluated", and "onboard" added here —
  // this union was not updated when those three statuses were
  // added to ApplicationStatus (types/candidate/dashboard.ts) and to the
  // backend validStatuses, so TypeScript rejected the comparison
  // `interview.application_status === "evaluated"` in InterviewRow.tsx
  // as an impossible comparison (TS2367) — the union and the runtime values
  // were out of sync.
  application_status?:
    | "applied"
    | "review"
    | "shortlisted"
    | "interview"
    | "evaluated"
    | "offered"
    | "hired"
    | "onboard"
    | "rejected"
    | null;
  offer_status?: "pending" | "accepted" | "declined" | null;

  job_title?: string;
  company_name?: string;
  candidate_name?: string;
  candidate_id?: string;

  /**
   * Required for the Evaluation → Offer/Rejection email flow.
   * Backend must join this from `applications` / `users` in the
   * GET /api/interviews response, otherwise sendOfferLetterAction /
   * sendRejectionAction will not be able to send the email.
   */
  candidate_email?: string;

  // — Data interviewer
  interviewer_name?: string;
  interviewer_avatar?: string;

  // — Metadata tambahan
  duration_minutes?: number;
  round?: string;
  recording_duration?: string;
  created_at?: string;
};