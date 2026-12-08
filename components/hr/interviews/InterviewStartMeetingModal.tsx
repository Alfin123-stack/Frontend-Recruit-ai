"use client";

import { formatTimeRange } from "@/lib/helpers/hr/interviews";
import { Interview } from "@/types/hr/interviews";
import { m as motion } from "framer-motion";
import {
  Clock,
  MapPin,
  Video,
  Building2,
  Check,
  X,
  Link2,
  User,
  ExternalLink,
} from "lucide-react";

export function InterviewStartMeetingModal({
  interview,
  onClose,
}: {
  interview: Interview;
  onClose: () => void;
}) {
  const isOnline = interview.type === "online";

  const handleJoin = () => {
    if (isOnline && interview.location) {
      window.open(interview.location, "_blank", "noopener,noreferrer");
    }
    onClose();
  };

  return (
    <div data-sheet className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/70 backdrop-blur-sm p-4">
      <div className="absolute inset-0" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.18 }}
        className="relative bg-canvas border border-rule rounded-[24px] w-full max-w-[380px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-violet/40 to-transparent" />
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-[9px] bg-violet/10 border border-rule flex items-center justify-center text-violet">
                {isOnline ? <Video size={14} /> : <Building2 size={14} />}
              </div>
              <div>
                <div className="text-[0.85rem] font-bold text-ink">
                  {isOnline ? "Join Meeting" : "Start Interview"}
                </div>
                <div className="text-[0.7rem] text-nav">
                  {interview.candidate_name}
                </div>
              </div>
            </div>
            <button
              title="close"
              onClick={onClose}
              className="w-7 h-7 rounded-[7px] bg-ink/[0.03] border border-ink/[0.07] flex items-center justify-center text-nav hover:text-ink transition-all cursor-pointer">
              <X size={12} />
            </button>
          </div>

          <div className="bg-violet/[0.04] border border-rule rounded-[11px] p-3 mb-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[0.78rem] text-nav">
              <Clock size={12} className="text-violet/50 flex-shrink-0" />
              {formatTimeRange(
                interview.scheduled_at,
                interview.duration_minutes,
              )}{" "}
              · {interview.duration_minutes ?? 60} min
            </div>
            <div className="flex items-center gap-2 text-[0.78rem] text-nav">
              {isOnline ? (
                <Link2
                  size={12}
                  className="text-violet/50 flex-shrink-0"
                />
              ) : (
                <MapPin
                  size={12}
                  className="text-violet/50 flex-shrink-0"
                />
              )}
              <span className="truncate">
                {interview.location ||
                  (isOnline ? "No meeting link" : "No location")}
              </span>
            </div>
            {interview.interviewer_name && (
              <div className="flex items-center gap-2 text-[0.78rem] text-nav">
                <User size={12} className="text-violet/50 flex-shrink-0" />
                {interview.interviewer_name}
              </div>
            )}
          </div>

          {interview.notes && (
            <div className="bg-canvas border border-rule rounded-[9px] px-3 py-2 mb-4">
              <div className="text-[0.65rem] font-bold text-reassure uppercase tracking-[0.08em] mb-1">
                Notes
              </div>
              <p className="text-[0.75rem] text-nav leading-relaxed">
                {interview.notes}
              </p>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-[9px] rounded-[10px] border border-rule text-nav text-[0.82rem] font-medium hover:text-ink hover:border-violet/30 transition-all cursor-pointer">
              Close
            </button>
            <button
              onClick={handleJoin}
              disabled={isOnline && !interview.location}
              className="flex-1 py-[9px] rounded-full bg-violet hover:bg-violet disabled:opacity-40 disabled:cursor-not-allowed text-onpri text-[0.82rem] font-bold transition-all cursor-pointer flex items-center justify-center gap-2">
              {isOnline ? (
                <>
                  <ExternalLink size={13} /> Join Meeting
                </>
              ) : (
                <>
                  <Check size={13} /> Start
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
