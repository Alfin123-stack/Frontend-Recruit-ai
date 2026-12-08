"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, CalendarClock, History, Loader2, NotebookPen, RefreshCw, Sparkles, Tag, Trash2, X } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { apiFetch } from "@/lib/api";
import type { CandidateRaw } from "@/types/candidates";
import { CandidateSlotOfferModal } from "./CandidateSlotOfferModal";

type Breakdown = {
  score?: number;
  matched?: string[];
  missing?: string[];
  explanation?: string[];
  method?: string;
};
type AnalysisRow = {
  injection_flagged?: boolean;
  match_breakdown?: Breakdown | null;
  ai_meta?: { provider?: string; model?: string; promptVersion?: string } | null;
};
type Note = { id: string; body: string; author_name: string | null; created_at: string };
type OpenOffer = { id: string; application_id: string; status: string; slots: string[] };
type Hist = { id: string; from_status: string | null; to_status: string; reason: string | null; created_at: string };

const label = "flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] uppercase text-nav mb-2";
const fmt = (d: string) => new Date(d).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

// Everything an HR user needs to judge the AI suggestion and collaborate: reasons behind the score,
// injection warning, tags, internal notes, status history and self-scheduling.
export function CandidateInsightsPanel({ candidate }: { candidate: CandidateRaw }) {
  const { token } = useDashboard();
  const id = candidate.id;

  const [analysis, setAnalysis] = useState<AnalysisRow | null | undefined>(undefined);
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [history, setHistory] = useState<Hist[] | null>(null);
  const [tags, setTags] = useState<string[]>(candidate.tags ?? []);
  const [tagInput, setTagInput] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [showSlots, setShowSlots] = useState(false);
  const [openOffer, setOpenOffer] = useState<OpenOffer | null>(null);

  const load = useCallback(async () => {
    const [a, n, h, o] = await Promise.allSettled([
      apiFetch(`/api/applications/${id}/analysis`, token),
      apiFetch(`/api/applications/${id}/notes`, token),
      apiFetch(`/api/applications/${id}/history`, token),
      apiFetch("/api/slot-offers/company", token),
    ]);
    setOpenOffer(
      o.status === "fulfilled"
        ? ((o.value as OpenOffer[]).find((x) => x.application_id === id && x.status === "open") ?? null)
        : null,
    );
    setAnalysis(a.status === "fulfilled" ? (a.value as AnalysisRow) : null);
    setNotes(n.status === "fulfilled" ? (n.value as Note[]) : []);
    setHistory(h.status === "fulfilled" ? (h.value as Hist[]) : []);
  }, [id, token]);

  useEffect(() => {
    void load();
  }, [load]);

  const saveTags = async (next: string[]) => {
    const prev = tags;
    setTags(next);
    try {
      const res = (await apiFetch(`/api/applications/${id}/tags`, token, { method: "PUT", body: JSON.stringify({ tags: next }) })) as { tags: string[] };
      setTags(res.tags);
    } catch (err) {
      setTags(prev);
      toast.error(err instanceof Error ? err.message : "Could not save tags");
    }
  };

  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    setTagInput("");
    if (t && !tags.includes(t) && tags.length < 10) void saveTags([...tags, t]);
  };

  const addNote = async () => {
    if (!noteInput.trim()) return;
    setBusy(true);
    try {
      await apiFetch(`/api/applications/${id}/notes`, token, { method: "POST", body: JSON.stringify({ body: noteInput.trim() }) });
      setNoteInput("");
      setNotes((await apiFetch(`/api/applications/${id}/notes`, token)) as Note[]);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save the note");
    } finally {
      setBusy(false);
    }
  };

  const removeNote = async (noteId: string) => {
    try {
      await apiFetch(`/api/applications/${id}/notes/${noteId}`, token, { method: "DELETE" });
      setNotes((prev) => (prev ?? []).filter((n) => n.id !== noteId));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete the note");
    }
  };

  const reanalyze = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/applications/${id}/reanalyze`, token, { method: "POST" });
      toast.success("Analysis updated — reopen the list to see new scores");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setBusy(false);
    }
  };

  const cancelOffer = async () => {
    if (!openOffer) return;
    try {
      await apiFetch(`/api/slot-offers/${openOffer.id}`, token, { method: "DELETE" });
      setOpenOffer(null);
      toast.success("Time slot offer cancelled");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not cancel the offer");
    }
  };

  const bd = analysis?.match_breakdown;
  const canOfferSlots = candidate.status === "shortlisted" || candidate.status === "interview";

  return (
    <div className="space-y-5">
      {showSlots && (
        <CandidateSlotOfferModal
          applicationId={id}
          candidateName={candidate.name}
          token={token}
          onClose={() => {
            setShowSlots(false);
            void load();
          }}
        />
      )}

      {/* ── AI suggestion: reasons ── */}
      <div>
        <div className={label}>
          <Sparkles size={11} /> Why this AI suggestion
        </div>
        {analysis === undefined ? (
          <Loader2 size={14} className="animate-spin text-violet" />
        ) : analysis === null ? (
          <div className="flex items-center justify-between gap-3 text-[12px] text-nav">
            <span>No AI analysis stored for this application yet.</span>
            <button type="button" onClick={reanalyze} disabled={busy} className="inline-flex items-center gap-1.5 font-semibold text-violet disabled:opacity-50">
              <RefreshCw size={11} /> Run analysis
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {analysis.injection_flagged && (
              <div className="flex items-start gap-2 rounded-[10px] border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-3 py-2 text-[12px] text-ink">
                <AlertTriangle size={14} className="mt-[1px] flex-shrink-0 text-[#f59e0b]" />
                <span>
                  This CV contains unusual patterns (for example text aimed at AI tools). Treat the scores with caution and read the CV yourself.
                </span>
              </div>
            )}
            {bd?.explanation?.length ? (
              <ul className="list-disc pl-4 space-y-1 text-[12px] text-ink">
                {bd.explanation.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            ) : (
              <p className="text-[12px] text-nav">No score breakdown was stored for this application.</p>
            )}
            {(bd?.matched?.length || bd?.missing?.length) ? (
              <div className="flex flex-wrap gap-1.5">
                {bd?.matched?.map((s) => (
                  <span key={`m-${s}`} className="rounded-[6px] px-2 py-[3px] text-[11px] text-ink bg-[var(--c-pri)]/10 border border-[var(--c-pri)]/25">✓ {s}</span>
                ))}
                {bd?.missing?.map((s) => (
                  <span key={`x-${s}`} className="rounded-[6px] px-2 py-[3px] text-[11px] text-nav border border-rule">✗ {s}</span>
                ))}
              </div>
            ) : null}
            {analysis.ai_meta?.model && (
              <p className="text-[10.5px] text-nav">
                {analysis.ai_meta.provider}/{analysis.ai_meta.model} · {analysis.ai_meta.promptVersion} · suggestion only, not a decision
              </p>
            )}
          </div>
        )}
      </div>

      {/* ── Tags ── */}
      <div>
        <div className={label}>
          <Tag size={11} /> Tags
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {tags.map((t) => (
            <span key={t} className="inline-flex items-center gap-1 rounded-full bg-violet/10 border border-violet/20 px-2.5 py-[3px] text-[11.5px] text-ink">
              {t}
              <button type="button" aria-label={`Remove tag ${t}`} onClick={() => saveTags(tags.filter((x) => x !== t))} className="text-nav hover:text-ink">
                <X size={10} />
              </button>
            </span>
          ))}
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTag();
              }
            }}
            maxLength={30}
            placeholder="Add tag + Enter"
            aria-label="Add tag"
            className="min-w-[120px] flex-1 rounded-[8px] bg-soft border border-rule px-2.5 py-1 text-[12px] outline-none"
          />
        </div>
      </div>

      {/* ── Self-scheduling ── */}
      {canOfferSlots && openOffer && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-rule px-3 py-2 text-[12px]">
          <span className="text-ink">
            Waiting for the candidate to pick a time ({openOffer.slots.length} option{openOffer.slots.length === 1 ? "" : "s"} offered).
          </span>
          <button type="button" onClick={cancelOffer} className="font-semibold text-[var(--c-bad)] hover:underline">
            Cancel offer
          </button>
        </div>
      )}
      {canOfferSlots && !openOffer && (
        <button
          type="button"
          onClick={() => setShowSlots(true)}
          className="inline-flex items-center gap-2 rounded-full border border-rule px-4 py-2 text-[12px] font-semibold text-ink hover:border-violet/40 transition-colors">
          <CalendarClock size={13} className="text-violet" /> Let the candidate pick a time
        </button>
      )}

      {/* ── Internal notes ── */}
      <div>
        <div className={label}>
          <NotebookPen size={11} /> Internal notes <span className="normal-case font-normal">(not visible to the candidate)</span>
        </div>
        <div className="flex gap-2 mb-2">
          <textarea
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            rows={2}
            maxLength={2000}
            placeholder="Write a note for your team…"
            aria-label="New internal note"
            className="flex-1 resize-none rounded-[9px] bg-soft border border-rule px-3 py-2 text-[12.5px] outline-none"
          />
          <button type="button" onClick={addNote} disabled={busy || !noteInput.trim()} className="self-end rounded-full bg-violet text-onpri px-4 py-1.5 text-[12px] font-semibold disabled:opacity-40">
            Add
          </button>
        </div>
        <ul className="space-y-2 list-none p-0 m-0">
          {(notes ?? []).map((n) => (
            <li key={n.id} className="rounded-[10px] border border-rule px-3 py-2">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[12.5px] text-ink whitespace-pre-wrap">{n.body}</p>
                <button type="button" aria-label="Delete note" onClick={() => removeNote(n.id)} className="text-nav hover:text-[var(--c-bad)] flex-shrink-0">
                  <Trash2 size={12} />
                </button>
              </div>
              <div className="mt-1 text-[10.5px] text-nav">
                {n.author_name ?? "Team member"} · {fmt(n.created_at)}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ── History ── */}
      {history && history.length > 0 && (
        <div>
          <div className={label}>
            <History size={11} /> Status history
          </div>
          <ol className="space-y-1.5 list-none p-0 m-0">
            {history.map((h) => (
              <li key={h.id} className="text-[12px] text-ink">
                <span className="font-semibold">{h.from_status ? `${h.from_status} → ` : ""}{h.to_status}</span>
                <span className="text-nav"> · {fmt(h.created_at)}</span>
                {h.reason && <div className="text-[11px] text-nav">{h.reason}</div>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
