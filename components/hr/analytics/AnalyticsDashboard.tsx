"use client";

import { useState } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import { Activity } from "lucide-react";

import { AnalyticsStatCards } from "./AnalyticsStatCards";
import dynamic from "next/dynamic";

const tabLoading = () => <div className="min-h-[360px] rounded-[14px] bg-ink/[0.03]" aria-busy="true" />;
const AnalyticsOverviewTab = dynamic(() => import("./AnalyticsOverviewTab").then((m) => m.AnalyticsOverviewTab), { loading: tabLoading });
const AnalyticsCandidateTab = dynamic(() => import("./AnalyticsCandidateTab").then((m) => m.AnalyticsCandidateTab), { loading: tabLoading });
const AnalyticsPositionTab = dynamic(() => import("./AnalyticsPositionTab").then((m) => m.AnalyticsPositionTab), { loading: tabLoading });
import { useAnalyticsData } from "@/hooks/dashboard/hr/useAnalyticsData";

import { T } from "@/constants/hr/analytics";
import { FadeIn } from "@/components/FadeIn";

type TabId = "overview" | "candidate" | "position";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "candidate", label: "Candidate" },
  { id: "position", label: "Per Position" },
];

export function AnalyticsDashboard() {
  const { apps, jobs, stats } = useAnalyticsData();
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div className="min-h-dvh pb-10" style={{ background: T.bg }}>
      {/* ── Header ── */}
      <FadeIn>
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div
              className="w-8 h-8 rounded-[9px] flex items-center justify-center"
              style={{ background: "color-mix(in srgb, var(--c-pri) 15%, transparent)", color: T.emerald }}>
              <Activity size={15} />
            </div>
            <h1
              className="text-[1.35rem] font-medium tracking-tight"
              style={{ color: T.textPrimary }}>
              Analytics
            </h1>
          </div>
          <p
            className="text-[0.75rem] ml-11"
            style={{ color: T.textSecondary }}>
            Real-time hiring data — {stats.total} total candidates ·{" "}
            {stats.activeJobs} active positions
          </p>
        </div>

        {/* Tab bar */}
        <div
          className="flex items-center gap-1 mb-6 p-1 rounded-[12px] w-fit"
          style={{
            background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
            border: "1px solid rgba(0,0,0,0.06)",
          }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-[6px] rounded-[9px] text-[0.78rem] font-semibold transition-all duration-200 cursor-pointer border-0"
              style={{
                background:
                  activeTab === tab.id
                    ? "color-mix(in srgb, var(--c-pri) 18%, transparent)"
                    : "transparent",
                color: activeTab === tab.id ? T.emerald : T.textSecondary,
                border:
                  activeTab === tab.id
                    ? "1px solid rgba(14,92,82,0.3)"
                    : "1px solid transparent",
              }}>
              {tab.label}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Stat Cards — overview only */}
      {activeTab === "overview" && (
        <AnalyticsStatCards
          total={stats.total}
          shortlisted={stats.shortlisted}
          hired={stats.hired}
          avgScore={stats.avgScore}
          activeJobs={stats.activeJobs}
          totalJobs={jobs.length}
          conversionRate={stats.conversionRate}
        />
      )}

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}>
            <AnalyticsOverviewTab
              apps={apps}
              total={stats.total}
              shortlisted={stats.shortlisted}
              rejected={stats.rejected}
              review={stats.review}
              applied={stats.applied}
              hired={stats.hired}
              avgScore={stats.avgScore}
              avgMatch={stats.avgMatch}
              conversionRate={stats.conversionRate}
            />
          </motion.div>
        )}

        {activeTab === "candidate" && (
          <motion.div
            key="candidate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}>
            <AnalyticsCandidateTab
              apps={apps}
              total={stats.total}
              avgScore={stats.avgScore}
              avgMatch={stats.avgMatch}
              conversionRate={stats.conversionRate}
            />
          </motion.div>
        )}

        {activeTab === "position" && (
          <motion.div
            key="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}>
            <AnalyticsPositionTab apps={apps} jobs={jobs} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
