import { Insight, SavedJob } from "@/types/candidate/saved";
export { timeAgo, getColor } from "@/lib/utils";

export const daysUntilDeadline = (deadline: string | null): number | null => {
  if (!deadline) return null;
  return Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000);
};

export const isDeadlineSoon = (deadline: string | null): boolean => {
  const d = daysUntilDeadline(deadline);
  return d !== null && d >= 0 && d <= 7;
};

export const isExpired = (deadline: string | null): boolean => {
  if (!deadline) return false;
  return new Date(deadline).getTime() < Date.now();
};

export const getJobInsights = (job: SavedJob): Insight[] => {
  const insights: Insight[] = [];
  const days = daysUntilDeadline(job.deadline);

  if (days !== null && days >= 0 && days <= 3) {
    insights.push({
      type: "warning",
      text: `Deadline ${days === 0 ? "today" : `in ${days} days`}! Apply soon before it’s too late.`,
    });
  }
  if ((job.matching_score ?? 0) >= 80) {
    insights.push({
      type: "success",
      text: "Your profile is a strong match for this position. Higher chance of passing!",
    });
  } else if ((job.matching_score ?? 0) >= 60) {
    insights.push({
      type: "tip",
      text: "Fairly good match. Highlight relevant experience in your cover letter.",
    });
  }
  if ((job.resume_score ?? 0) >= 85) {
    insights.push({
      type: "success",
      text: "Your CV is already strong for this position based on ATS analysis.",
    });
  }
  if (!job.salary) {
    insights.push({
      type: "tip",
      text: "Research the salary range for this position on Glassdoor/LinkedIn before negotiating.",
    });
  }

  return insights.slice(0, 2);
};
