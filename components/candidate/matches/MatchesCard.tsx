"use client";

import { m as motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  MapPin,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";
import type { JobWithMatch } from "../../../types/candidate/matches";
import { getMatchLabel, timeAgo } from "../../../lib/helpers/candidate/matches";

type MatchesCardProps = {
  job: JobWithMatch;
  index: number;
};

// ── Match score color → Tailwind class maps ───────────────────────────────────
const ACCENT_COLOR_MAP: Record<
  string,
  {
    border: string;
    icon: string;
    scoreText: string;
    skillBg: string;
    skillText: string;
    skillBorder: string;
    typeBg: string;
    typeText: string;
    typeBorder: string;
    bar: string;
    logoBg: string;
  }
> = {
  "var(--c-pri)": {
    border: "border-rule hover:border-violet/40",
    icon: "text-violet",
    scoreText: "text-violet",
    skillBg: "bg-violet/[0.07]",
    skillText: "text-violet",
    skillBorder: "border-rule",
    typeBg: "bg-violet/10",
    typeText: "text-violet",
    typeBorder: "border-rule",
    bar: "from-violet to-[#0073ea]",
    logoBg: "bg-violet/[0.08]",
  },
  "#0073ea": {
    border: "border-[#0073ea]/20 hover:border-[#0073ea]/40",
    icon: "text-[var(--c-info)]",
    scoreText: "text-[var(--c-info)]",
    skillBg: "bg-[#0073ea]/[0.07]",
    skillText: "text-[var(--c-info)]",
    skillBorder: "border-[#0073ea]/20",
    typeBg: "bg-[#0073ea]/10",
    typeText: "text-[var(--c-info)]",
    typeBorder: "border-[#0073ea]/15",
    bar: "from-[#0073ea] to-[#0073ea]",
    logoBg: "bg-[#0073ea]/[0.08]",
  },
  "#F2A33A": {
    border: "border-quote-pink/20 hover:border-quote-pink/40",
    icon: "text-violet",
    scoreText: "text-violet",
    skillBg: "bg-quote-pink/[0.07]",
    skillText: "text-violet",
    skillBorder: "border-quote-pink/20",
    typeBg: "bg-quote-pink/10",
    typeText: "text-violet",
    typeBorder: "border-quote-pink/15",
    bar: "from-quote-pink to-quote-pink",
    logoBg: "bg-quote-pink/[0.08]",
  },
  "#ffb900": {
    border: "border-[#ffb900]/20 hover:border-[#ffb900]/40",
    icon: "text-[var(--c-amber)]",
    scoreText: "text-[var(--c-amber)]",
    skillBg: "bg-[#ffb900]/[0.07]",
    skillText: "text-[var(--c-amber)]",
    skillBorder: "border-[#ffb900]/20",
    typeBg: "bg-[#ffb900]/10",
    typeText: "text-[var(--c-amber)]",
    typeBorder: "border-[#ffb900]/15",
    bar: "from-[#ffb900] to-[#ffb900]",
    logoBg: "bg-[#ffb900]/[0.08]",
  },
  "#df2f4a": {
    border: "border-[#df2f4a]/20 hover:border-[#df2f4a]/40",
    icon: "text-[var(--c-bad)]",
    scoreText: "text-[var(--c-bad)]",
    skillBg: "bg-[#df2f4a]/[0.07]",
    skillText: "text-[var(--c-bad)]",
    skillBorder: "border-[#df2f4a]/20",
    typeBg: "bg-[#df2f4a]/10",
    typeText: "text-[var(--c-bad)]",
    typeBorder: "border-[#df2f4a]/15",
    bar: "from-[#df2f4a] to-[#df2f4a]",
    logoBg: "bg-[#df2f4a]/[0.08]",
  },
};

const DEFAULT_ACCENT = ACCENT_COLOR_MAP["var(--c-pri)"];

export default function MatchesCard({ job, index }: MatchesCardProps) {
  const { color, matchScore, matchedSkills, missingSkills, alreadyApplied } =
    job;
  const match = getMatchLabel(matchScore);
  const accent = ACCENT_COLOR_MAP[color] ?? DEFAULT_ACCENT;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{
        duration: 0.3,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative bg-soft border rounded-[14px] p-5 transition-all overflow-hidden
        ${
          alreadyApplied
            ? "border-ink/[0.05] opacity-55"
            : `${accent.border} hover:-translate-y-[2px]`
        }`}>
      {/* Top accent line */}
      <div
        className={`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r ${alreadyApplied ? "from-white/5 to-white/5" : `${accent.bar}`}`}
      />

      <div className="flex items-start gap-4">
        {/* Company logo */}
        <div
          className={`w-11 h-11 rounded-[10px] flex items-center justify-center flex-shrink-0 border border-ink/[0.06] ${accent.logoBg}`}>
          {job.companies?.logo_url ? (
            <Image
              src={job.companies.logo_url}
              alt={job.companies.name ?? "company"}
              width={44}
              height={44}
              className="w-full h-full object-cover rounded-[10px]"
            />
          ) : (
            <Building2 size={17} className={accent.icon} />
          )}
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Row 1: title + match badge */}
          <div className="flex items-start justify-between gap-3 mb-[6px]">
            <div className="min-w-0">
              <div className="font-semibold text-[0.9rem] text-white/90 leading-tight truncate">
                {job.title}
              </div>
              <div className="text-[0.73rem] text-white/35 mt-[2px]">
                {job.companies?.name}
              </div>
            </div>

            {/* Match score */}
            <div className="flex flex-col items-end flex-shrink-0">
              <div
                className={`font-semibold text-[1.25rem] leading-none tabular-nums ${accent.scoreText}`}>
                {matchScore}%
              </div>
              <span
                className={`text-[0.6rem] font-semibold px-[7px] py-[2px] rounded-full mt-[4px] ${accent.typeBg} ${accent.typeText}`}>
                {match.label}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-[3px] rounded-full bg-ink/[0.05] overflow-hidden mb-4">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${accent.bar}`}
              initial={{ width: 0 }}
              animate={{ width: `${matchScore}%` }}
              transition={{
                duration: 1,
                delay: index * 0.04 + 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>

          {/* Skills */}
          <div className="flex gap-4 flex-wrap mb-4">
            {matchedSkills.length > 0 && (
              <div className="flex items-start gap-[6px] flex-wrap">
                <div className="flex items-center gap-[4px] text-[0.65rem] text-violet flex-shrink-0 mt-[2px]">
                  <CheckCircle2 size={10} />
                  <span>Match</span>
                </div>
                {matchedSkills.slice(0, 4).map((s) => (
                  <span
                    key={s}
                    className={`px-[7px] py-[2px] rounded-[4px] text-[0.65rem] border ${accent.skillBg} ${accent.skillText} ${accent.skillBorder}`}>
                    {s}
                  </span>
                ))}
                {matchedSkills.length > 4 && (
                  <span className="text-[0.65rem] text-white/25 py-[2px]">
                    +{matchedSkills.length - 4}
                  </span>
                )}
              </div>
            )}

            {missingSkills.length > 0 && matchScore < 100 && (
              <div className="flex items-start gap-[6px] flex-wrap">
                <div className="flex items-center gap-[4px] text-[0.65rem] text-white/25 flex-shrink-0 mt-[2px]">
                  <XCircle size={10} />
                  <span>Low</span>
                </div>
                {missingSkills.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="px-[7px] py-[2px] rounded-[4px] text-[0.65rem] text-ondeep/25 border border-ink/[0.07] bg-ink/[0.03]">
                    {s}
                  </span>
                ))}
                {missingSkills.length > 3 && (
                  <span className="text-[0.65rem] text-white/20 py-[2px]">
                    +{missingSkills.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Meta + actions */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-3 flex-wrap text-[0.72rem] text-white/30">
              {job.location && (
                <span className="flex items-center gap-[4px]">
                  <MapPin size={10} /> {job.location}
                </span>
              )}
              {job.salary && (
                <span className="flex items-center gap-[3px]">
                  <span className="text-white/20">Rp</span> {job.salary}
                </span>
              )}
              {job.type && (
                <span
                  className={`px-[7px] py-[1px] rounded-[4px] text-[0.62rem] font-medium border ${accent.typeBg} ${accent.typeText} ${accent.typeBorder}`}>
                  {job.type}
                </span>
              )}
              {job.created_at && (
                <span className="flex items-center gap-[3px]">
                  <Clock size={10} /> {timeAgo(job.created_at)}
                </span>
              )}
            </div>

            <div className="flex gap-2 flex-shrink-0">
              {alreadyApplied ? (
                <span className="flex items-center gap-[5px] px-3 py-[6px] rounded-[7px] bg-violet/10 border border-rule text-violet text-[0.72rem] font-semibold">
                  <CheckCircle2 size={11} /> Applied
                </span>
              ) : (
                <Link
                  href={`/jobs/${job.id}`}
                  className="flex items-center gap-[5px] px-4 py-[7px] rounded-full bg-violet hover:bg-violet text-onpri text-[0.75rem] font-bold no-underline transition-all hover:shadow-[0_4px_14px_rgba(14,92,82,0.25)]">
                  Apply Now
                </Link>
              )}
              <Link
                href={`/jobs/${job.id}`}
                className="flex items-center gap-[4px] px-3 py-[7px] rounded-[8px] bg-ink/[0.03] border border-ink/[0.07] text-ondeep/40 text-[0.75rem] font-medium no-underline hover:border-ink/[0.13] hover:text-ondeep/70 transition-all">
                Detail <ChevronRight size={11} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
