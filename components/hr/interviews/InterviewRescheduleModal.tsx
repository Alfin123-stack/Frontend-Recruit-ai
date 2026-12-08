"use client";

import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Loader2,
  AlertCircle,
  XCircle,
  RefreshCw,
  Link2,
  FileText,
} from "lucide-react";
import { Interview } from "@/types/hr/interviews";
import { InterviewField } from "./InterviewField";
import { InterviewSection } from "./InterviewSection";
import { InterviewModalShell } from "./InterviewModalShell";
import { InterviewTypeToggle } from "./InterviewTypeToggle";
import { formatDate, formatTime } from "@/lib/helpers/hr/interviews";
import { inputCls, inputErrorCls } from "@/components/input";
import { useInterviewReschedule } from "@/hooks/dashboard/hr/useInterviewReschedule";

export function InterviewRescheduleModal({
  interview,
  token,
  onDone,
  onClose,
}: {
  interview: Interview;
  token: string;
  onDone: () => void;
  onClose: () => void;
}) {
  const { form, errors, loading, set, setType, handleSubmit } =
    useInterviewReschedule({ interview, token, onDone });

  return (
    <InterviewModalShell
      title="Reschedule"
      subtitle={`${interview.candidate_name} · ${interview.job_title}`}
      onClose={onClose}
      maxWidth="max-w-[500px]"
      zIndex="z-[200]"
      icon={<RefreshCw size={15} />}>
      <div className="bg-[#df2f4a]/[0.05] border border-[#df2f4a]/15 rounded-[11px] px-4 py-3 flex items-start gap-3">
        <div className="w-8 h-8 rounded-[8px] bg-[#df2f4a]/10 flex items-center justify-center flex-shrink-0 mt-[1px]">
          <XCircle size={14} className="text-[var(--c-bad)]" />
        </div>
        <div>
          <div className="text-[0.7rem] font-bold text-[var(--c-bad)]/70 tracking-[0.08em] uppercase mb-[2px]">
            Schedule Cancelled
          </div>
          <div className="text-[0.82rem] text-nav">
            {formatDate(interview.scheduled_at)} ·{" "}
            {formatTime(interview.scheduled_at)} WIB
          </div>
        </div>
      </div>

      <InterviewSection label="New Schedule" icon={<Calendar size={12} />} />

      <div className="grid grid-cols-2 gap-3">
        <InterviewField
          label="New Date"
          icon={<Calendar size={11} />}
          required
          error={errors.date}>
          <input
            title="date"
            type="date"
            value={form.date}
            onChange={set("date")}
            min={new Date().toISOString().split("T")[0]}
            className={errors.date ? inputErrorCls : inputCls}
          />
        </InterviewField>
        <InterviewField
          label="New Time"
          icon={<Clock size={11} />}
          required
          error={errors.time}>
          <input
            title="time"
            type="time"
            value={form.time}
            onChange={set("time")}
            className={errors.time ? inputErrorCls : inputCls}
          />
        </InterviewField>
      </div>

      <InterviewField label="Interview Type" icon={<Video size={11} />}>
        <InterviewTypeToggle value={form.type} onChange={setType} />
      </InterviewField>

      <InterviewField
        label={form.type === "online" ? "Meeting link" : "Address / Room"}
        icon={
          form.type === "online" ? <Link2 size={11} /> : <MapPin size={11} />
        }
        hint={
          form.type === "online"
            ? "Zoom, Google Meet, Microsoft Teams, dll."
            : undefined
        }>
        <input
          value={form.location}
          onChange={set("location")}
          placeholder={
            form.type === "online"
              ? "https://meet.google.com/xxx-xxxx-xxx"
              : "Ruang Rapat Lt. 3"
          }
          className={inputCls}
        />
      </InterviewField>

      <InterviewField
        label="Notes"
        icon={<FileText size={11} />}
        hint="Optional">
        <textarea
          value={form.notes}
          onChange={set("notes")}
          rows={3}
          placeholder="Notes for the new interview..."
          className={`${inputCls} resize-none`}
        />
      </InterviewField>

      {errors._global && (
        <div className="flex items-center gap-2 text-[var(--c-bad)] text-[0.8rem] bg-[#df2f4a]/8 border border-[#df2f4a]/20 rounded-[9px] px-3 py-2">
          <AlertCircle size={13} className="flex-shrink-0" /> {errors._global}
        </div>
      )}

      <div className="flex gap-2 pt-1">
        <button
          onClick={onClose}
          className="flex-1 py-[10px] rounded-[10px] border border-rule text-nav text-[0.82rem] font-medium hover:border-violet/30 hover:text-ink transition-all cursor-pointer">
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 py-[10px] rounded-[10px] bg-[#0073ea] hover:bg-[#0073ea] text-ink text-[0.82rem] font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer">
          {loading && <Loader2 size={14} className="animate-spin" />}
          {loading ? "Saving..." : "Reschedule"}
        </button>
      </div>
    </InterviewModalShell>
  );
}
