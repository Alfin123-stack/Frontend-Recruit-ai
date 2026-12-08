import { getDayLabel } from "@/lib/utils";
import { Application, Insight, Interview } from "@/types/candidate/dashboard";

export {
  isToday,
  isTomorrow,
  formatTime,
  formatDateLong,
  getDayLabel,
  getCardColor,
} from "@/lib/utils";

export const groupSortKey = (label: string, dateStr: string): string => {
  if (label === "Today") return "0";
  if (label === "Tomorrow") return "1";
  return `2_${new Date(dateStr).getTime()}`;
};

export const getCountdown = (targetDate: string): string => {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return "Already started";
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  if (h >= 24) return `${Math.floor(h / 24)} days left`;
  if (h > 0) return `${h} jam ${m} min left`;
  return `${m} min left`;
};

// ── AI Insights ───────────────────────────────────────────────────────────────

export const getAIInsights = (
  app: Application,
  interviews: Interview[],
): Insight[] => {
  const insights: Insight[] = [];
  const hasInterview = interviews.some(
    (iv) => iv.application_id === app.id && iv.status === "scheduled",
  );

  const matchingScore = app.matching_score ?? 0;
  const resumeScore = app.resume_score ?? 0;

  if (matchingScore >= 80) {
    insights.push({
      type: "success",
      text: "Your profile is a strong match for this position. Boost your chances with a follow-up!",
    });
  } else if (matchingScore >= 60) {
    insights.push({
      type: "tip",
      text: "There are a few skill gaps. Highlight relevant experience in your portfolio.",
    });
  } else if (matchingScore > 0 && matchingScore < 60) {
    insights.push({
      type: "warning",
      text: "Low match score. Consider updating your CV with relevant keywords.",
    });
  }

  if (resumeScore >= 85) {
    insights.push({
      type: "success",
      text: "Your CV is detected as strong by this company’s ATS.",
    });
  }

  if (hasInterview) {
    insights.push({
      type: "tip",
      text: "Research the interviewer on LinkedIn before the session starts.",
    });
  }

  if (app.status === "review") {
    insights.push({
      type: "tip",
      text: "Your application is being reviewed. HR typically takes 3–5 business days.",
    });
  }

  return insights.slice(0, 2);
};

// ── Stats Helpers ─────────────────────────────────────────────────────────────

export const computeStats = (
  applications: Application[],
  interviews: Interview[],
) => {
  const total = applications.length;
  const inProgress = applications.filter((a) =>
    ["review", "shortlisted"].includes(a.status),
  ).length;
  const responseRate =
    total > 0
      ? Math.round(
          ((total - applications.filter((a) => a.status === "applied").length) /
            total) *
            100,
        )
      : 0;
  const upcomingIv = interviews.filter(
    (iv) => iv.status === "scheduled" && new Date(iv.scheduled_at) > new Date(),
  ).length;

  return { total, inProgress, responseRate, upcomingIv };
};

// ── Platform Detection ────────────────────────────────────────────────────────

export const getPlatformInfo = (url: string | null) => {
  if (!url) return null;
  if (url.includes("zoom.us")) return { name: "Zoom", color: "#2D8CFF" };
  if (url.includes("meet.google.com"))
    return { name: "Google Meet", color: "#34A853" };
  if (url.includes("teams.microsoft.com"))
    return { name: "MS Teams", color: "#6264A7" };
  return { name: "Meeting Link", color: "#0073ea" };
};

// ── Group Interviews by Date ──────────────────────────────────────────────────

export const groupInterviewsByDate = (interviews: Interview[]) => {
  const sorted = [...interviews].sort(
    (a, b) =>
      new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime(),
  );

  const grouped = sorted.reduce<Record<string, Interview[]>>((acc, iv) => {
    const label = getDayLabel(iv.scheduled_at);
    if (!acc[label]) acc[label] = [];
    acc[label].push(iv);
    return acc;
  }, {});

  const sortedKeys = Object.keys(grouped).sort((a, b) => {
    const refA = grouped[a][0].scheduled_at;
    const refB = grouped[b][0].scheduled_at;
    return groupSortKey(a, refA).localeCompare(groupSortKey(b, refB));
  });

  return { grouped, sortedKeys };
};
