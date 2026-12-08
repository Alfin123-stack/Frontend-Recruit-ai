export type SortKey = "score" | "match" | "name" | "date" | "applied_role";
export type SortDir = "asc" | "desc";

// FIX: "accepted" removed from this union. deriveDisplayStatus()
// (useCandidatesData.ts) never returns this value — once
// offer_status becomes "accepted", the backend (updateOfferStatus) sets
// `status` to "hired" in the same row, so there's no time window in
// which a candidate is "accepted but not yet hired" to be read from the data.
// Keeping it here would only add condition branches with no benefit.
// (Note: OfferStatus in candidate/dashboard.ts STILL has "accepted"
// — that's the raw `offer_status` column value from the backend, a different
// concept from CandidateStatus, which is derived/displayed.)
// ADDED: "interview", "evaluated", "onboard" — 3 new automatic statuses,
// never chosen manually from the dropdown/modal:
//   - "interview"  is set as soon as HR submits the "Create Interview" form
//     (InterviewScheduleModal → useInterviewSchedule).
//   - "evaluated"   is set as soon as HR submits EvaluationModal with the
//     "Hire" recommendation (useEvaluationFlow.handleHire), BEFORE the offer
//     letter is actually sent — so if HR cancels midway through
//     filling in OfferLetterModal, the candidate's status doesn't get stuck as
//     "offered" when no offer has been sent.
//   - "onboard"     is set as soon as HR successfully sends the onboarding email
//     (OnboardingModal → CandidatesTable.onSent), a follow-on status of
//     "hired".
export type CandidateStatus =
  | "applied"
  | "review"
  | "shortlisted"
  | "interview"
  | "evaluated"
  | "rejected"
  | "hired"
  | "onboard"
  | "offered"
  | "declined"
  | "expired";

// FIX: derived from CandidateStatus + "all", not redefined
// manually. Previously StatusFilter and CandidateStatus risked getting out
// of sync if a status was added to one of them later.
export type StatusFilter = CandidateStatus | "all";

export type Candidate = {
  id: string;
  name: string;
  avatar: string;
  job: string;
  jobId: string;
  resumeScore: number;
  matchScore: number;
  skills: string[];
  status: CandidateStatus;
  appliedDate: string;
  color: string;
  cv_url: string | null;
  tags?: string[];
  // Needed by the onboarding email feature (CandidatesActionDropdown &
  // CandidatesModal) — true if the onboarding detail email has already been sent to
  // this candidate, so the button changes to "Onboarding Sent" and
  // can't be sent twice.
  onboarding_sent?: boolean;
};

export type DateFilter =
  | "Last 7 days"
  | "Last 30 days"
  | "Last 90 days"
  | "All time";

export interface JobMeta {
  key: string;
  label: string;
  color: string;
  count: number;
  todayCount: number;
}

export interface CandidateRaw extends Candidate {
  created_at: string;
  email: string;
  phone: string;
  location: string;
}