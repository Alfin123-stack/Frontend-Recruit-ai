// ─────────────────────────────────────────────────────────────────────────────
// HR Dashboard — Server-side Data Fetcher
// ─────────────────────────────────────────────────────────────────────────────

import { getColor, getInitials } from "@/lib/helpers/hr/dashboard";
import type { CandidateUI, RawApplication } from "@/types/hr/dashboard";
import type { Interview, CompanyInfo } from "@/types/hr/dashboard";
import type { CandidateStatus } from "@/types/candidates";
import { API, API_BASE_URL } from "@/lib/api";
import { MAX_SKILLS_DISPLAYED } from "@/constants/hr/dashboard";

interface FetchDashboardDataResult {
  candidates: CandidateUI[];
  interviews: Interview[];
  company: CompanyInfo | null;
}

// ── Derive the display status from `status` + `offer_status` +
// `offer_expires_at`, same as deriveDisplayStatus in
// hooks/dashboard/hr/useCandidatesData.ts (/candidates page). ──────────
//
// "accepted" is still never returned here — once an offer is
// accepted, the backend (updateOfferStatus) already sets `status` to "hired"
// in the same row, so there's no "accepted but not yet hired" state
// that needs to be shown separately.
//
// FIX: the return type used to be `string` — too loose, and no longer in sync
// with CandidateUI.status, which is now typed CandidateStatus (see
// types/hr/dashboard.ts). That caused the error "Type 'string' is
// not assignable to type 'CandidateStatus'" at the call
// `status: deriveDisplayStatus(a)` below. Tightened to
// CandidateStatus — no cast needed since all values
// returned here ("declined", "expired", "offered", or a.status)
// memang anggota CandidateStatus.
function deriveDisplayStatus(a: RawApplication): CandidateStatus {
  if (a.status === "hired" || a.status === "rejected") {
    return a.status;
  }

  if (a.offer_status === "declined") return "declined";

  if (a.offer_status === "pending") {
    const isExpired =
      !!a.offer_expires_at && new Date(a.offer_expires_at) < new Date();
    return isExpired ? "expired" : "offered";
  }

  return a.status;
}

export async function fetchDashboardData(
  token: string,
): Promise<FetchDashboardDataResult> {
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const [appsRes, ivsRes, companyRes] = await Promise.allSettled([
    fetch(`${API_BASE_URL}/api/applications/hr?limit=1000`, {
      headers,
      cache: "no-store",
    }),
    fetch(`${API_BASE_URL}/api/interviews`, {
      headers,
      cache: "no-store",
    }),
    fetch(`${API_BASE_URL}/api/companies/me`, {
      headers,
      next: { revalidate: 60 }, // company profile jarang berubah, ISR aman di sini
    }),
  ]);

  // ── Applications → CandidateUI[] ─────────────────────────────────────────
  let candidates: CandidateUI[] = [];
  if (appsRes.status === "fulfilled" && appsRes.value.ok) {
    const raw: RawApplication[] = await appsRes.value.json();
    candidates = (Array.isArray(raw) ? raw : []).map(
      (a: RawApplication, i: number): CandidateUI => ({
        id: a.id,
        name: a.candidate_name || "Candidates",
        avatar: getInitials(a.candidate_name || "KD"),
        job: a.job_title || "-",
        jobId: a.job_id ?? "",
        resumeScore: a.resume_score ?? 0,
        matchScore: a.matching_score ?? 0,
        skills: (a.extracted_skills || [])
          .slice(0, MAX_SKILLS_DISPLAYED)
          .map((s) => (typeof s === "string" ? s : s?.name || "")),
        status: deriveDisplayStatus(a),
        appliedDate: a.created_at
          ? new Date(a.created_at).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
            })
          : "-",
        createdAt: a.created_at ?? "",
        color: getColor(i),
        cv_url: a.cv_url || null,
        // FIX: these 3 fields were never mapped at all,
        // even though the backend (getHRApplications) already returns them:
        // - email empty → OnboardingModal sends to an empty address.
        // - onboarding_sent always undefined → the "Send Onboarding
        //   Email" button always looked unsent after every refresh.
        // - offer_status always undefined → canSendOnboarding in
        //   DashboardCandidateRanking.tsx only worked from the fallback
        //   status === "hired".
        email: a.candidate_email || "",
        offer_status: a.offer_status ?? null,
        onboarding_sent: a.onboarding_sent ?? false,
      }),
    );
  }

  // ── Interviews ────────────────────────────────────────────────────────────
  let interviews: Interview[] = [];
  if (ivsRes.status === "fulfilled" && ivsRes.value.ok) {
    const raw = await ivsRes.value.json();
    interviews = Array.isArray(raw) ? raw : [];
  }

  // ── Company ───────────────────────────────────────────────────────────────
  let company: CompanyInfo | null = null;
  if (companyRes.status === "fulfilled" && companyRes.value.ok) {
    company = await companyRes.value.json();
  }

  return { candidates, interviews, company };
}

// fetchWithToken: generic fetcher used for mutable per-user data
// (interviews, shortlisted candidates, etc). Defaults to no-store — data
// resulting from user actions (schedule/reschedule/confirm) must always be fresh on
// reload, and must not hit the Next.js Data Cache like the notifications case.
export async function fetchWithToken<T>(
  path: string,
  token: string,
): Promise<T | null> {
  if (!token) return null;
  try {
    const res = await fetch(`${API}${path}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json() as Promise<T>;
  } catch {
    return null;
  }
}