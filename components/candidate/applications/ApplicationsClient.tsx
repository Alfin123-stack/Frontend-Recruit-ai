"use client";

import Link from "next/link";
import { m as motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Calendar,
  ChevronRight,
  LayoutGrid,
  Search,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";

import ApplicationCard from "./ApplicationCard";
import ApplicationDetailModal from "./ApplicationDetailModal";
import InterviewsSection from "./ApplicationsInterviewsSection";
import { formatTime, getDayLabel, isToday } from "@/lib/utils";
import { FILTER_OPTIONS } from "@/constants/candidate/dashboard";
import { Application, Interview } from "@/types/candidate/dashboard";
import { useApplicationFilter } from "@/hooks/dashboard/candidate/useApplicationFilter";

interface ApplicationsClientProps {
  applications: Application[];
  interviews: Interview[];
  token: string;
}

export default function ApplicationsClient({
  applications,
  interviews,
  token,
}: ApplicationsClientProps) {
  const {
    activeTab,
    setActiveTab,
    appSearch,
    setAppSearch,
    filter,
    setFilter,
    selectedApp,
    setSelectedApp,
    upcomingInterviews,
    filteredApps,
  } = useApplicationFilter(applications, interviews);

  const TABS = [
    {
      key: "applications" as const,
      label: "My Applications",
      Icon: Building2,
      count: applications.length,
    },
    {
      key: "interviews" as const,
      label: "Interview Schedule",
      Icon: Calendar,
      count: interviews.length,
    },
  ];

  return (
    <>
      {/* ── Upcoming Interview Banner ── */}
      <AnimatePresence>
        {upcomingInterviews.length > 0 && activeTab === "applications" && (
          <motion.div
            key="iv-banner"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="bg-[#0073ea]/[0.05] border border-[#0073ea]/20 rounded-[14px] p-4 mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[9px] bg-[#0073ea]/10 border border-[#0073ea]/20 flex items-center justify-center text-[var(--c-info)] flex-shrink-0">
                <Calendar size={15} />
              </div>
              <div>
                <div className="font-semibold text-[0.84rem] text-[var(--c-info)]">
                  {upcomingInterviews.length === 1
                    ? "You have 1 interview waiting"
                    : `${upcomingInterviews.length} interviews waiting`}
                </div>
                <div className="text-[0.71rem] text-nav mt-[2px]">
                  {isToday(upcomingInterviews[0].scheduled_at)
                    ? `Today at ${formatTime(upcomingInterviews[0].scheduled_at)} — ${upcomingInterviews[0].job_title}`
                    : `Berikutnya: ${getDayLabel(upcomingInterviews[0].scheduled_at)} — ${upcomingInterviews[0].job_title}`}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                title="View all interview schedules"
                onClick={() => setActiveTab("interviews")}
                className="flex items-center gap-1 text-[0.77rem] text-[var(--c-info)] hover:text-[var(--c-info)] font-semibold transition-colors cursor-pointer whitespace-nowrap bg-transparent border-0">
                View Schedule <ChevronRight size={13} />
              </button>
              <Link
                href="./applications/calendar"
                title="Open calendar view"
                className="flex items-center gap-1 text-[0.75rem] text-nav hover:text-ink transition-colors no-underline whitespace-nowrap">
                <LayoutGrid size={11} /> Calendar
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Tabs + Action Buttons ── */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div className="flex gap-1 bg-canvas border border-rule rounded-[12px] p-[5px]">
          {TABS.map(({ key, label, Icon, count }) => (
            <button
              key={key}
              title={`Show ${label} tab`}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 px-4 py-[7px] rounded-[9px] text-[0.81rem] font-medium cursor-pointer transition-all whitespace-nowrap border-0
                ${
                  activeTab === key
                    ? "bg-violet/10 text-violet border border-rule"
                    : "bg-transparent text-nav hover:text-ink"
                }`}>
              <Icon size={13} />
              {label}
              {count > 0 && (
                <span
                  className={`rounded-[4px] px-[6px] py-[1px] text-[0.61rem] font-semibold
                  ${activeTab === key ? "bg-violet/20 text-violet" : "bg-ink/[0.05] text-nav"}`}>
                  {count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="./applications/calendar"
            title="Open calendar view"
            className="flex items-center gap-2 px-3 py-[8px] rounded-[9px] text-[0.79rem] font-medium text-nav hover:text-ink border border-rule hover:border-violet/25 no-underline transition-all">
            <LayoutGrid size={13} /> Calendar
          </Link>
          {activeTab === "applications" && (
            <Link
              href="/jobs"
              title="Find new jobs to apply for"
              className="inline-flex items-center gap-2 bg-violet hover:bg-violet text-onpri font-bold px-4 py-[8px] rounded-full text-[0.81rem] no-underline transition-all hover:shadow-[0_4px_12px_rgba(14,92,82,0.28)]">
              + Apply Again
            </Link>
          )}
        </div>
      </div>

      {/* ── Tab Content ── */}
      <AnimatePresence mode="wait">
        {activeTab === "applications" && (
          <motion.div
            key="apps"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}>
            {/* Search + Filter */}
            <div className="flex gap-3 mb-5 flex-wrap">
              <div className="relative flex-1 min-w-[200px]">
                <Search
                  size={13}
                  className="absolute left-[11px] top-1/2 -translate-y-1/2 text-nav pointer-events-none"
                />
                <Input
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  placeholder="Search positions or companies..."
                  className="pl-[34px] pr-8 bg-canvas border-rule text-ink placeholder:text-[rgba(122,149,133,0.45)] rounded-[9px] focus-visible:ring-violet/20 focus-visible:border-violet"
                />
                {appSearch && (
                  <button
                    title="Clear search"
                    onClick={() => setAppSearch("")}
                    className="absolute right-[10px] top-1/2 -translate-y-1/2 text-nav hover:text-ink transition-colors cursor-pointer bg-transparent border-0">
                    <X size={13} />
                  </button>
                )}
              </div>
              <div className="flex gap-2 flex-wrap">
                {FILTER_OPTIONS.map(({ val, label }) => (
                  <button
                    key={val}
                    title={`Filter status: ${label}`}
                    onClick={() => setFilter(val)}
                    className={`px-3 py-[6px] rounded-[8px] border text-[0.77rem] font-medium cursor-pointer transition-all whitespace-nowrap
                      ${
                        filter === val
                          ? "bg-violet/10 border-rule text-violet"
                          : "bg-transparent border-rule text-nav hover:border-violet/28 hover:text-ink"
                      }`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Applications list or empty state */}
            {filteredApps.length === 0 ? (
              <div className="text-center py-20 text-nav">
                <div className="text-[2.5rem] mb-3 opacity-25">🔍</div>
                <div className="font-bold text-[1rem] mb-2">
                  {applications.length === 0
                    ? "No applications yet"
                    : "Not found"}
                </div>
                {applications.length === 0 && (
                  <Link
                    href="/jobs"
                    className="inline-flex items-center gap-2 bg-violet hover:bg-violet text-onpri font-bold px-5 py-[10px] rounded-full text-[0.83rem] no-underline mt-4 transition-all">
                    Find Jobs →
                  </Link>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <AnimatePresence>
                  {filteredApps.map((app, i) => (
                    <ApplicationCard
                      key={app.id}
                      app={app}
                      index={i}
                      interviews={interviews}
                      onOpenDetail={setSelectedApp}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === "interviews" && (
          <motion.div
            key="ivs"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.2 }}>
            <InterviewsSection interviews={interviews} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Detail Modal ── */}
      <AnimatePresence>
        {selectedApp && (
          <ApplicationDetailModal
            app={selectedApp}
            interviews={interviews}
            token={token}
            onClose={() => setSelectedApp(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}