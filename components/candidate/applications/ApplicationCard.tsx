"use client";

// ApplicationCard.tsx — Client Component
// CSR: butuh interaktivitas (toggle AI insight, open detail modal)

import { openCv } from "@/lib/cvUrl";
import { withAlpha } from "@/lib/colorAlpha";
import { useState } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Building2,
  Calendar,
  ChevronDown,
  FileText,
  Search,
  Sparkles,
  Target,
  Video,
} from "lucide-react";

import AIInsightBadge from "./ApplicationsAIInsightBadge";
import LiveCountdown from "./ApplicationsLiveCountdown";
import { STATUS_MAP } from "@/constants/shared";
import { formatTime, getCardColor, getDayLabel } from "@/lib/utils";
import { getAIInsights } from "@/lib/helpers/candidate/applications";
import { Application, Interview } from "@/types/candidate/dashboard";

interface ApplicationCardProps {
  app: Application;
  index: number;
  interviews: Interview[];
  onOpenDetail: (app: Application) => void;
}

export default function ApplicationCard({
  app,
  index,
  interviews,
  onOpenDetail,
}: ApplicationCardProps) {
  const [showInsights, setShowInsights] = useState(false);

  const st = STATUS_MAP[app.status] ?? { label: app.status, color: "var(--c-muted)" };
  const color = getCardColor(index);
  const appInterview = interviews.find(
    (iv) => iv.application_id === app.id && iv.status === "scheduled",
  );
  const insights = getAIInsights(app, interviews);

  const resumeScore = app.resume_score ?? 0;
  const matchingScore = app.matching_score ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
      className="bg-canvas border border-rule rounded-[24px] overflow-hidden hover:border-violet/25 transition-all hover:-translate-y-[1px] hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)] group">
      <div className="flex">
        {/* Color accent bar */}
        <div
          className="w-[3px] flex-shrink-0 rounded-l-[18px]"
          style={{
            background: `linear-gradient(180deg, ${withAlpha(color,"60")}, ${withAlpha(color,"10")})`,
          }}
        />
        <div className="flex-1 p-5">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div
              className="w-11 h-11 rounded-[10px] flex items-center justify-center flex-shrink-0 border border-ink/[0.06]"
              style={{ background: `${withAlpha(color,"14")}`, color }}>
              <Building2 size={18} />
            </div>

            <div className="flex-1 min-w-0">
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <div className="font-bold text-[0.93rem]">
                    {app.job_title}
                  </div>
                  <div className="text-[0.76rem] text-nav">
                    {app.company_name}
                  </div>
                </div>
                <span
                  className="px-[10px] py-[4px] rounded-full text-[0.65rem] font-bold flex-shrink-0"
                  style={{
                    background: `${withAlpha(st.color,"12")}`,
                    color: st.color,
                    border: `1px solid ${withAlpha(st.color,"28")}`,
                  }}>
                  {st.label}
                </span>
              </div>

              {/* Score bars */}
              {(resumeScore > 0 || matchingScore > 0) && (
                <div className="flex gap-5 mb-3 flex-wrap">
                  {resumeScore > 0 && (
                    <div className="flex items-center gap-2">
                      <Award size={10} className="text-violet shrink-0" />
                      <div className="w-[64px] h-[4px] rounded-full bg-ink/[0.05] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${resumeScore}%`,
                            background:
                              "linear-gradient(90deg,#0E5C52,#0073ea)",
                          }}
                        />
                      </div>
                      <span className="text-[0.71rem] font-bold text-violet">
                        {resumeScore}{" "}
                        <span className="text-nav font-normal">CV</span>
                      </span>
                    </div>
                  )}
                  {matchingScore > 0 && (
                    <div className="flex items-center gap-2">
                      <Target size={10} className="text-violet shrink-0" />
                      <div className="w-[64px] h-[4px] rounded-full bg-ink/[0.05] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${matchingScore}%`,
                            background:
                              "linear-gradient(90deg,#F2A33A,#0073ea)",
                          }}
                        />
                      </div>
                      <span className="text-[0.71rem] font-bold text-violet">
                        {matchingScore}%{" "}
                        <span className="text-nav font-normal">
                          Match
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Interview badge */}
              {appInterview && (
                <div className="flex items-center justify-between bg-[#0073ea]/[0.05] border border-[#0073ea]/18 rounded-[9px] px-3 py-[7px] mb-3">
                  <div className="flex items-center gap-2 text-[0.75rem]">
                    <Calendar size={11} className="text-[var(--c-info)]" />
                    <span className="text-[var(--c-info)] font-semibold">
                      Interview:
                    </span>
                    <span className="text-nav">
                      {getDayLabel(appInterview.scheduled_at)},{" "}
                      {formatTime(appInterview.scheduled_at)} WIB
                    </span>
                    {appInterview.type === "online" && (
                      <Video size={10} className="text-[var(--c-info)]" />
                    )}
                  </div>
                  <LiveCountdown scheduledAt={appInterview.scheduled_at} />
                </div>
              )}

              {/* AI Insight (collapsible) */}
              {insights.length > 0 && (
                <div className="mb-3">
                  <button
                    onClick={() => setShowInsights((v) => !v)}
                    className="flex items-center gap-1.5 text-[0.71rem] text-violet hover:text-violet transition-colors cursor-pointer bg-transparent border-0">
                    <Sparkles size={11} />
                    AI Insight{showInsights ? "" : " — click to view"}
                    <ChevronDown
                      size={11}
                      className={`transition-transform ${showInsights ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {showInsights && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden">
                        <div className="pt-2 space-y-1.5">
                          {insights.map((ins, i) => (
                            <AIInsightBadge key={i} insight={ins} />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-[0.7rem] text-nav">
                  {new Date(app.created_at).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <div className="flex items-center gap-2">
                  {app.cv_url && (
                    <a
                      href="#" onClick={(e) => { e.preventDefault(); void openCv(app.id); }}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-[0.71rem] text-violet hover:text-violet no-underline transition-colors">
                      <FileText size={11} /> View CV
                    </a>
                  )}
                  <button
                    onClick={() => onOpenDetail(app)}
                    className="flex items-center gap-1 text-[0.71rem] text-nav hover:text-ink transition-colors cursor-pointer ml-2 bg-transparent border-0">
                    <Search size={11} /> Detail
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
