"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { useState } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import { Users, MapPin, Calendar, Loader2, Search, ArrowUp, ArrowDown } from "lucide-react";

import { useCandidatesData } from "@/hooks/dashboard/hr/useCandidatesData";
import { useCandidatesTable } from "@/hooks/dashboard/hr/useCandidatesTable";
import { getScoreColor, getScoreGradient } from "@/lib/helpers/candidate/dashboard";
import { CandidatesHeaderBar } from "./CandidatesHeaderBar";
import { CandidatesFilterBar } from "./CandidatesFilterBar";
import { CandidatesStageBadge } from "./CandidatesStageBadge";
import { CandidatesPagination } from "./CandidatesPagination";
import { CandidatesActionDropdown } from "./CandidatesActionDropdown";
import { CandidatesModal } from "./CandidatesModal";
import CandidatesOpeningsSection from "./CandidatesOpeningsSection";
import { ROWS_PER_PAGE as RPP } from "@/constants/candidates";
import type { CandidateRaw, SortKey, SortDir } from "@/types/candidates";
import OnboardingModal from "../dashboard/OnboardingModal";
import { CandidatesBulkBar } from "./CandidatesBulkBar";

// ─────────────────────────────────────────────────────────────────────────────
// SORT INDICATOR — read-only, NOT clickable. Only shows a small arrow
// on the column header currently used as the sort key from the dropdown in
// CandidatesHeaderBar. The goal is to give visual confirmation of "this is what
// is being sorted" without opening a second sorting control in the table (that
// confused HR before — 2 places to sort that could get out of sync).
// ─────────────────────────────────────────────────────────────────────────────
function SortIndicator({
  columnKey,
  activeKey,
  dir,
}: {
  columnKey: SortKey;
  activeKey: SortKey;
  dir: SortDir;
}) {
  if (columnKey !== activeKey) return null;
  const Icon = dir === "asc" ? ArrowUp : ArrowDown;
  return <Icon size={10} className="text-violet inline-block ml-1" />;
}

