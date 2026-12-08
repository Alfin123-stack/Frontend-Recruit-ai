"use client";

// ApplicationsInterviewCard.tsx — Client Component
// CSR: contains LiveCountdown which requires browser timer

import { withAlpha } from "@/lib/colorAlpha";
import { m as motion } from "framer-motion";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Video,
} from "lucide-react";

import ApplicationsLiveCountdown from "./ApplicationsLiveCountdown";
import { formatTime, getDayLabel, isToday } from "@/lib/utils";
import { getPlatformInfo } from "@/lib/helpers/candidate/applications";
import { IV_STATUS_MAP } from "@/constants/calendar";
import { Interview } from "@/types/candidate/dashboard";

interface InterviewCardProps {
  iv: Interview;
  index: number;
}

export default function ApplicationsInterviewCard({
  iv,
  index,
}: InterviewCardProps) {
  const st = IV_STATUS_MAP[iv.status] ?? IV_STATUS_MAP.scheduled;
  const upcoming =
    iv.status === "scheduled" && new Date(iv.scheduled_at) > new Date();
  const todayFlag = isToday(iv.scheduled_at) && iv.status === "scheduled";
  const platform = iv.type === "online" ? getPlatformInfo(iv.location) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`bg-canvas border rounded-[24px] overflow-hidden transition-all
        ${
          iv.status === "cancelled"
            ? "border-ink/[0.05] opacity-55"
            : todayFlag
              ? "border-[#ffb900]/25 shadow-none"
              : "border-rule hover:border-violet/28 hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]"
        }`}>
      {/* Top accent line */}
      {upcoming && (
        <div
          className={`h-[2px] w-full ${
            todayFlag
              ? "bg-gradient-to-r from-[#ffb900]/60 via-[#ffb900]/40 to-transparent"
              : "bg-soft"
          }`}
        />
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 border
              ${
                todayFlag
                  ? "bg-[#ffb900]/10 border-[#ffb900]/25 text-[var(--c-amber)]"
                  : upcoming
                    ? "bg-[#0073ea]/10 border-[#0073ea]/20 text-[var(--c-info)]"
                    : "bg-ink/[0.04] border-ink/[0.07] text-nav"
              }`}>
              <Calendar size={16} />
            </div>
            <div>
              <div className="font-bold text-[0.92rem]">{iv.job_title}</div>
              <div className="text-[0.74rem] text-nav">
                {iv.company_name}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {todayFlag && (
              <span className="px-[8px] py-[2px] rounded-full text-[0.63rem] font-bold bg-[#ffb900]/10 text-[var(--c-amber)] border border-[#ffb900]/25 animate-pulse">
                Today!
              </span>
            )}
            <span
              className="px-[9px] py-[3px] rounded-full text-[0.67rem] font-bold"
              style={{
                background: st.bg,
                color: st.color,
                border: `1px solid ${withAlpha(st.color,"30")}`,
              }}>
              {st.label}
            </span>
          </div>
        </div>

        {/* Countdown */}
        {upcoming && (
          <div className="flex items-center justify-between mb-3 bg-ink/[0.02] rounded-[9px] px-3 py-2 border border-ink/[0.04]">
            <ApplicationsLiveCountdown scheduledAt={iv.scheduled_at} />
          </div>
        )}

        {/* Date & time info */}
        <div className="bg-ink/[0.025] border border-ink/[0.05] rounded-[11px] p-3 mb-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-[6px] text-[0.82rem] font-semibold">
              <Calendar size={13} className="text-violet" />
              {getDayLabel(iv.scheduled_at)}
            </span>
            <span className="flex items-center gap-[6px] text-[0.82rem] font-semibold">
              <Clock size={13} className="text-violet" />
              {formatTime(iv.scheduled_at)} WIB
            </span>
            <span className="flex items-center gap-[6px] text-[0.75rem] text-nav">
              {iv.type === "online" ? (
                <Video size={12} />
              ) : (
                <Building2 size={12} />
              )}
              {iv.type === "online" ? "Online" : "Onsite"}
            </span>
          </div>
        </div>

        {/* Location / meeting link */}
        {iv.location && (
          <div className="mb-3">
            {iv.type === "online" ? (
              <div className="space-y-2">
                {platform && (
                  <div className="flex items-center gap-2 px-3 py-[7px] bg-ink/[0.02] border border-ink/[0.05] rounded-[9px]">
                    <Video size={11} style={{ color: platform.color }} />
                    <span
                      className="text-[0.72rem] font-semibold"
                      style={{ color: platform.color }}>
                      {platform.name}
                    </span>
                  </div>
                )}
                <a
                  href={iv.location}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center justify-between w-full px-4 py-[11px] rounded-full no-underline transition-all font-semibold text-[0.84rem]
                    ${
                      upcoming
                        ? "bg-violet hover:bg-violet text-onpri hover:shadow-[0_4px_16px_rgba(14,92,82,0.3)]"
                        : "bg-ink/[0.025] border border-rule text-violet hover:border-violet/30"
                    }`}>
                  <span className="flex items-center gap-2">
                    <Video size={14} />
                    {upcoming ? "Open Meeting Link" : "Meeting link"}
                  </span>
                  <ExternalLink size={13} />
                </a>
              </div>
            ) : (
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(iv.location)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between w-full px-4 py-[10px] bg-ink/[0.025] border border-ink/[0.05] rounded-[10px] no-underline hover:border-violet/20 transition-all group">
                <div className="flex items-center gap-2 text-[0.78rem] text-nav group-hover:text-ink transition-colors">
                  <MapPin
                    size={13}
                    className="text-violet flex-shrink-0"
                  />
                  {iv.location}
                </div>
                <ExternalLink
                  size={11}
                  className="text-nav group-hover:text-violet transition-colors"
                />
              </a>
            )}
          </div>
        )}

        {/* HR Notes */}
        {iv.notes && (
          <div className="bg-[#ffb900]/[0.05] border border-[#ffb900]/15 rounded-[9px] px-3 py-[10px] mb-3">
            <div className="text-[0.67rem] font-bold text-[var(--c-amber)] uppercase tracking-[0.06em] mb-1">
              Notes from HR
            </div>
            <div className="text-[0.78rem] text-nav">{iv.notes}</div>
          </div>
        )}

        {/* Reminder tip */}
        {upcoming && (
          <div className="flex items-center gap-2 text-[0.7rem] text-violet/50 mt-1">
            <CheckCircle2 size={10} />
            Review the job description & prepare your portfolio before the interview
          </div>
        )}
      </div>
    </motion.div>
  );
}
