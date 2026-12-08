"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { m as motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  Bookmark,
  Loader2,
  ChevronRight,
  Trash2,
  Eye,
  Clock,
  MapPin,
} from "lucide-react";
import { SavedJob } from "../../../types/candidate/saved";

import SavedJobsDeadlineBar from "./SavedJobsDeadlineBar";
import SavedJobsInsightsPanel from "./SavedJobsInsightsPanel";
import SavedJobsScoreBars from "./SavedJobsScoreBars";

import { timeAgo } from "@/lib/utils";
import { getJobInsights, isDeadlineSoon, isExpired } from "@/lib/helpers/candidate/saved";

type SavedJobsCardProps = {
  job: SavedJob;
  index: number;
  onUnsave: (id: string) => void;
  removingId: string | null;
};

export default function SavedJobsCard({
  job,
  index,
  onUnsave,
  removingId,
}: SavedJobsCardProps) {
  const expired = isExpired(job.deadline);
  const soon = isDeadlineSoon(job.deadline);
  const insights = getJobInsights(job);
  const isRemoving = removingId === job.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, scale: 0.97 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className={`bg-canvas border rounded-[24px] overflow-hidden transition-all
        ${
          expired
            ? "border-ink/[0.05] opacity-55"
            : soon
              ? "border-[#ffb900]/20 hover:border-[#ffb900]/32 hover:shadow-none"
              : "border-rule hover:border-violet/28 hover:-translate-y-[1px] hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]"
        }`}>
      {!expired && (
        <div
          className={`h-[2px] w-full ${
            soon
              ? "bg-gradient-to-r from-[#ffb900]/60 via-[#ffb900]/30 to-transparent"
              : "bg-soft"
          }`}
        />
      )}

      <div className="flex">
        <div
          className="w-[3px] flex-shrink-0"
          style={{
            background: expired
              ? "transparent"
              : `linear-gradient(180deg, ${withAlpha(job.color,"60")}, ${withAlpha(job.color,"10")})`,
          }}
        />

        <div className="flex-1 p-5">
          <div className="flex items-start gap-4">
            {/* Company Icon */}
            <div
              className="w-11 h-11 rounded-[10px] flex items-center justify-center flex-shrink-0 border border-ink/[0.07]"
              style={{ background: `${withAlpha(job.color,"14")}`, color: job.color }}>
              <Building2 size={18} />
            </div>

            <div className="flex-1 min-w-0">
              {/* Title + badges */}
              <div className="flex items-start justify-between gap-3 mb-1">
                <div className="min-w-0">
                  <div className="font-bold text-[0.93rem] truncate">
                    {job.title}
                  </div>
                  <div className="text-[0.76rem] text-nav">
                    {job.companies?.name}
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0 flex-wrap justify-end">
                  {expired && (
                    <span className="px-[8px] py-[2px] rounded-full text-[0.63rem] font-bold bg-[#df2f4a]/10 text-[var(--c-bad)] border border-[#df2f4a]/20">
                      Expired
                    </span>
                  )}
                  {!expired && soon && (
                    <span className="px-[8px] py-[2px] rounded-full text-[0.63rem] font-bold bg-[#ffb900]/10 text-[var(--c-amber)] border border-[#ffb900]/25 animate-pulse">
                      ⚡ Soon!
                    </span>
                  )}
                  {job.type && (
                    <span
                      className="px-[8px] py-[2px] rounded-[5px] text-[0.63rem] font-semibold"
                      style={{
                        background: `${withAlpha(job.color,"15")}`,
                        color: job.color,
                        border: `1px solid ${withAlpha(job.color,"25")}`,
                      }}>
                      {job.type}
                    </span>
                  )}
                </div>
              </div>

              {/* Deadline bar */}
              {!expired && job.deadline && (
                <div className="mb-2">
                  <SavedJobsDeadlineBar deadline={job.deadline} />
                </div>
              )}

              {/* Meta */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.73rem] text-nav mb-3">
                {job.location && (
                  <span className="flex items-center gap-[4px]">
                    <MapPin size={11} className="flex-shrink-0" />{" "}
                    {job.location}
                  </span>
                )}
                {job.salary && (
                  <span className="flex items-center gap-[4px]">
                    💰 {job.salary}
                  </span>
                )}
                {job.deadline && (
                  <span
                    className={`flex items-center gap-[4px] ${soon && !expired ? "text-[var(--c-amber)] font-medium" : ""}`}>
                    <Clock size={11} className="flex-shrink-0" />
                    {new Date(job.deadline).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                )}
                <span className="flex items-center gap-[4px] text-nav/50">
                  <Bookmark size={10} /> {timeAgo(job.saved_at)}
                </span>
              </div>

              {/* Score bars */}
              <SavedJobsScoreBars
                resumeScore={job.resume_score}
                matchingScore={job.matching_score}
              />

              {/* Skills */}
              {job.skills.length > 0 && (
                <div className="flex flex-wrap gap-[5px] mb-3">
                  {job.skills.slice(0, 5).map((s) => (
                    <span
                      key={s}
                      className="px-[7px] py-[2px] rounded-[4px] text-[0.67rem] bg-ink/[0.04] border border-ink/[0.07] text-ink">
                      {s}
                    </span>
                  ))}
                  {job.skills.length > 5 && (
                    <span className="text-[0.67rem] text-nav py-[2px]">
                      +{job.skills.length - 5}
                    </span>
                  )}
                </div>
              )}

              {/* AI Insights */}
              <SavedJobsInsightsPanel insights={insights} />

              {/* Actions */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex gap-2 flex-wrap">
                  {!expired && (
                    <Link
                      href={`/jobs/${job.id}`}
                      className="flex items-center gap-1.5 px-4 py-[7px] rounded-full bg-violet hover:bg-violet text-onpri text-[0.78rem] font-bold no-underline transition-all hover:shadow-[0_4px_12px_rgba(14,92,82,0.28)]">
                      Apply Now <ChevronRight size={12} />
                    </Link>
                  )}
                  <Link
                    href={`/jobs/${job.id}`}
                    className="flex items-center gap-1.5 px-3 py-[7px] rounded-[8px] bg-ink/[0.03] border border-rule text-violet text-[0.78rem] font-semibold no-underline hover:border-violet/30 transition-all">
                    <Eye size={12} /> Detail
                  </Link>
                </div>

                <button
                  onClick={() => onUnsave(job.id)}
                  disabled={isRemoving}
                  className="flex items-center gap-1.5 px-3 py-[7px] rounded-[8px] bg-[#df2f4a]/[0.05] border border-[#df2f4a]/12 text-[var(--c-bad)] text-[0.75rem] font-medium cursor-pointer hover:bg-[#df2f4a]/10 hover:border-[#df2f4a]/22 transition-all disabled:opacity-40">
                  {isRemoving ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Trash2 size={12} />
                  )}
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
