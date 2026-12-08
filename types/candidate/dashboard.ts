// types/candidate-dashboard.ts
// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for candidate types.
//
// Menggabungkan:
//   - types/candidate-dashboard.ts
//   - shared/types/candidate.ts :: CandidateUser      → alias UserProfile
//   - shared/types/candidate.ts :: CandidateApplication → alias Application
//   - shared/types/recruiter.ts :: Application
//   - types/candidate/matches.ts :: Application (job_id only) → merged here
// ─────────────────────────────────────────────────────────────────────────────

export type { Job, JobWithMatch } from "../jobs";
export type { Interview, InterviewType, InterviewStatus } from "../calendar";

// ── Application Status ────────────────────────────────────────────────────────
// FIX: added "offered" — deriveDisplayStatus (useCandidatesData.ts &
// dashboard fetcher) can return a.status as-is when HR has just
// manually moved a candidate to "offered" but there is no offer_status yet
// (offer link not sent). Without "offered" here, `as CandidateStatus`
// in deriveDisplayStatus is silently type-unsafe.
// ADDITION: "interview" & "evaluated" — same as "offered" above,
// these are raw `status` column values set directly via PUT
// /api/applications/:id/status (see useInterviewSchedule.ts &
// useEvaluationFlow.ts), not derived from offer_status. "onboard"
// is added here for the same reason (set via
// updateStatus in useCandidatesData.ts once the onboarding email is
// sent successfully). "declined"/"expired" are still NOT included here because
// both are purely derived from offer_status in deriveDisplayStatus(),
// and never become a value of the `status` column itself.
export type ApplicationStatus =
  | "applied"
  | "review"
  | "shortlisted"
  | "interview"
  | "evaluated"
  | "offered"
  | "hired"
  | "onboard"
  | "rejected";

// ── Offer Status ───────────────────────────────────────────────────────────────
// Single source of truth for offer_status, used in Application,
// RawApplication, and CandidateUI (hr/dashboard.ts) — previously
// CandidateUI defined this union separately/inline, which was prone to
// drifting out of sync whenever one of them changed.
export type OfferStatus = "pending" | "accepted" | "declined" | null;

export type Application = {
  id: string;
  job_id?: string;
  job_title: string;
  company_name?: string;
  candidate_name?: string;
  status: ApplicationStatus;
  matching_score?: number;
  resume_score?: number;
  cv_url?: string | null;
  extracted_skills?: Array<{ name: string; level?: number }>;
  candidate_email?: string;
  candidate_phone?: string;
  location?: string;
  tags?: string[];
  created_at: string;
  // FIX: these 3 fields were previously missing from the type entirely, even though
  // deriveDisplayStatus() in useCandidatesData.ts already accessed them
  // (a.offer_status, a.offer_expires_at) and the candidates.ts mapping
  // accessed a.onboarding_sent. Without them, TS should already have errored in
  // useCandidatesData.ts — if the build passed, strict mode probably
  // isn't fully enabled there. Please re-check after adding these, in case
  // there are other type errors that have been hidden all along.
  offer_status?: OfferStatus;
  offer_expires_at?: string | null;
  onboarding_sent?: boolean;
};

/** @deprecated Use `Application` */
export type CandidateApplication = Application;

// ── Raw Application from the API──────────────────────────────────────────────────
export type RawApplication = {
  id: string;
  candidate_name?: string | null;
  job_title?: string | null;
  job_id?: string | null;
  resume_score?: number | null;
  matching_score?: number | null;
  extracted_skills?: Array<string | { name: string }>;
  status: ApplicationStatus; // FIX: previously a free-form `string`
  created_at?: string;
  cv_url?: string | null;
  candidate_email?: string;
  candidate_phone?: string;
  location?: string;
  // FIX: same as Application above — used directly in
  // fetchDashboardData (server-side fetcher): a.offer_status,
  // a.offer_expires_at, a.onboarding_sent.
  offer_status?: OfferStatus;
  offer_expires_at?: string | null;
  onboarding_sent?: boolean;
};

// ── CV Analysis ───────────────────────────────────────────────────────────────
export type CvAnalysis = {
  id?: string;
  resume_score: number;
  ats_score: number;
  overall_score: number;
  extracted_skills: { name: string; level: number }[];
  categories?: { label: string; score: number }[];
  strengths?: string[];
  improvements?: string[];
  file_name?: string;
  created_at: string;
};

// ── User Profile ──────────────────────────────────────────────────────────────
// Identical to CandidateUser in shared/types/candidate.ts
export type UserProfile = {
  id: string;
  full_name: string;
  email: string;
  role: string;
};

/** @deprecated Use `UserProfile` */
export type CandidateUser = UserProfile;

// ── Insight ───────────────────────────────────────────────────────────────────
export type InsightType = "tip" | "warning" | "success";

export type Insight = {
  type: InsightType;
  text: string;
};