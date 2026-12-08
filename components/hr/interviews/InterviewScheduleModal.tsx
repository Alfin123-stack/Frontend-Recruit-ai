"use client";

import { toast } from "sonner";
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Loader2,
  AlertCircle,
  CalendarClock,
  Link2,
  FileText,
  UserCheck,
  Sparkles,
  ChevronDown,
  User,
} from "lucide-react";
import { ShortlistedCandidate } from "@/types/hr/interviews";
import { InterviewField } from "./InterviewField";
import { InterviewSection } from "./InterviewSection";
import { InterviewModalShell } from "./InterviewModalShell";
import { InterviewTypeToggle } from "./InterviewTypeToggle";

import { getColor, getInitials } from "@/lib/utils";
import { inputCls, inputErrorCls } from "@/components/input";
import { useInterviewSchedule } from "@/hooks/dashboard/hr/useInterviewSchedule";
import RichTextEditor from "./RichTextEditorLazy";


const DATE_TIME_ICON_FIX =
  "[&::-webkit-calendar-picker-indicator]:invert " +
  "[&::-webkit-calendar-picker-indicator]:opacity-90 " +
  "[&::-webkit-calendar-picker-indicator]:hover:opacity-100 " +
  "[&::-webkit-calendar-picker-indicator]:cursor-pointer " +
  "[&::-webkit-calendar-picker-indicator]:transition-opacity";

