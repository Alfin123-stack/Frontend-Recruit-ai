import { useState } from "react";
import { toast } from "sonner";
import { AnyInputEvent } from "@/types/hr/interviews";
import { apiFetch } from "@/lib/api";

export function useInterviewSchedule({
  token,
  onDone,
}: {
  token: string;
  onDone: () => void;
}) {
  const [form, setForm] = useState({
    application_id: "",
    date: "",
    time: "",
    type: "online",
    location: "",
    notes: "",
    round: "First Interview",
    duration: "60",
    interviewer: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const set = (key: string) => (e: AnyInputEvent) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
    setErrors((p) => ({ ...p, [key]: "" }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.application_id)
      errs.application_id = "Select a candidate first";
    if (!form.date) errs.date = "Date is required";
    if (!form.time) errs.time = "Time is required";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      toast.error("Please select a candidate, date, and time first");
      return;
    }
    setLoading(true);
    try {
      const scheduled_at = new Date(
        `${form.date}T${form.time}:00`,
      ).toISOString();
      await apiFetch("/api/interviews", token, {
        method: "POST",
        body: JSON.stringify({
          application_id: form.application_id,
          scheduled_at,
          type: form.type,
          location: form.location || null,
          notes: form.notes || null,
          round: form.round,
          duration_minutes: parseInt(form.duration),
          interviewer_name: form.interviewer || null,
        }),
      });

      // ADDED: also change the candidate status to "interview" once the
      // interview is scheduled successfully. Fire-and-forget via a separate
      // try/catch — if this fails, the interview itself is already created
      // (the POST above succeeded), so it must not make the whole submit
      // count as failed / show an error toast to HR. Just log it to the console.
      //
      // FIX: skipStatusNotification: true added — the POST /api/interviews
      // above ALREADY sends its own "Interview Scheduled 📅" notification
      // (with date/time/type, see interviewController.js).
      // Without this flag, the PUT /status below would send a SECOND notification
      // for the same event (notifMap.interview in
      // applicationController.js) — the candidate would get 2 notifications for 1 HR
      // action. The "interview" status is still saved as usual; only the
      // generic notification is skipped.
      try {
        await apiFetch(
          `/api/applications/${form.application_id}/status`,
          token,
          {
            method: "PUT",
            body: JSON.stringify({
              status: "interview",
              skipStatusNotification: true,
            }),
          },
        );
      } catch (statusErr) {
        console.error(
          "[useInterviewSchedule] failed to update status to 'interview':",
          statusErr,
        );
        // Do not fail silently: the interview exists but the pipeline status is out of sync.
        toast.warning("Interview scheduled, but the candidate status could not be updated", {
          description: statusErr instanceof Error ? statusErr.message : undefined,
        });
      }

      toast.success("Interview scheduled successfully");
      onDone();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setErrors({ submit: message });
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { form, errors, loading, set, setForm, handleSubmit };
}