// ─────────────────────────────────────────────────────────────────────────────
// HELPERS — HR Dashboard
// ─────────────────────────────────────────────────────────────────────────────

import { CandidateInsight, CandidateUI } from "@/types/hr/dashboard";
import { isToday, isTomorrow } from "@/lib/utils";

export {
  getInitials,
  isToday,
  isTomorrow,
  getScoreColor,
  getScoreGradient,
  getColor,
  PALETTE as JOB_COLORS,
} from "@/lib/utils";

export { getRec } from "@/lib/helpers/candidate/dashboard";

/**
  * roundConfig — alias of INTERVIEW_ROUND_CONFIG (canonical in constants/hr/Interviews.ts).
  * Previously redefined here with fewer fields (without `border`).
 */
export { INTERVIEW_ROUND_CONFIG as roundConfig } from "@/constants/hr/Interviews";

// FIX: statusMap previously had no entry for "offered", "declined",
// "expired" — once fetchDashboardData.ts started deriving these
// statuses (see deriveDisplayStatus), the badge in DashboardCandidateRanking.tsx
// would fall back to `{ label: c.status, color: "#5C6B67" }` (the raw
// status name with no proper label/color). Colors match
// STATUS_CONFIG in constants/candidates.ts to stay consistent with the
// /candidates page.
export const statusMap: Record<string, { label: string; color: string }> = {
  applied: { label: "Applied", color: "#0073ea" },
  review: { label: "In Review", color: "#b86e00" },
  shortlisted: { label: "Shortlisted", color: "#0E5C52" },
  offered: { label: "Offer Sent", color: "#b86e00" },
  declined: { label: "Offer Declined", color: "#5C6B67" },
  expired: { label: "Offer Expired", color: "#5C6B67" },
  rejected: { label: "Rejected", color: "#df2f4a" },
  hired: { label: "Hired", color: "#F2A33A" },
};

export function computeInsight(c: CandidateUI): CandidateInsight {
  const strengths: string[] = [];
  if (c.resumeScore >= 80) strengths.push("Resume kuat & terstruktur");
  if (c.matchScore >= 80)
    strengths.push("High match with the position requirements");
  if (c.skills.length >= 4)
    strengths.push(`${c.skills.length} skill relevan terdeteksi`);
  if (c.resumeScore >= 70 && c.matchScore >= 70)
    strengths.push("Consistent AI & match scores");
  if (strengths.length === 0)
    strengths.push("Has experience in a related field");

  const weaknesses: string[] = [];
  if (c.matchScore < 50) weaknesses.push("Low match score against the JD");
  if (c.resumeScore < 60) weaknesses.push("Resume needs strengthening");
  if (c.skills.length < 2) weaknesses.push("Few skills detected");
  if (Math.abs(c.resumeScore - c.matchScore) > 30)
    weaknesses.push("Mismatch between AI score and match score");
  if (weaknesses.length === 0)
    weaknesses.push("No significant weaknesses yet");

  return { strengths, weaknesses };
}

export function getMatchColor(score: number) {
  if (score >= 80) return "#0E5C52";
  if (score >= 65) return "#0073ea";
  if (score >= 50) return "#ffb900";
  return "#df2f4a";
}

export function generateInsights(candidates: CandidateUI[]) {
  if (candidates.length === 0) return [];
  const ins = [];

  const topReady = candidates.filter(
    (c) =>
      c.resumeScore >= 80 && c.matchScore >= 75 && c.status !== "shortlisted",
  );
  if (topReady.length > 0)
    ins.push({
      iconName: "Target" as const,
      color: "#0E5C52",
      bg: "rgba(14,92,82,0.08)",
      border: "rgba(14,92,82,0.2)",
      text: `${topReady.length} high-scoring candidates (AI ≥80, Match ≥75) not yet shortlisted — review soon.`,
    });

  const pending = candidates.filter((c) => c.status === "applied");
  if (pending.length > 0) {
    const avg = Math.round(
      pending.reduce((a, c) => a + c.resumeScore, 0) / pending.length,
    );
    ins.push({
      iconName: "Clock" as const,
      color: "#b86e00",
      bg: "rgba(245,158,11,0.08)",
      border: "rgba(245,158,11,0.2)",
      text: `${pending.length} applications are still Applied — avg score ${avg}. Process faster.`,
    });
  }

  const highMatch = candidates.filter((c) => c.matchScore >= 85);
  if (highMatch.length > 0)
    ins.push({
      iconName: "Star" as const,
      color: "#F2A33A",
      bg: "rgba(242,163,58,0.08)",
      border: "rgba(242,163,58,0.2)",
      text: `${highMatch.length} candidates with match ≥85% — recommended for an interview soon.`,
    });

  return ins.slice(0, 3);
}

export const formatInterviewTime = (d: string, dm = 60) => {
  const s = new Date(d);
  const e = new Date(s.getTime() + dm * 60000);
  const f = (dt: Date) =>
    dt.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  return `${f(s)} – ${f(e)}`;
};

export const formatInterviewDate = (d: string): string => {
  if (isToday(d)) return "Today";
  if (isTomorrow(d)) return "Tomorrow";
  return new Date(d).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
  });
};