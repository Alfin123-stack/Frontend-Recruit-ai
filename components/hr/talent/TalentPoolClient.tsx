"use client";

import { useEffect, useState } from "react";
import { FileText, Loader2, Search, Sparkles, Tag } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { apiFetch } from "@/lib/api";
import { openCv } from "@/lib/cvUrl";
import { STATUS_MAP } from "@/constants/shared";

type Item = {
  id: string;
  candidate_name: string;
  candidate_email: string | null;
  job_title: string;
  status: string;
  created_at: string;
  resume_score: number;
  matching_score: number;
  extracted_skills: Array<string | { name?: string }>;
  tags: string[];
  relevance: number | null;
};
type Result = { items: Item[]; mode: "none" | "browse" | "keyword" | "semantic+keyword" };

const MODE_LABEL: Record<string, string> = {
  keyword: "Keyword match",
  "semantic+keyword": "Meaning + keyword match",
};

const skillName = (s: string | { name?: string }) => (typeof s === "string" ? s : (s.name ?? ""));

// Every applicant across all openings and statuses, searchable again later ("who applied last quarter that
// knows Python and SQL?"). Search by meaning works when embeddings are enabled on the backend.
export function TalentPoolClient() {
  const { token } = useDashboard();
  const [q, setQ] = useState("");
  const [debouncedQ, setDebouncedQ] = useState("");
  const [tag, setTag] = useState("");
  // Results are stored with the query they belong to: "loading" is derived (no synchronous setState in the effect).
  const [state, setState] = useState<{ key: string; result: Result | null; error: string } | null>(null);
  const queryKey = `${debouncedQ}|${tag}`;
  const loading = !state || state.key !== queryKey;
  const data = state?.result ?? null;
  const error = state?.error ?? "";

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q.trim()), 350);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    const params = new URLSearchParams({ limit: "60" });
    if (debouncedQ) params.set("q", debouncedQ);
    if (tag) params.set("tag", tag.toLowerCase());
    apiFetch(`/api/talent-pool?${params}`, token)
      .then((r: Result) => !cancelled && setState({ key: queryKey, result: r, error: "" }))
      .catch(
        (e: unknown) =>
          !cancelled &&
          setState({ key: queryKey, result: null, error: e instanceof Error ? e.message : "Search failed" }),
      );
    return () => {
      cancelled = true;
    };
  }, [token, debouncedQ, tag, queryKey]);

  const allTags = [...new Set((data?.items ?? []).flatMap((i) => i.tags))].sort();

  return (
    <div className="px-4 sm:px-6 py-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-[8px] flex items-center justify-center bg-[rgba(14,92,82,0.12)] border border-rule">
          <Sparkles size={15} className="text-violet" />
        </div>
        <div>
          <h1 className="font-semibold text-ink text-[16px] leading-tight">Talent Pool</h1>
          <p className="text-[12px] text-nav mt-[3px]">Everyone who applied to your openings — search, tag and revisit.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <label className="relative flex-1 max-w-[560px]">
          <span className="sr-only">Search the talent pool</span>
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-nav" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. backend engineer with PostgreSQL experience"
            className="w-full rounded-[10px] bg-soft border border-rule pl-9 pr-3 py-2.5 text-[13px] text-ink outline-none focus:border-violet/40"
          />
        </label>
        <label className="sm:w-[200px]">
          <span className="sr-only">Filter by tag</span>
          <input
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            list="talent-tags"
            placeholder="Filter by tag"
            className="w-full rounded-[10px] bg-soft border border-rule px-3 py-2.5 text-[13px] text-ink outline-none focus:border-violet/40"
          />
          <datalist id="talent-tags">
            {allTags.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </label>
      </div>

      {data && debouncedQ && MODE_LABEL[data.mode] && (
        <p className="text-[11.5px] text-nav mb-3">
          {MODE_LABEL[data.mode]} · results are ranked by relevance and are a starting point, not a verdict.
        </p>
      )}

      {error && <p role="alert" className="text-[13px] text-[var(--c-bad)] mb-3">{error}</p>}

      {loading && !data ? (
        <Loader2 size={20} className="animate-spin text-violet" />
      ) : (
        <ul className="grid gap-3 list-none p-0 m-0" aria-busy={loading}>
          {(data?.items ?? []).map((i) => {
            const status = STATUS_MAP[i.status as keyof typeof STATUS_MAP];
            return (
              <li key={i.id} className="rounded-[14px] border border-rule bg-canvas p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold text-ink text-[14px] truncate">{i.candidate_name}</div>
                    <div className="text-[12px] text-nav truncate">
                      {i.job_title} · applied {new Date(i.created_at).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-[12px]">
                    {i.relevance !== null && <span className="rounded-full bg-violet/10 px-2.5 py-1 font-semibold text-ink">{i.relevance}% match</span>}
                    <span className="text-nav">{status?.label ?? i.status}</span>
                    <span className="text-nav" title="AI suggestion score">AI {i.resume_score}</span>
                    <button
                      type="button"
                      onClick={() => void openCv(i.id)}
                      className="inline-flex items-center gap-1 font-semibold text-violet hover:underline">
                      <FileText size={12} /> CV
                    </button>
                  </div>
                </div>
                {i.extracted_skills.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {i.extracted_skills.slice(0, 8).map((s, idx) => (
                      <span key={idx} className="rounded-[6px] border border-rule px-2 py-[2px] text-[11px] text-ink">{skillName(s)}</span>
                    ))}
                  </div>
                )}
                {i.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <Tag size={11} className="text-nav" />
                    {i.tags.map((t) => (
                      <button key={t} type="button" onClick={() => setTag(t)} className="rounded-full bg-violet/10 border border-violet/20 px-2.5 py-[2px] text-[11px] text-ink">
                        {t}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
          {data && data.items.length === 0 && (
            <li className="py-16 text-center text-[13px] text-nav">
              {debouncedQ || tag ? "No applicants match this search." : "No applicants yet."}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