export default function CandidatesTable({
  initialJob,
  // ADDED: needed by OnboardingModal to fill in the company name in the email.
  // If this component is rendered from a page that already has company data
  // (e.g. via another context/hook), wire it up there — for now I
  // default it to "Companies" so nothing breaks when it is not passed.
  companyName = "Companies",
}: {
  initialJob?: string;
  companyName?: string;
}) {
  const {
    candidates,
    loading,
    loadingMore,
    total,
    loadMore,
    jobMetas,
    getJobColor,
    updateStatus,
    bulkUpdateStatus,
  } = useCandidatesData();

  // Row selection for bulk actions.
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const toggleSelected = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // ADDED: candidate currently being sent an onboarding email.
  const [onboardingCandidate, setOnboardingCandidate] =
    useState<CandidateRaw | null>(null);
  // ADDED: local override for onboarding_sent after a successful send —
  // used because useCandidatesData does not necessarily re-fetch automatically. If
  // that hook already has its own way to update/refetch the candidate list,
  // this can be removed and replaced with that call directly.
 const [onboardingSentOverrides, setOnboardingSentOverrides] = useState<Record<string, boolean>>({});

  const withOnboardingOverride = (c: CandidateRaw): CandidateRaw => ({
    ...c,
    onboarding_sent: onboardingSentOverrides[c.id] ?? c.onboarding_sent,
  });

  const {
    search,
    handleSearchChange,
    activeJob,
    handleSelectJob,
    activeStatus,
    handleStatusChange,
    sortKey,
    sortDir,
    handleSort,
    selectedCandidate,
    setSelectedCandidate,
    page,
    setPage,
    dateFilter,
    setDateFilter,
    filtered,
  } = useCandidatesTable(candidates, initialJob);

  const paginated = filtered.slice((page - 1) * RPP, page * RPP);
  const allOnPageSelected = paginated.length > 0 && paginated.every((c) => selected.has(c.id));
  const togglePage = () =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) paginated.forEach((c) => next.delete(c.id));
      else paginated.forEach((c) => next.add(c.id));
      return next;
    });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32 bg-canvas">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={22} className="animate-spin text-violet" />
          <span className="text-[13px] text-nav">
            Loading candidates...
          </span>
        </div>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {selectedCandidate && (
          <CandidatesModal
            candidate={withOnboardingOverride(selectedCandidate)}
            onClose={() => setSelectedCandidate(null)}
            onStatusChange={updateStatus}
            onSendOnboarding={(c) => {
              setSelectedCandidate(null);
              setOnboardingCandidate(c);
            }}
          />
        )}
      </AnimatePresence>

      {/* ADDED: Onboarding Modal */}
      <AnimatePresence>
        {onboardingCandidate && (
          <OnboardingModal
            applicationId={onboardingCandidate.id}
            candidateName={onboardingCandidate.name}
            candidateEmail={onboardingCandidate.email}
            jobTitle={onboardingCandidate.job}
            companyName={companyName}
            onClose={() => setOnboardingCandidate(null)}
            onSent={() => {
              setOnboardingSentOverrides((prev) => ({
                ...prev,
                [onboardingCandidate.id]: true,
              }));
              // ADDED: previously only onboarding_sent was set locally, the candidate
              // status never actually moved on from "hired".
              // Now it is also changed to "onboard" (persisted to the
              // backend via updateStatus, same as other manual
              // status actions).
              updateStatus(onboardingCandidate.id, "onboard");
              setOnboardingCandidate(null);
            }}
          />
        )}
      </AnimatePresence>

      <div className="bg-canvas">
        {/* PAGE HEADING */}
        <div className="flex items-center gap-3 px-6 pt-5 pb-4">
          <div className="w-8 h-8 rounded-[8px] flex items-center justify-center flex-shrink-0 bg-[rgba(14,92,82,0.12)] border border-rule">
            <Users size={15} className="text-violet" />
          </div>
          <div>
            <div className="font-semibold text-ink text-[16px] leading-tight">
              Candidates
            </div>
            <div className="text-[12px] mt-[3px] text-nav">
              Registered candidates —{" "}
              <span className="font-bold text-ink">
                {total || candidates.length}
              </span>{" "}
              active candidates
            </div>
          </div>
        </div>

        <CandidatesOpeningsSection jobMetas={jobMetas} />

       <CandidatesHeaderBar
  search={search}
  onSearchChange={handleSearchChange}
  sortKey={sortKey}
  onSortChange={(k) => {
    handleSort(k);
  }}
  dateFilter={dateFilter}
  onDateFilterChange={setDateFilter}
