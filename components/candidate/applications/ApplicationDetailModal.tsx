"use client";

import { openCv } from "@/lib/cvUrl";
import { withAlpha } from "@/lib/colorAlpha";
import { m as motion } from "framer-motion";
import {
  Award,
  Building2,
  Calendar,
  CheckCircle,
  ExternalLink,
  FileText,
  MapPin,
  Sparkles,
  Target,
  Video,
  X,
} from "lucide-react";

import ApplicationsAIInsightBadge from "./ApplicationsAIInsightBadge";
import ApplicationsLiveCountdown from "./ApplicationsLiveCountdown";

import { Application, Interview } from "@/types/candidate/dashboard";
import { IV_STATUS_MAP, STATUS_MAP } from "@/constants/shared";
import { formatTime, getAIInsights, getDayLabel } from "@/lib/helpers/candidate/applications";
import ApplicationsEvaluationSection from "./ApplicationsEvaluationSection";
import ApplicationStatusTimeline from "./ApplicationStatusTimeline";


interface ApplicationDetailModalProps {
  app: Application;
  interviews: Interview[];
  token: string;
  onClose: () => void;
}

export default function ApplicationDetailModal({
  app,
  interviews,
  token,
  onClose,
}: ApplicationDetailModalProps) {
  const st = STATUS_MAP[app.status] ?? { label: app.status, color: "var(--c-muted)" };
  const appInterviews = interviews.filter((iv) => iv.application_id === app.id);
  const insights = getAIInsights(app, interviews);
  const steps = ["applied", "review", "shortlisted"] as const;
  const currentStepIdx = steps.indexOf(app.status as (typeof steps)[number]);

  const resumeScore = app.resume_score ?? 0;
  const matchingScore = app.matching_score ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-sheet className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}>
      <div className="absolute inset-0 bg-surface/90 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 16 }}
        transition={{ duration: 0.2 }}
        className="relative bg-canvas border border-rule rounded-[24px] w-full max-w-[600px] max-h-[85dvh] overflow-y-auto shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]"
        onClick={(e) => e.stopPropagation()}>
        {/* ── Header ── */}
        <div className="sticky top-0 z-10 bg-canvas border-b border-rule px-6 py-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[11px] bg-violet/10 border border-rule flex items-center justify-center text-violet">
              <Building2 size={18} />
            </div>
            <div>
              <div className="font-bold text-[1rem]">{app.job_title}</div>
              <div className="text-[0.76rem] text-nav">
                {app.company_name}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="px-[10px] py-[4px] rounded-full text-[0.65rem] font-bold"
              style={{
                background: `${withAlpha(st.color,"12")}`,
                color: st.color,
                border: `1px solid ${withAlpha(st.color,"28")}`,
              }}>
              {st.label}
            </span>
            <button
              title="Close application details"
              onClick={onClose}
              className="w-8 h-8 rounded-[8px] border border-rule flex items-center justify-center text-nav hover:text-ink transition-colors cursor-pointer bg-transparent">
              <X size={14} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* ── Progress Steps ── */}
          {app.status !== "rejected" && (
            <div>
              <div className="text-[0.73rem] font-bold text-nav uppercase tracking-[0.06em] mb-3">
                Application Progress
              </div>
              <div className="flex items-center gap-0">
                {(["applied", "review", "shortlisted"] as const).map(
                  (key, idx) => {
                    const isDone = currentStepIdx >= idx;
                    const isCurrent = currentStepIdx === idx;
                    const label = ["Submitted", "Reviewed", "Shortlisted"][idx];
                    return (
                      <div
                        key={key}
                        className="flex items-center flex-1 last:flex-none">
                        <div className="flex flex-col items-center gap-1">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all
                              ${
                                isDone
                                  ? isCurrent
                                    ? "bg-violet border-violet text-onpri"
                                    : "bg-violet/20 border-violet/60 text-violet"
                                  : "bg-transparent border-ink/10 text-nav"
                              }`}>
                            {isDone && !isCurrent ? (
                              <CheckCircle size={14} />
                            ) : (
                              <span className="text-[0.7rem] font-bold">
                                {idx + 1}
                              </span>
                            )}
                          </div>
                          <span
                            className={`text-[0.63rem] font-medium whitespace-nowrap ${isDone ? "text-violet" : "text-nav"}`}>
                            {label}
                          </span>
                        </div>
                        {idx < 2 && (
                          <div
                            className={`flex-1 h-[2px] mb-4 mx-1 rounded-full ${
                              currentStepIdx > idx
                                ? "bg-violet/40"
                                : "bg-ink/[0.06]"
                            }`}
                          />
                        )}
                      </div>
                    );
                  },
                )}
              </div>
            </div>
          )}

          {/* ── Scores ── */}
          {(resumeScore > 0 || matchingScore > 0) && (
            <div className="grid grid-cols-2 gap-3">
              {resumeScore > 0 && (
                <div className="bg-ink/[0.025] border border-rule rounded-[12px] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={13} className="text-violet" />
                    <span className="text-[0.73rem] font-bold text-nav">
                      CV Score
                    </span>
                  </div>
                  <div className="text-[1.6rem] font-black text-violet leading-none mb-2">
                    {resumeScore}
                  </div>
                  <div className="w-full h-[5px] bg-ink/[0.05] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${resumeScore}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      style={{
                        background: "linear-gradient(90deg,#0E5C52,#0073ea)",
                      }}
                    />
                  </div>
                </div>
              )}
              {matchingScore > 0 && (
                <div className="bg-ink/[0.025] border border-quote-pink/12 rounded-[12px] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target size={13} className="text-violet" />
                    <span className="text-[0.73rem] font-bold text-nav">
                      Job Match
                    </span>
                  </div>
                  <div className="text-[1.6rem] font-black text-violet leading-none mb-2">
                    {matchingScore}%
                  </div>
                  <div className="w-full h-[5px] bg-ink/[0.05] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${matchingScore}%` }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: 0.1,
                      }}
                      style={{
                        background: "linear-gradient(90deg,#F2A33A,#0073ea)",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── AI Insights ── */}
          {insights.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={12} className="text-violet" />
                <span className="text-[0.73rem] font-bold text-nav uppercase tracking-[0.06em]">
                  AI Insight
                </span>
              </div>
              <div className="space-y-2">
                {insights.map((insight, i) => (
                  <ApplicationsAIInsightBadge key={i} insight={insight} />
                ))}
              </div>
            </div>
          )}

          {/* ── Interview Sessions ── */}
          {appInterviews.length > 0 && (
            <div>
              <div className="text-[0.73rem] font-bold text-nav uppercase tracking-[0.06em] mb-2">
                Sesi Interview ({appInterviews.length})
              </div>
              <div className="space-y-2">
                {appInterviews.map((iv) => {
                  const ivSt = IV_STATUS_MAP[iv.status];
                  const upcoming =
                    iv.status === "scheduled" &&
                    new Date(iv.scheduled_at) > new Date();
                  return (
                    <div
                      key={iv.id}
                      className="bg-ink/[0.025] border border-ink/[0.06] rounded-[12px] p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-7 h-7 rounded-[7px] flex items-center justify-center
                              ${upcoming ? "bg-[#0073ea]/10 text-[var(--c-info)]" : "bg-ink/[0.04] text-nav"}`}>
                            <Calendar size={13} />
                          </div>
                          <div>
                            <div className="text-[0.79rem] font-semibold">
                              {getDayLabel(iv.scheduled_at)}
                            </div>
                            <div className="text-[0.69rem] text-nav">
                              {formatTime(iv.scheduled_at)} WIB
                            </div>
                          </div>
                        </div>
                        <span
                          className="text-[0.62rem] font-bold px-2 py-[2px] rounded-full"
                          style={{
                            background: ivSt.bg,
                            color: ivSt.color,
                            border: `1px solid ${withAlpha(ivSt.color,"30")}`,
                          }}>
                          {ivSt.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mb-3 text-[0.73rem] text-nav">
                        {iv.type === "online" ? (
                          <span className="flex items-center gap-1">
                            <Video size={11} className="text-[var(--c-info)]" /> Online
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Building2 size={11} className="text-violet" />{" "}
                            Onsite
                          </span>
                        )}
                        {iv.location && iv.type !== "online" && (
                          <span className="flex items-center gap-1">
                            <MapPin size={11} /> {iv.location}
                          </span>
                        )}
                      </div>

                      {/* Online meeting link */}
                      {iv.location && iv.type === "online" && (
                        <a
                          href={iv.location}
                          target="_blank"
                          rel="noreferrer"
                          className={`flex items-center justify-between w-full px-4 py-[10px] rounded-full no-underline transition-all font-semibold text-[0.81rem]
                            ${
                              upcoming
                                ? "bg-violet hover:bg-violet text-onpri"
                                : "bg-ink/[0.03] border border-rule text-violet hover:border-violet/30"
                            }`}>
                          <span className="flex items-center gap-2">
                            <Video size={13} />
                            {upcoming ? "Open Meeting Link" : "Meeting link"}
                          </span>
                          <ExternalLink size={12} />
                        </a>
                      )}

                      {/* HR Notes */}
                      {iv.notes && (
                        <div className="mt-3 bg-[#ffb900]/[0.05] border border-[#ffb900]/15 rounded-[8px] px-3 py-2">
                          <div className="text-[0.63rem] font-bold text-[var(--c-amber)] uppercase tracking-[0.06em] mb-1">
                            Catatan HR
                          </div>
                          <div className="text-[0.73rem] text-nav">
                            {iv.notes}
                          </div>
                        </div>
                      )}

                      {upcoming && (
                        <div className="mt-3 flex items-center justify-between">
                          <ApplicationsLiveCountdown
                            scheduledAt={iv.scheduled_at}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── Evaluation Result ── */}
          <ApplicationsEvaluationSection applicationId={app.id} token={token} />

          {/* ── Status history + human review request ── */}
          <ApplicationStatusTimeline applicationId={app.id} status={app.status} token={token} />

          {/* ── Footer ── */}
          <div className="flex items-center justify-between pt-2 border-t border-rule">
            <span className="text-[0.71rem] text-nav">
              Submitted{" "}
              {new Date(app.created_at).toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            {app.cv_url && (
              <a
                href="#" onClick={(e) => { e.preventDefault(); void openCv(app.id); }}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-[0.73rem] text-violet hover:text-violet no-underline transition-colors font-medium">
                <FileText size={12} /> View CV
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}