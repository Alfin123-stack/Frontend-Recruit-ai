"use client";

import { toast } from "sonner";
import { useState, useMemo } from "react";
import { m as motion } from "framer-motion";
import { Building2, LayoutDashboard } from "lucide-react";
import { StatCards } from "./DashboardStatCards";
import { AIInsightPanel } from "./DashboardAIInsightPanel";
import dynamic from "next/dynamic";

const AnalyticsSection = dynamic(
  () => import("./DashboardAnalyticsSection").then((m) => m.AnalyticsSection),
  { loading: () => <div className="min-h-[420px] rounded-[14px] bg-ink/[0.03]" aria-busy="true" /> },
);
import { DashboardSidebar } from "./DashboardSidebar";
// FIX: this component's export name was renamed to DashboardCandidateRanking
// when it was split out of the old CandidateRanking.tsx — the old `CandidateRanking` import
// broke the build ("Export CandidateRanking doesn't exist in target module").
import { DashboardCandidateRanking } from "./DashboardCandidateRanking";

import {
  Interview,
  JobGroup,
  CompanyInfo,
  CandidateUI,
} from "@/types/hr/dashboard";
import type { CandidateStatus } from "@/types/candidates";
import { PALETTE_COLORS } from "@/constants/shared";
import { useDashboard } from "@/context/DashboardContext";
import { apiFetch } from "@/lib/api";

interface DashboardClientProps {
  initialCandidates: CandidateUI[];
  initialInterviews: Interview[];
  company: CompanyInfo | null;
}

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}>
      {children}
    </motion.div>
  );
}

