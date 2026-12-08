import { ThumbsUp, AlertTriangle, XCircle } from "lucide-react";
export { getScoreColor, getScoreGradient, isToday } from "@/lib/utils";

export function getRec(score: number, match: number) {
  const avg = (score + match) / 2;
  if (avg >= 80)
    return {
      label: "Recommended",
      short: "Rec.",
      color: "#0E5C52",
      bg: "rgba(14,92,82,0.08)",
      border: "rgba(14,92,82,0.2)",
      icon: ThumbsUp,
      iconName: "CheckCircle2" as const,
    };
  if (avg >= 60)
    return {
      label: "Needs Further Review",
      short: "Review",
      color: "#b86e00",
      bg: "rgba(245,158,11,0.08)",
      border: "rgba(245,158,11,0.2)",
      icon: AlertTriangle,
      iconName: "AlertCircle" as const,
    };
  return {
    label: "Weak Match",
    short: "Not a Match",
    color: "#df2f4a",
    bg: "rgba(244,63,94,0.08)",
    border: "rgba(244,63,94,0.2)",
    icon: XCircle,
    iconName: "XCircle" as const,
  };
}
