// types/candidate/matches.ts
// ─────────────────────────────────────────────────────────────────────────────
// Job, JobWithMatch & CvAnalysis → canonical in jobs.ts & candidate-dashboard.ts
// Application (job_id only) → merged into candidate-dashboard.ts::Application
// ─────────────────────────────────────────────────────────────────────────────

export type { Job, JobWithMatch } from "@/types/jobs";
export type { CvAnalysis, Application } from "@/types/candidate/dashboard";