export function DashboardClient({
  initialCandidates,
  initialInterviews,
  company,
}: DashboardClientProps) {
  const { token } = useDashboard();
  const [candidates, setCandidates] =
    useState<CandidateUI[]>(initialCandidates);
  const [interviews] = useState<Interview[]>(initialInterviews);

  // FIX: the `status` parameter used to be `string` — that caused the error
  // "Type 'string' is not assignable to type 'CandidateStatus'" when the
  // spread `{ ...c, status }` went into setCandidates, because CandidateUI.status
  // is now typed CandidateStatus (not a free-form string). Tightened to
  // CandidateStatus, in sync with the updateStatus signature in
  // useCandidatesData.ts and the onStatusChange prop passed down to
  // DashboardCandidateRanking below.
  const updateStatus = async (id: string, status: CandidateStatus) => {
    // Save the old status to roll back if the backend request fails
    const prevCandidates = candidates;

    // Optimistic update in the UI
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c)),
    );

    try {
      await apiFetch(`/api/applications/${id}/status`, token, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
    } catch (err) {
      console.error("Failed to update candidate status:", err);
      // Roll back to the previous status because the backend update failed
      setCandidates(prevCandidates);
      // Tell the user why (e.g. the server refused an invalid status transition) instead of failing silently.
      toast.error(err instanceof Error ? err.message : "Could not change the status");
    }
  };

  const total = candidates.length;
  const shortlisted = candidates.filter(
    (c) => c.status === "shortlisted",
  ).length;
  const inReview = candidates.filter((c) => c.status === "review").length;
  const totalInterviews = interviews.length;
  const totalHired = candidates.filter((c) => c.status === "hired").length;
  const totalRejected = candidates.filter(
    (c) => c.status === "rejected",
  ).length;
  const uniqueJobs = [...new Set(candidates.map((c) => c.job))].sort();

  const jobGroups: JobGroup[] = useMemo(
    () =>
      uniqueJobs.map((title, i) => {
        const all = candidates
          .filter((c) => c.job === title)
          .sort((a, b) => b.resumeScore - a.resumeScore);
        const avgSc = all.length
          ? Math.round(all.reduce((a, c) => a + c.resumeScore, 0) / all.length)
          : 0;
        return {
          title,
          color: PALETTE_COLORS[i % PALETTE_COLORS.length],
          candidates: all,
          allCandidates: all,
          shortlisted: all.filter((c) => c.status === "shortlisted").length,
          avgScore: avgSc,
        };
      }),
    [candidates, uniqueJobs],
  );

  return (
    <div className="min-h-dvh p-5 bg-canvas">
      <div className="relative">
        {/* ── PAGE HEADER ── */}
        <FadeIn>
          <div
            data-tour="hr-welcome"
            className="flex items-center justify-between mb-6 gap-3 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-violet/10 border border-rule flex items-center justify-center flex-shrink-0">
                <LayoutDashboard size={18} className="text-violet" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-[1.25rem] font-medium m-0 tracking-tight text-ink">
                    HR Dashboard
                  </h1>
                  <span className="flex items-center gap-1 px-2 py-[3px] rounded-full text-[0.58rem] font-bold bg-violet/10 border border-rule text-violet">
                    <span className="w-[5px] h-[5px] rounded-full animate-pulse bg-violet" />
                    LIVE
                  </span>
                </div>
                <p className="text-[0.75rem] text-nav mt-[2px] m-0 flex items-center gap-2">
                  <Building2 size={11} className="text-reassure" />
                  {company?.name ?? "Recruitment Management"}
                  <span className="text-nav">·</span>
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ── STAT CARDS ── */}
        <FadeIn delay={0.03}>
          <div data-tour="hr-stats">
            <StatCards
              uniqueJobsCount={uniqueJobs.length}
              total={total}
              totalInterviews={totalInterviews}
              totalHired={totalHired}
              totalRejected={totalRejected}
              shortlisted={shortlisted}
            />
          </div>
        </FadeIn>

        {/* ── AI INSIGHT ── */}
        <FadeIn delay={0.06}>
          <div data-tour="hr-ai-insight">
            <AIInsightPanel candidates={candidates} />
          </div>
        </FadeIn>

        {/* ── ANALYTICS + SIDEBAR ── */}
        <FadeIn delay={0.08}>
          <div
            className="grid grid-cols-1 gap-5 mb-5 xl:grid-cols-[minmax(0,1fr)_280px]">
            <div data-tour="hr-analytics">
              <AnalyticsSection
                candidates={candidates}
                jobGroups={jobGroups}
                total={total}
                shortlisted={shortlisted}
                inReview={inReview}
                totalInterviews={totalInterviews}
                totalRejected={totalRejected}
                totalHired={totalHired}
              />
            </div>
            <div data-tour="hr-calendar-sidebar">
              <DashboardSidebar interviews={interviews} />
            </div>
          </div>
        </FadeIn>

        {/* ── CANDIDATE RANKING ── */}
        <FadeIn delay={0.18}>
          <div data-tour="hr-candidate-ranking">
            <DashboardCandidateRanking
              jobGroups={jobGroups}
              total={total}
              onStatusChange={updateStatus}
              // Needed by OnboardingModal to fill in the company name in the
              // onboarding email.
              companyName={company?.name ?? "Companies"}
              // After the onboarding email is sent, optimistically mark
              // onboarding_sent=true in local state —
              // following the same optimistic update pattern as
              // updateStatus above. If the backend PUT
              // /api/applications/:id/onboarding-sent fails, this flag will be
              // "wrong" until the next refresh — non-critical because the email
              // itself was already sent first in sendOnboardingEmailAction.
              onOnboardingSent={(id) => {
                setCandidates((prev) =>
                  prev.map((c) =>
                    c.id === id ? { ...c, onboarding_sent: true } : c,
                  ),
                );
              }}
            />
          </div>
        </FadeIn>

        {/* ── COMPANY FOOTER ── */}
        {company && (
          <FadeIn delay={0.22}>
            <div className="rounded-xl p-4 flex items-center gap-4 mt-4 bg-canvas border border-ink/[0.07]">
              <div className="w-10 h-10 rounded-lg bg-violet/10 border border-rule flex items-center justify-center flex-shrink-0">
                <Building2 size={17} className="text-violet" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[0.82rem] font-black text-ink">
                  {company.name}
                </div>
                {company.company_size && (
                  <div className="text-[0.68rem] text-nav mt-[2px]">
                    👥 {company.company_size}
                  </div>
                )}
              </div>
              <div className="text-[0.62rem] text-nav flex-shrink-0">
                Powered by AI Recruitment
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}