export function InterviewScheduleModal({
  token,
  candidates,
  onDone,
  onClose,
}: {
  token: string;
  candidates: ShortlistedCandidate[];
  onDone: () => void;
  onClose: () => void;
}) {
  const { form, errors, loading, set, setForm, handleSubmit } =
    useInterviewSchedule({ token, onDone });

  const onSubmit = async () => {
    if (candidates.length === 0) {
      toast.error("No shortlisted candidates available");
      return;
    }
    await handleSubmit();
  };

  const byJob = candidates.reduce<Record<string, ShortlistedCandidate[]>>(
    (acc, c) => {
      if (!acc[c.job_title]) acc[c.job_title] = [];
      acc[c.job_title].push(c);
      return acc;
    },
    {},
  );

  return (
    <InterviewModalShell
      title="Create Interview"
      subtitle={
        candidates.length > 0
          ? `${candidates.length} shortlisted candidates available`
          : "All candidates are already scheduled"
      }
      onClose={onClose}
      maxWidth="max-w-[520px]"
      icon={<Sparkles size={15} />}>
      <InterviewSection label="Select Candidate" icon={<UserCheck size={12} />} />

      <InterviewField
        label="Candidates"
        icon={<UserCheck size={11} />}
        required
        error={errors.application_id}>
        <div className="relative">
          <select
            title="Select Candidate"
            value={form.application_id}
            onChange={set("application_id")}
            className={`${errors.application_id ? inputErrorCls : inputCls} appearance-none cursor-pointer pr-8`}>
            <option value="">Select a shortlisted candidate...</option>
            {Object.entries(byJob).map(([jobTitle, cands]) => (
              <optgroup key={jobTitle} label={`── ${jobTitle}`}>
                {cands.map((c) => (
                  <option key={c.application_id} value={c.application_id}>
                    {c.candidate_name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDown
            size={13}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-nav pointer-events-none"
          />
        </div>
      </InterviewField>

      {candidates.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {candidates.slice(0, 6).map((c, i) => (
            <button
              key={c.application_id}
              type="button"
              onClick={() =>
                setForm((p) => ({ ...p, application_id: c.application_id }))
              }
              className={`flex items-center gap-[6px] px-[9px] py-[5px] rounded-[7px] text-[11px] font-medium cursor-pointer transition-all ${
                form.application_id === c.application_id
                  ? "bg-violet/15 border border-violet/35 text-violet"
                  : "bg-canvas border border-rule text-nav hover:border-violet/25 hover:text-secondary-ink"
              }`}>
              <div
                className="w-5 h-5 rounded-[4px] flex items-center justify-center text-[9px] font-semibold flex-shrink-0"
                style={{ background: `${getColor(i)}18`, color: getColor(i) }}>
                {getInitials(c.candidate_name)}
              </div>
              <span className="truncate max-w-[90px]">{c.candidate_name}</span>
            </button>
          ))}
          {candidates.length > 6 && (
            <span className="px-[9px] py-[5px] text-[11px] text-nav">
              +{candidates.length - 6} more
            </span>
          )}
        </div>
      )}

      <InterviewSection
        label="Interview Details"
        icon={<CalendarClock size={12} />}
      />

      <div className="grid grid-cols-2 gap-3">
        <InterviewField label="Round" icon={<Sparkles size={11} />}>
          <select
            title="Select Interview Round"
            value={form.round}
            onChange={set("round")}
            className={`${inputCls} appearance-none cursor-pointer`}>
            <option>First Interview</option>
            <option>Second Interview</option>
            <option>Final Interview</option>
          </select>
        </InterviewField>
        <InterviewField label="Duration" icon={<Clock size={11} />}>
          <select
            title="duration"
            value={form.duration}
            onChange={set("duration")}
            className={`${inputCls} appearance-none cursor-pointer`}>
            <option value="30">30 minutes</option>
            <option value="60">1 hour</option>
            <option value="90">1.5 hours</option>
            <option value="120">2 hours</option>
          </select>
        </InterviewField>
      </div>

      <InterviewSection label="Time & Place" icon={<Calendar size={12} />} />

      <div className="grid grid-cols-2 gap-3">
        <InterviewField
          label="Date"
          icon={<Calendar size={11} />}
          required
          error={errors.date}>
          <input
            title="date"
            type="date"
            value={form.date}
            onChange={set("date")}
            min={new Date().toISOString().split("T")[0]}
            style={{ colorScheme: "dark" }}
            className={`${errors.date ? inputErrorCls : inputCls} ${DATE_TIME_ICON_FIX}`}
          />
        </InterviewField>
        <InterviewField
          label="Time"
          icon={<Clock size={11} />}
          required
          error={errors.time}>
          <input
            title="time"
            type="time"
            value={form.time}
            onChange={set("time")}
            style={{ colorScheme: "dark" }}
            className={`${errors.time ? inputErrorCls : inputCls} ${DATE_TIME_ICON_FIX}`}
          />
        </InterviewField>
      </div>

      <InterviewField label="Interview Type" icon={<Video size={11} />}>
        <InterviewTypeToggle
          value={form.type}
          onChange={(val) => setForm((p) => ({ ...p, type: val }))}
        />
      </InterviewField>

      <InterviewField
        label={form.type === "online" ? "Meeting link" : "Address / Room"}
        icon={
          form.type === "online" ? <Link2 size={11} /> : <MapPin size={11} />
        }
        hint={
          form.type === "online"
            ? "Zoom, Google Meet, Microsoft Teams, dll."
            : "Floor, building, or specific room"
        }>
        <input
          value={form.location}
          onChange={set("location")}
          placeholder={
            form.type === "online"
              ? "https://meet.google.com/xxx-xxxx-xxx"
              : "Meeting Room, 3rd Floor, Building A"
          }
          className={inputCls}
        />
      </InterviewField>

      <InterviewField
        label="Interviewer"
        icon={<User size={11} />}
        hint="Optional — name of the assigned interviewer">
        <input
          value={form.interviewer}
          onChange={set("interviewer")}
          placeholder="Interviewer name..."
          className={inputCls}
        />
      </InterviewField>

      <InterviewSection label="Notes" icon={<FileText size={12} />} />

      <InterviewField
        label="Notes"
        icon={<FileText size={11} />}
        hint="Optional — preparation, topics, and things to bring">
        <RichTextEditor
          value={form.notes}
          onChange={(html) =>
            setForm((p) => ({ ...p, notes: html }))
          }
          placeholder="Preparation to bring, topics to be discussed, etc..."
          minHeight={70}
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
          onClick={onSubmit}
          disabled={loading || candidates.length === 0}
          className="flex-1 py-[10px] rounded-full bg-violet hover:bg-violet text-onpri text-[0.82rem] font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer">
          {loading && <Loader2 size={14} className="animate-spin" />}
          {loading ? "Saving..." : "Create Interview"}
        </button>
      </div>
    </InterviewModalShell>
  );
}