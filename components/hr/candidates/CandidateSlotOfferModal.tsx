"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CalendarClock, Loader2, Plus, X } from "lucide-react";
import { apiFetch } from "@/lib/api";

// HR proposes several time slots; the candidate picks one and the interview is scheduled automatically.
export function CandidateSlotOfferModal({
  applicationId,
  candidateName,
  token,
  onClose,
}: {
  applicationId: string;
  candidateName: string;
  token: string;
  onClose: () => void;
}) {
  const [slots, setSlots] = useState<string[]>(["", ""]);
  const [duration, setDuration] = useState(60);
  const [type, setType] = useState<"online" | "onsite">("online");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);

  const filled = slots.filter(Boolean);

  const submit = async () => {
    setBusy(true);
    try {
      await apiFetch("/api/slot-offers", token, {
        method: "POST",
        body: JSON.stringify({
          application_id: applicationId,
          // datetime-local has no timezone: the browser's local time is converted to an exact instant here.
          slots: filled.map((s) => new Date(s).toISOString()),
          duration_minutes: duration,
          type,
          location: location.trim() || null,
          notes: notes.trim() || null,
        }),
      });
      toast.success(`Time slots sent to ${candidateName}`);
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send the time slots");
    } finally {
      setBusy(false);
    }
  };

  const input = "w-full rounded-[9px] bg-soft border border-rule px-3 py-2 text-[0.82rem] text-ink outline-none focus:border-violet/40";

  return (
    <div data-sheet className="fixed inset-0 z-[320] flex items-center justify-center bg-ink/50 backdrop-blur-[4px] p-4" role="dialog" aria-modal="true" aria-label="Offer interview time slots">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-[460px] max-h-[90dvh] overflow-y-auto rounded-[20px] border border-rule bg-canvas p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 font-semibold text-ink text-[0.95rem]">
            <CalendarClock size={16} className="text-violet" /> Let {candidateName} pick a time
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-nav hover:text-ink">
            <X size={16} />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <div className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-nav mb-1.5">Time slots (up to 5)</div>
            <div className="flex flex-col gap-2">
              {slots.map((s, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="datetime-local"
                    value={s}
                    aria-label={`Slot ${i + 1}`}
                    onChange={(e) => setSlots((prev) => prev.map((x, j) => (j === i ? e.target.value : x)))}
                    className={input}
                  />
                  {slots.length > 1 && (
                    <button type="button" onClick={() => setSlots((prev) => prev.filter((_, j) => j !== i))} aria-label={`Remove slot ${i + 1}`} className="text-nav hover:text-ink px-1">
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {slots.length < 5 && (
              <button type="button" onClick={() => setSlots((p) => [...p, ""])} className="mt-2 inline-flex items-center gap-1 text-[0.75rem] font-semibold text-violet">
                <Plus size={12} /> Add another slot
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-nav">
              Duration
              <select value={duration} onChange={(e) => setDuration(Number(e.target.value))} className={`${input} mt-1.5`}>
                {[30, 45, 60, 90, 120].map((d) => (
                  <option key={d} value={d}>{d} min</option>
                ))}
              </select>
            </label>
            <label className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-nav">
              Type
              <select value={type} onChange={(e) => setType(e.target.value as "online" | "onsite")} className={`${input} mt-1.5`}>
                <option value="online">Online</option>
                <option value="onsite">On-site</option>
              </select>
            </label>
          </div>

          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder={type === "online" ? "Meeting link (optional)" : "Address (optional)"} aria-label="Location" className={input} />
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Notes for the candidate (optional)" aria-label="Notes" className={`${input} resize-none`} />
        </div>

        <div className="flex justify-end gap-2 mt-5">
          <button type="button" onClick={onClose} className="px-4 py-2 text-[0.8rem] text-nav hover:text-ink">Cancel</button>
          <button
            type="button"
            onClick={submit}
            disabled={busy || filled.length === 0}
            className="inline-flex items-center gap-2 rounded-full bg-violet text-onpri px-5 py-2 text-[0.8rem] font-semibold disabled:opacity-50">
            {busy && <Loader2 size={13} className="animate-spin" />} Send {filled.length || ""} slot{filled.length === 1 ? "" : "s"}
          </button>
        </div>
      </div>
    </div>
  );
}
