"use client";

import { Insight } from "@/types/candidate/dashboard";

import { AlertCircle, Brain, Sparkles } from "lucide-react";

export default function ApplicationsAIInsightBadge({
  insight,
}: {
  insight: Insight;
}) {
  const cfg = {
    tip: {
      color: "text-violet",
      bg: "bg-quote-pink/[0.06]",
      border: "border-quote-pink/15",
      Icon: Brain,
    },
    warning: {
      color: "text-[var(--c-amber)]",
      bg: "bg-[#ffb900]/[0.06]",
      border: "border-[#ffb900]/15",
      Icon: AlertCircle,
    },
    success: {
      color: "text-violet",
      bg: "bg-violet/[0.06]",
      border: "border-rule",
      Icon: Sparkles,
    },
  }[insight.type];

  return (
    <div
      className={`flex items-start gap-2 rounded-[9px] px-3 py-[9px] border ${cfg.bg} ${cfg.border}`}>
      <cfg.Icon size={11} className={`${cfg.color} mt-[1px] flex-shrink-0`} />
      <span className={`text-[0.71rem] leading-relaxed ${cfg.color}`}>
        {insight.text}
      </span>
    </div>
  );
}
