"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Mail, RotateCcw } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { ToastType } from "@/types/main/profile";

type TType = "offer" | "rejection" | "onboarding";
type Saved = { type: TType; subject: string; body: string };

const TYPES: { id: TType; label: string; hint: string }[] = [
  { id: "offer", label: "Offer", hint: "Sent with the offer letter PDF" },
  { id: "rejection", label: "Rejection", hint: "Sent after a rejection" },
  { id: "onboarding", label: "Onboarding", hint: "Sent with the Day-1 info sheet" },
];

const SAMPLE: Record<string, string> = {
  candidate_name: "Sari Putri",
  job_title: "Backend Developer",
  company_name: "Acme Studio",
  salary: "IDR 15,000,000",
  start_date: "1 February 2027",
  expires_at: "15 January 2027",
  accept_url: "https://…/accept",
  decline_url: "https://…/decline",
  notes: "Welcome to the team!",
  feedback: "We were impressed by your portfolio.",
};

// Company-defined wording for the three transactional emails. The built-in design is used until a template
// is saved; PDF attachments are always kept.
export function EmailTemplatesCard({ token, addToast }: { token: string; addToast: (t: ToastType, m: string) => void }) {
  const [type, setType] = useState<TType>("offer");
  const [saved, setSaved] = useState<Saved[]>([]);
  const [placeholders, setPlaceholders] = useState<Record<string, string[]>>({});
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  const load = useCallback(async () => {
    try {
      const r = (await apiFetch("/api/email-templates", token)) as { templates: Saved[]; placeholders: Record<string, string[]> };
      setSaved(r.templates);
      setPlaceholders(r.placeholders);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  const current = saved.find((t) => t.type === type);
  useEffect(() => {
    setSubject(current?.subject ?? "");
    setBody(current?.body ?? "");
  }, [type, current?.subject, current?.body]);

  const insert = (key: string) => {
    const el = bodyRef.current;
    const token = `{{${key}}}`;
    if (!el) return setBody((b) => b + token);
    const start = el.selectionStart ?? body.length;
    const end = el.selectionEnd ?? body.length;
    setBody(body.slice(0, start) + token + body.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + token.length, start + token.length);
    });
  };

  const save = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/email-templates/${type}`, token, { method: "PUT", body: JSON.stringify({ subject, body }) });
      addToast("success", "Template saved");
      await load();
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Could not save the template");
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/email-templates/${type}`, token, { method: "DELETE" });
      addToast("success", "Back to the default design");
      await load();
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Could not reset the template");
    } finally {
      setBusy(false);
    }
  };

  const preview = (s: string) => s.replace(/{{\s*([a-z_]+)\s*}}/g, (_, k: string) => SAMPLE[k] ?? "");
  const field = "w-full rounded-[9px] bg-soft border border-rule px-3 py-2 text-[0.82rem] text-ink outline-none focus:border-violet/40";

  return (
    <div className="mt-8 rounded-[12px] border border-rule p-5">
      <div className="flex items-center gap-2 mb-1">
        <Mail size={15} className="text-violet" />
        <h3 className="text-[0.9rem] font-semibold text-secondary-ink">Email templates</h3>
      </div>
      <p className="text-nav text-[0.78rem] mb-4">Write your own wording. Until you save a template, the built-in design is used.</p>

      <div role="tablist" aria-label="Template type" className="flex gap-1 mb-4">
        {TYPES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={type === t.id}
            onClick={() => setType(t.id)}
            className={`rounded-full px-4 py-1.5 text-[0.78rem] font-semibold border transition-colors ${type === t.id ? "bg-violet text-onpri border-violet" : "border-rule text-nav hover:text-ink"}`}>
            {t.label}
            {saved.some((s) => s.type === t.id) && <span className="ml-1.5 text-[0.6rem]">●</span>}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader2 size={14} className="animate-spin text-violet" />
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-[0.72rem] text-nav">{TYPES.find((t) => t.id === type)?.hint} · {current ? "custom template active" : "using default design"}</p>
          <input value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={200} placeholder="Subject, e.g. Job offer — {{job_title}}" aria-label="Subject" className={field} />
          <textarea ref={bodyRef} value={body} onChange={(e) => setBody(e.target.value)} rows={8} maxLength={5000} placeholder={"Hi {{candidate_name}},\n\n…"} aria-label="Body" className={`${field} resize-y`} />
          <div className="flex flex-wrap gap-1.5" aria-label="Insert placeholder">
            {(placeholders[type] ?? []).map((k) => (
              <button key={k} type="button" onClick={() => insert(k)} className="rounded-full border border-rule px-2.5 py-[3px] text-[0.7rem] text-nav hover:text-ink hover:border-violet/40">
                {`{{${k}}}`}
              </button>
            ))}
          </div>

          {(subject || body) && (
            <div className="rounded-[10px] border border-rule bg-canvas p-3">
              <div className="text-[0.68rem] font-bold uppercase tracking-[0.08em] text-nav mb-1">Preview (sample data)</div>
              <div className="text-[0.8rem] font-semibold text-ink">{preview(subject)}</div>
              <div className="mt-1.5 text-[0.78rem] text-ink whitespace-pre-wrap">{preview(body)}</div>
            </div>
          )}

          <div className="flex justify-end gap-2">
            {current && (
              <button type="button" onClick={reset} disabled={busy} className="inline-flex items-center gap-1.5 px-3 py-2 text-[0.78rem] text-nav hover:text-ink disabled:opacity-50">
                <RotateCcw size={12} /> Use default
              </button>
            )}
            <button type="button" onClick={save} disabled={busy || !subject.trim() || !body.trim()} className="inline-flex items-center gap-2 rounded-full bg-violet text-onpri px-5 py-2 text-[0.8rem] font-semibold disabled:opacity-40">
              {busy && <Loader2 size={13} className="animate-spin" />} Save template
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
