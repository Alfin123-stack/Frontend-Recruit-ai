# Landing page claims → evidence

| Claim on the landing page | Evidence in the code |
|---|---|
| CV analysis with a free account | `/analyze` is gated by `proxy.ts` (redirects to `/login`), `hooks/main/useAnalyzeFile.ts` sends the access token, and the backend (`POST /api/ai/analyze`) requires login + a verified email |
| 8 ATS checks | `constants/main/analyze.ts` (ATS Check card, "8 compatibility checkpoints") |
| Score + line-by-line comments | `components/analyze/AnalyzeFeedbackTab.tsx` |
| Skills matched to the job | `hooks/main/useJobApply.ts` (`calcMatchScore`) |
| HR can sort by AI score | `components/hr/candidates/*` ("Sort by AI Score") |
| 8 stages | `constants/shared.ts` status map, `lib/helpers/hr/dashboardStatus.ts` |
| HR chooses Shortlist / Reject; shortlist locks the status | `components/hr/candidates/CandidatesStatusConfirmModal.tsx` |
| HR schedules interviews manually | `components/hr/interviews/InterviewsToolbar.tsx` ("Create Interview") |
| Evaluation: Hire / Consider / Reject (Consider sends no email; Reject sends a rejection email; Hire opens the offer step) | `components/hr/interviews/EvaluationModal.tsx` and its parent |
| Offer letter PDF with signed accept/decline link | `actions/offerActions.ts`, `actions/offerResponseActions.ts` |
| Accepted offer → Hired; Declined; Expired | `lib/helpers/hr/dashboardStatus.ts` (`deriveDisplayStatus`) |
| Onboarding package (email + PDF) | `actions/onboardingActions.ts` |
| Role-based dashboards | `proxy.ts` |
| CV text extracted in the browser | `hooks/main/useAnalyzeFile.ts` / `lib/api/analysis.ts` (pdfjs) |
| CV file stored when applying | `hooks/main/useJobApply.ts` (bucket `cv_candidate`) |

NOT claimed on purpose: HR-side status timeline UI (candidates have one; HR sees the audit trail only through the API), pricing for HR (not defined), real customer reviews (sample data only; the section is hidden in production unless `NEXT_PUBLIC_SHOW_SAMPLE_REVIEWS="true"`).
