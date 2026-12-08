"use client";

import { withAlpha } from "@/lib/colorAlpha";
import {
  Calendar,
  Clock,
  Video,
  Building2,
  MapPin,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

import { toast } from "sonner";
import { downloadInterviewIcs } from "@/lib/api/download";
import LiveCountdown from "./CalendarLiveCountdown";
import { Interview } from "@/types/calendar";
import { formatTime, isToday } from "@/lib/utils";
import { IV_STATUS_MAP } from "@/constants/calendar";

interface InterviewDetailCardProps {
  iv: Interview;
}

export default function InterviewDetailCard({ iv }: InterviewDetailCardProps) {
  const st = IV_STATUS_MAP[iv.status] ?? IV_STATUS_MAP.scheduled;
  const upcoming =
    iv.status === "scheduled" && new Date(iv.scheduled_at) > new Date();
  const todayFlag = isToday(iv.scheduled_at) && iv.status === "scheduled";

  const getPlatformInfo = (url: string | null) => {
    if (!url) return null;
    if (url.includes("zoom.us")) return { name: "Zoom", color: "#2D8CFF" };
    if (url.includes("meet.google.com"))
      return { name: "Google Meet", color: "#34A853" };
    if (url.includes("teams.microsoft.com"))
      return { name: "MS Teams", color: "#6264A7" };
    return { name: "Meeting Link", color: "var(--c-info)" };
  };

  const platform = iv.type === "online" ? getPlatformInfo(iv.location) : null;

  return (
    <div
      className={`bg-canvas border rounded-[16px] overflow-hidden transition-all
        ${
          iv.status === "cancelled"
            ? "border-ink/[0.05] opacity-55"
            : todayFlag
              ? "border-[#ffb900]/25 shadow-none"
              : "border-rule"
        }`}>
      {upcoming && (
        <div
          className={`h-[2px] w-full ${
            todayFlag
              ? "bg-gradient-to-r from-[#ffb900]/60 via-[#ffb900]/30 to-transparent"
              : "bg-soft"
          }`}
        />
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-[9px] flex items-center justify-center flex-shrink-0 border
                ${
                  todayFlag
                    ? "bg-[#ffb900]/10 border-[#ffb900]/25 text-[var(--c-amber)]"
                    : upcoming
                      ? "bg-[#0073ea]/10 border-[#0073ea]/20 text-[var(--c-info)]"
                      : "bg-ink/[0.04] border-ink/[0.07] text-nav"
                }`}>
              <Calendar size={15} />
            </div>
            <div>
              <div className="font-bold text-[0.88rem]">{iv.job_title}</div>
              <div className="text-[0.72rem] text-nav">
                {iv.company_name}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {todayFlag && (
              <span className="px-[7px] py-[2px] rounded-full text-[0.62rem] font-bold bg-[#ffb900]/10 text-[var(--c-amber)] border border-[#ffb900]/25 animate-pulse">
                Today!
              </span>
            )}
            <span
              className="px-[8px] py-[3px] rounded-full text-[0.63rem] font-bold"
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
          <div className="flex items-center justify-between mb-3 bg-ink/[0.02] rounded-[8px] px-3 py-[7px] border border-ink/[0.04]">
            <LiveCountdown scheduledAt={iv.scheduled_at} />
          </div>
        )}

        {/* Time info */}
        <div className="flex items-center gap-4 text-[0.78rem] mb-3 flex-wrap">
          <span className="flex items-center gap-1 font-semibold">
            <Clock size={12} className="text-violet" />
            {formatTime(iv.scheduled_at)} WIB
          </span>
          <span className="flex items-center gap-1 text-nav">
            {iv.type === "online" ? (
              <Video size={11} />
            ) : (
              <Building2 size={11} />
            )}
            {iv.type === "online" ? "Online" : "Onsite"}
          </span>
          {platform && (
            <span
              className="text-[0.72rem] font-medium"
              style={{ color: platform.color }}>
              {platform.name}
            </span>
          )}
        </div>

        {/* Action */}
        {iv.location &&
          (iv.type === "online" ? (
            <a
              href={iv.location}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center justify-between w-full px-3 py-[9px] rounded-full no-underline transition-all font-semibold text-[0.8rem]
                ${
                  upcoming
                    ? "bg-violet hover:bg-violet text-onpri"
                    : "bg-ink/[0.025] border border-rule text-violet hover:border-violet/30"
                }`}>
              <span className="flex items-center gap-2">
                <Video size={13} />
                {upcoming ? "Open Meeting Link" : "Meeting link"}
              </span>
              <ExternalLink size={12} />
            </a>
          ) : (
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(iv.location)}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[0.75rem] text-nav hover:text-violet no-underline transition-colors">
              <MapPin size={11} className="text-violet" />
              {iv.location}
            </a>
          ))}

        {upcoming && (
          <button
            type="button"
            onClick={() =>
              downloadInterviewIcs(iv.id).catch((e: unknown) =>
                toast.error(e instanceof Error ? e.message : "Could not create the calendar file"),
              )
            }
            className="mt-2 flex items-center gap-2 text-[0.75rem] font-semibold text-violet hover:underline">
            <Calendar size={12} /> Add to my calendar (.ics)
          </button>
        )}

        {/* Notes */}
        {iv.notes && (
          <div className="mt-3 bg-[#ffb900]/[0.04] border border-[#ffb900]/12 rounded-[8px] px-3 py-2">
            <div className="text-[0.63rem] font-bold text-[var(--c-amber)] uppercase tracking-[0.06em] mb-1">
              Catatan HR
            </div>
            <div className="text-[0.72rem] text-nav">{iv.notes}</div>
          </div>
        )}

        {upcoming && (
          <div className="flex items-center gap-1.5 text-[0.68rem] text-violet/50 mt-3">
            <CheckCircle2 size={10} />
            Get ready: research the company & review the job description
          </div>
        )}
      </div>
    </div>
  );
}