/>

        <CandidatesFilterBar
          jobMetas={jobMetas}
          activeJob={activeJob}
          totalCount={candidates.length}
          onSelectJob={handleSelectJob}
          activeStatus={activeStatus}
          onStatusChange={handleStatusChange}
          candidates={candidates}
        />

        {/* MOBILE CARDS (below md) */}
        <ul className="md:hidden flex flex-col gap-3 px-4 pb-4 list-none m-0">
          {paginated.length === 0 ? (
            <li className="flex flex-col items-center justify-center py-14 text-center">
              <Search size={32} className="mb-3 opacity-20 text-nav" />
              <p className="text-[14px] font-semibold text-ink">No candidates found</p>
              <p className="text-[12px] mt-1 text-nav">Try changing the filter or search keyword</p>
            </li>
          ) : (
            paginated.map((raw) => {
              const c = withOnboardingOverride(raw);
              const jobColor = getJobColor(c.job);
              return (
                <li
                  key={c.id}
                  className="rounded-[16px] border border-rule bg-canvas p-4 cursor-pointer"
                  onClick={() => setSelectedCandidate(c)}>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      aria-label={`Select ${c.name}`}
                      checked={selected.has(c.id)}
                      onClick={(e) => e.stopPropagation()}
                      onChange={() => toggleSelected(c.id)}
                      className="mt-3 accent-violet flex-shrink-0"
                    />
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-[12px] flex-shrink-0"
                      style={{
                        background: `${withAlpha(c.color, "18")}`,
                        color: c.color,
                        border: `1px solid ${withAlpha(c.color, "30")}`,
                      }}>
                      {c.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-ink text-[14px] truncate">{c.name}</div>
                      <div className="text-[12px] text-nav truncate">{c.email}</div>
                      <div className="text-[12px] font-semibold mt-1 truncate" style={{ color: jobColor }}>
                        {c.job}
                      </div>
                    </div>
                    <div onClick={(e) => e.stopPropagation()}>
                      <CandidatesActionDropdown
                        candidate={c}
                        onStatusChange={updateStatus}
                        onView={() => setSelectedCandidate(c)}
                        onSendOnboarding={setOnboardingCandidate}
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-nav">
                    <span className="inline-flex items-center gap-1"><MapPin size={11} />{c.location}</span>
                    <span className="inline-flex items-center gap-1"><Calendar size={11} />{c.appliedDate}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <CandidatesStageBadge status={c.status} />
                    <div className="flex items-center gap-2">
                      <div
                        className="w-16 h-[4px] rounded-full overflow-hidden"
                        style={{ background: "color-mix(in srgb, var(--c-ink) 5%, transparent)" }}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${c.resumeScore}%`, background: getScoreGradient(c.resumeScore) }}
                        />
                      </div>
                      <span className="text-[13px] font-semibold" style={{ color: getScoreColor(c.resumeScore) }}>
                        {c.resumeScore}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })
          )}
        </ul>

        {/* TABLE (md and up) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr
                className="bg-canvas"
                style={{ borderBottom: "1px solid rgba(14,92,82,0.1)" }}>
                <th className="px-4 py-[11px] w-8">
                  <input
                    type="checkbox"
                    aria-label="Select all candidates on this page"
                    checked={allOnPageSelected}
                    onChange={togglePage}
                    className="accent-violet"
                  />
                </th>
                <th className="px-4 py-[11px] text-[10px] font-bold uppercase tracking-wider text-left whitespace-nowrap w-10 text-nav">
                  #
                </th>
                {/* Sorting is controlled via the dropdown in CandidatesHeaderBar.
                    Column headers here are only a label + read-only indicator
                    (SortIndicator) — NOT clickable, so there is only
                    one sorting control on this page. */}
                <th className="text-left px-4 py-[11px] text-[10px] font-bold uppercase tracking-wider text-nav whitespace-nowrap">
                  Applied Role
                  <SortIndicator
                    columnKey="applied_role"
                    activeKey={sortKey}
                    dir={sortDir}
                  />
                </th>
                <th className="text-left px-4 py-[11px] text-[10px] font-bold uppercase tracking-wider text-nav whitespace-nowrap">
                  Location
                </th>
                <th className="text-left px-4 py-[11px] text-[10px] font-bold uppercase tracking-wider text-nav whitespace-nowrap">
                  Candidates
                  <SortIndicator
                    columnKey="name"
                    activeKey={sortKey}
                    dir={sortDir}
                  />
                </th>
                <th className="text-left px-4 py-[11px] text-[10px] font-bold uppercase tracking-wider text-nav whitespace-nowrap">
                  Contact
                </th>
                <th className="text-left px-4 py-[11px] text-[10px] font-bold uppercase tracking-wider text-nav whitespace-nowrap">
                  Applied Date
                  <SortIndicator
                    columnKey="date"
                    activeKey={sortKey}
                    dir={sortDir}
                  />
                </th>
                <th className="text-left px-4 py-[11px] text-[10px] font-bold uppercase tracking-wider text-nav whitespace-nowrap">
                  Stage
                </th>
                <th className="text-left px-4 py-[11px] text-[10px] font-bold uppercase tracking-wider text-nav whitespace-nowrap">
                  AI Score
                  <SortIndicator
                    columnKey="score"
                    activeKey={sortKey}
                    dir={sortDir}
                  />
                </th>
                <th className="px-4 py-[11px] w-10" />
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={10}>
                      <div className="flex flex-col items-center justify-center py-20">
                        <Search
                          size={32}
                          className="mb-3 opacity-20 text-nav"
                        />
                        <p className="text-[14px] font-semibold text-ink">
                          No candidates found
                        </p>
                        <p className="text-[12px] mt-1 text-nav ">
                          Try changing the filter or search keyword
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginated.map((raw, i) => {
                    const c = withOnboardingOverride(raw);
                    const rowNum = (page - 1) * RPP + i + 1;
                    const jobColor = getJobColor(c.job);
                    return (
                      <motion.tr
                        key={c.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15, delay: i * 0.03 }}
                        className="cursor-pointer transition-colors hover:bg-[rgba(14,92,82,0.03)]"
                        style={{
                          borderBottom: "1px solid rgba(14,92,82,0.06)",
                        }}
                        onClick={() => setSelectedCandidate(c)}>
                        <td className="px-4 py-3 w-8" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            aria-label={`Select ${c.name}`}
                            checked={selected.has(c.id)}
                            onChange={() => toggleSelected(c.id)}
                            className="accent-violet"
                          />
                        </td>
                        <td className="px-4 py-3 w-10">
                          <span className="text-[11px] font-bold tabular-nums text-nav">
                            {rowNum}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className="text-[12px] font-semibold"
                            style={{ color: jobColor }}>
                            {c.job}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <MapPin size={10} className="text-nav" />
                            <span className="text-[12px] text-nav">
                              {c.location}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-[11px] flex-shrink-0"
                              style={{
                                background: `${withAlpha(c.color,"18")}`,
                                color: c.color,
                                border: `1px solid ${withAlpha(c.color,"30")}`,
                              }}>
                              {c.avatar}
                            </div>
                            <div>
                              <div className="font-semibold text-ink text-[13px]">
                                {c.name}
                              </div>
                              <div className="text-[11px] text-nav">
                                {c.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-[12px] text-nav ">
                            {c.phone}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <Calendar size={10} className="text-nav" />
                            <span className="text-[12px] text-nav">
                              {c.appliedDate}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <CandidatesStageBadge status={c.status} />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-12 h-[4px] rounded-full overflow-hidden"
                              style={{ background: "color-mix(in srgb, var(--c-ink) 5%, transparent)" }}>
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${c.resumeScore}%`,
                                  background: getScoreGradient(c.resumeScore),
                                }}
                              />
                            </div>
                            <span
                              className="text-[13px] font-semibold"
                              style={{ color: getScoreColor(c.resumeScore) }}>
                              {c.resumeScore}
                            </span>
                          </div>
                        </td>
                        <td
                          className="px-4 py-3"
                          onClick={(e) => e.stopPropagation()}>
                          <CandidatesActionDropdown
                            candidate={c}
                            onStatusChange={updateStatus}
                            onView={() => setSelectedCandidate(c)}
                            onSendOnboarding={setOnboardingCandidate}
                          />
                        </td>
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {selected.size > 0 && (
          <CandidatesBulkBar
            count={selected.size}
            onClear={() => setSelected(new Set())}
            onRun={(status) => bulkUpdateStatus([...selected], status)}
          />
        )}

        {candidates.length < total && (
          <div className="flex items-center justify-center gap-3 px-4 py-3 bg-canvas border-t border-rule">
            <span className="text-[12px] text-nav">
              Loaded {candidates.length} of {total} candidates
            </span>
            <button
              type="button"
              onClick={loadMore}
              disabled={loadingMore}
              className="inline-flex items-center gap-2 rounded-full border border-rule px-4 py-1.5 text-[12px] font-semibold text-ink hover:border-violet/40 disabled:opacity-50">
              {loadingMore && <Loader2 size={12} className="animate-spin" />} Load more
            </button>
          </div>
        )}

        {/* PAGINATION FOOTER */}
        <div
          className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-4 sm:px-6 py-3 bg-soft"
          style={{ borderTop: "1px solid rgba(14,92,82,0.1)" }}>
          <span className="text-[12px] text-nav">
            Showing{" "}
            <span className="font-semibold text-ink">
              {filtered.length === 0
                ? 0
                : Math.min((page - 1) * RPP + 1, filtered.length)}
            </span>{" "}
            –{" "}
            <span className="font-semibold text-ink">
              {Math.min(page * RPP, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-ink">
              {filtered.length}
            </span>{" "}
            candidates
          </span>
          <CandidatesPagination
            page={page}
            total={filtered.length}
            perPage={RPP}
            onChange={setPage}
          />
        </div>
      </div>
    </>
  );
}