"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";

import { useDashboard } from "@/context/DashboardContext";

import type {
  CandidateRaw,
  CandidateStatus,
  JobMeta,
} from "@/types/candidates";
import { JOB_COLORS } from "@/constants/candidates";
import { isToday } from "@/lib/helpers/candidate/dashboard";
import { Application } from "@/types/hr/dashboard";
import { apiFetch, apiFetchWithMeta } from "@/lib/api";
import { getColor, getInitials } from "@/lib/utils";

// ── Derive the display status from 2 backend columns (`status` +
// `offer_status`), not just copy the raw `status` like before. ──
//
// IMPORTANT: "accepted" is deliberately NEVER returned here.
// Reason: in updateOfferStatus (applicationController.js), once
// offer_status is set to "accepted", `status` is immediately set to "hired" in the
// same row — there's no time gap in which a candidate is "accepted but not yet
// hired" to be read from the data. So once the backend status is already
// "hired", we stop there; there's no need (and no way) to distinguish
// further into "accepted".
function deriveDisplayStatus(a: Application): CandidateStatus {
  // hired & rejected are final statuses — offer_status is no longer relevant
  // once we get here.
  if (a.status === "hired" || a.status === "rejected") {
    return a.status;
  }

  if (a.offer_status === "declined") return "declined";

  if (a.offer_status === "pending") {
    const isExpired =
      !!a.offer_expires_at && new Date(a.offer_expires_at) < new Date();
    return isExpired ? "expired" : "offered";
  }

  // applied | review | shortlisted | offered (no offer_status at all
  // yet, e.g. just manually moved to "offered" but the link hasn't been sent).
  return a.status as CandidateStatus;
}

const PAGE_SIZE = 200;

function mapApplication(a: Application, i: number): CandidateRaw {
  return {
    id: a.id,
    name: a.candidate_name ?? "Candidates",
    avatar: getInitials(a.candidate_name ?? "KD"),
    job: a.job_title ?? "-",
    jobId: a.job_id ?? "",
    resumeScore: a.resume_score ?? 0,
    matchScore: a.matching_score ?? 0,
    skills: (a.extracted_skills ?? [])
      .slice(0, 6)
      .map((s) => (typeof s === "string" ? s : (s.name ?? ""))),
    status: deriveDisplayStatus(a),
    onboarding_sent: a.onboarding_sent ?? false,
    appliedDate: new Date(a.created_at).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    created_at: a.created_at,
    color: getColor(i),
    cv_url: a.cv_url ?? null,
    tags: a.tags ?? [],
    email: a.candidate_email ?? "",
    phone: a.candidate_phone ?? "",
    location: a.location ?? "Jakarta",
  };
}

export type BulkResult = {
  succeeded: number;
  failed: number;
  results: { id: string; ok: boolean; error?: string }[];
};

export function useCandidatesData() {
  const { token } = useDashboard();
  const [candidates, setCandidates] = useState<CandidateRaw[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!token) return;
    apiFetchWithMeta<Application[]>(`/api/applications/hr?limit=${PAGE_SIZE}&offset=0`, token)
      .then(({ data, total: t }) => {
        setCandidates(data.map(mapApplication));
        setTotal(t ?? data.length);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [token]);

  // Pagination: the API returns pages (default 500, here 200); "Load more" appends the next page.
  const loadMore = useCallback(async () => {
    if (!token || loadingMore) return;
    setLoadingMore(true);
    try {
      const { data, total: t } = await apiFetchWithMeta<Application[]>(
        `/api/applications/hr?limit=${PAGE_SIZE}&offset=${candidates.length}`,
        token,
      );
      setCandidates((prev) => {
        const seen = new Set(prev.map((c) => c.id));
        return [...prev, ...data.filter((a) => !seen.has(a.id)).map((a, i) => mapApplication(a, prev.length + i))];
      });
      if (t !== null) setTotal(t);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not load more candidates");
    } finally {
      setLoadingMore(false);
    }
  }, [token, loadingMore, candidates.length]);

  // Optimistic update that ROLLS BACK when the server refuses (e.g. an invalid transition) and says why.
  // Before, a refused change stayed on screen while the database kept the old status.
  const updateStatus = async (
    applicationId: string,
    status: CandidateStatus,
  ) => {
    const previous = candidates.find((c) => c.id === applicationId)?.status;
    setCandidates((prev) =>
      prev.map((c) => (c.id === applicationId ? { ...c, status } : c)),
    );
    try {
      await apiFetch(`/api/applications/${applicationId}/status`, token, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
    } catch (err) {
      if (previous) {
        setCandidates((prev) =>
          prev.map((c) => (c.id === applicationId ? { ...c, status: previous } : c)),
        );
      }
      toast.error(err instanceof Error ? err.message : "Could not change the status");
    }
  };

  // Bulk status change (early stages only). Every item still goes through the server-side state machine.
  const bulkUpdateStatus = async (
    ids: string[],
    status: "review" | "shortlisted" | "rejected" | "applied",
  ): Promise<BulkResult> => {
    const res = (await apiFetch("/api/applications/bulk-status", token, {
      method: "POST",
      body: JSON.stringify({ ids, status, skipStatusNotification: false }),
    })) as BulkResult;
    const okIds = new Set(res.results.filter((r) => r.ok).map((r) => r.id));
    setCandidates((prev) => prev.map((c) => (okIds.has(c.id) ? { ...c, status } : c)));
    return res;
  };

  const jobMetas: JobMeta[] = [...new Set(candidates.map((c) => c.job))]
    .sort()
    .map((job, i) => {
      const jobCandidates = candidates.filter((c) => c.job === job);
      return {
        key: job,
        label: job,
        color: JOB_COLORS[i % JOB_COLORS.length],
        count: jobCandidates.length,
        todayCount: jobCandidates.filter((c) => isToday(c.created_at)).length,
      };
    });

  const getJobColor = (job: string): string =>
    jobMetas.find((j) => j.key === job)?.color ?? "#5C6B67";

  return {
    candidates,
    loading,
    loadingMore,
    total,
    loadMore,
    jobMetas,
    getJobColor,
    updateStatus,
    bulkUpdateStatus,
  };
}
