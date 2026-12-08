"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { useState, Fragment } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ThumbsUp, ThumbsDown, Eye, Brain, ClipboardList } from "lucide-react";
import type { ActionButton, CandidateUI, GroupMetric, JobGroup } from "@/types/hr/dashboard";
import type { CandidateStatus } from "@/types/candidates";
import { getScoreColor, getScoreGradient, statusMap } from "@/lib/helpers/hr/dashboard";
import { RANK_COLORS, TABLE_HEADERS } from "@/constants/hr/dashboard";
import {
  isLocked,
  hasScore,
  showStatusToast,
  getRecommendationDisplay,
  type ConfirmableStatus,
} from "./dashboardStatus";
import { DashboardStatusConfirmModal } from "./DashboardStatusConfirmModal";
import { DashboardCandidateInsightRow } from "./DashboardCandidateInsightRow";

export function DashboardJobGroupTable({
  group,
  onView,
  onStatusChange,
  onSendOnboarding,
}: {
  group: JobGroup;
  onView: (c: CandidateUI) => void;
  onStatusChange: (id: string, status: CandidateStatus) => void;
  onSendOnboarding: (c: CandidateUI) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);
  // The Shortlist/Reject quick-action icons in table rows need confirmation too —
  // a single state at the table level (not per row) is enough because only one
  // confirmation dialog can be open at a time.
  const [pendingAction, setPendingAction] = useState<{
    id: string;
    name: string;
    status: ConfirmableStatus;
  } | null>(null);

  const handleConfirmAction = () => {
    if (!pendingAction) return;
    onStatusChange(pendingAction.id, pendingAction.status);
    showStatusToast(pendingAction.status, pendingAction.name);
    setPendingAction(null);
  };

  const handleCancelAction = () => setPendingAction(null);

  const groupMetrics: GroupMetric[] = [
    { label: "Applicants", val: group.allCandidates.length, color: "var(--c-ink)" },
    { label: "Shortlisted", val: group.shortlisted, color: "var(--c-pri)" },
    {
      label: "Avg AI Score",
      val: group.avgScore,
      color: getScoreColor(group.avgScore),
    },
  ];

  const rows = group.candidates.map((c, i) => {
                    const st = statusMap[c.status] ?? {
                      label: c.status,
                      color: "var(--c-muted)",
                    };
                    const rec = getRecommendationDisplay(c);
                    const RecIcon = rec.Icon;
                    const rankCol = RANK_COLORS[i] ?? "var(--c-muted)";
                    const isTop3 = i < 3;
                    const isExpanded = expandedInsight === c.id;
                    const locked = isLocked(c.status);

                    // The onboarding button only shows once the offer is
                    // accepted — combined with status === "hired"
                    // because the backend sets status to "hired" right when
                    // accepted, so offer_status is a separate field that may
                    // not be mapped from the API yet.
                    const canSendOnboarding =
                      c.offer_status === "accepted" || c.status === "hired";

                    const actionButtons: (ActionButton & { id: string })[] = [
                      ...(canSendOnboarding
                        ? [
                            {
                              id: "onboarding",
                              onClick: () => onSendOnboarding(c),
                              title: c.onboarding_sent
                                ? "Onboarding email has been sent"
                                : "Send Onboarding Email",
                              Icon: ClipboardList,
                              color: "var(--c-pri)",
                              bg: c.onboarding_sent
                                ? "color-mix(in srgb, var(--c-pri) 4%, transparent)"
                                : "color-mix(in srgb, var(--c-pri) 10%, transparent)",
                              border: c.onboarding_sent
                                ? "color-mix(in srgb, var(--c-pri) 12%, transparent)"
                                : "color-mix(in srgb, var(--c-pri) 25%, transparent)",
                              disabled: !!c.onboarding_sent,
                            },
                          ]
                        : []),
                      {
                        id: "shortlist",
                        onClick: () =>
                          setPendingAction({
                            id: c.id,
                            name: c.name,
                            status: "shortlisted",
                          }),
                        title: locked
                          ? `${st.label} — decision is final`
                          : "Shortlist candidate",
                        Icon: ThumbsUp,
                        color: "var(--c-pri)",
                        bg: "color-mix(in srgb, var(--c-pri) 8%, transparent)",
                        border: "color-mix(in srgb, var(--c-pri) 20%, transparent)",
                        disabled: locked || c.status === "shortlisted",
                      },
                      {
                        id: "reject",
                        onClick: () =>
                          setPendingAction({
                            id: c.id,
                            name: c.name,
                            status: "rejected",
                          }),
                        title: locked
                          ? `${st.label} — decision is final`
                          : "Reject candidate",
                        Icon: ThumbsDown,
                        color: "var(--c-bad)",
                        bg: "rgba(239,68,68,0.07)",
                        border: "rgba(239,68,68,0.18)",
                        disabled: locked || c.status === "rejected",
                      },
                      {
                        id: "view",
                        onClick: () => onView(c),
                        title: "View candidate detail",
                        Icon: Eye,
                        color: "var(--c-muted)",
                        bg: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
                        border: "color-mix(in srgb, var(--c-ink) 10%, transparent)",
                        disabled: false,
                      },
                      {
                        id: "insight",
                        onClick: () =>
                          setExpandedInsight(isExpanded ? null : c.id),
                        title: "View AI Insight",
                        Icon: Brain,
                        color: "#F2A33A",
                        bg: isExpanded
                          ? "rgba(242,163,58,0.15)"
                          : "rgba(242,163,58,0.07)",
                        border: isExpanded
                          ? "rgba(242,163,58,0.35)"
                          : "rgba(242,163,58,0.18)",
                        disabled: false,
                      },
                    ];

                    const tr = (
                      <Fragment key={c.id}>
                        <motion.tr
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.03 }}
                          onClick={() => onView(c)}
                          className="border-t border-ink/[0.04] cursor-pointer transition-colors duration-150"
                          style={{
                            background: isExpanded
                              ? "color-mix(in srgb, var(--c-pri) 3%, transparent)"
                              : "transparent",
                          }}
                          onMouseEnter={(e) => {
                            if (!isExpanded)
                              (
                                e.currentTarget as HTMLTableRowElement
                              ).style.background = "color-mix(in srgb, var(--c-ink) 2%, transparent)";
                          }}
                          onMouseLeave={(e) => {
                            if (!isExpanded)
                              (
                                e.currentTarget as HTMLTableRowElement
                              ).style.background = "transparent";
                          }}>
                          {/* Rank */}
                          <td className="px-4 py-3">
                            <div
                              className="w-[22px] h-[22px] rounded-[6px] flex items-center justify-center text-[0.62rem] font-black"
                              style={{
                                background: isTop3
                                  ? `${withAlpha(rankCol,"18")}`
                                  : "color-mix(in srgb, var(--c-ink) 3%, transparent)",
                                border: `1px solid ${isTop3 ? withAlpha(rankCol,"35") : "color-mix(in srgb, var(--c-ink) 7%, transparent)"}`,
                                color: isTop3 ? rankCol : "var(--c-muted)",
                              }}>
                              {i + 1}
                            </div>
                          </td>

                          {/* Candidate */}
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[0.7rem] font-black flex-shrink-0"
                                style={{
                                  background: `${withAlpha(c.color,"18")}`,
                                  border: `1px solid ${withAlpha(c.color,"25")}`,
                                  color: c.color,
                                }}
                                aria-hidden="true">
                                {c.avatar}
                              </div>
                              <div className="min-w-0">
                                <div className="text-[0.78rem] font-semibold text-ink truncate max-w-[160px]">
                                  {c.name}
                                </div>
                                <div className="text-[0.65rem] text-nav">
                                  {c.appliedDate}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* AI Score */}
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-10 h-1 rounded-full bg-ink/[0.05] overflow-hidden flex-shrink-0">
                                <div
                                  className="h-full"
                                  style={{
                                    width: `${hasScore(c.resumeScore) ? c.resumeScore : 0}%`,
                                    background: getScoreGradient(c.resumeScore),
                                  }}
                                />
                              </div>
                              <span
                                className="text-[0.88rem] font-black"
                                style={{ color: getScoreColor(c.resumeScore) }}>
                                {hasScore(c.resumeScore) ? c.resumeScore : "—"}
                              </span>
                            </div>
                          </td>

                          {/* Match */}
                          <td className="px-4 py-3">
                            <span
                              className="text-[0.82rem] font-black"
                              style={{ color: getScoreColor(c.matchScore) }}>
                              {hasScore(c.matchScore) ? `${c.matchScore}%` : "—"}
                            </span>
                          </td>

                          {/* Skills */}
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1">
                              {c.skills.slice(0, 2).map((s) => (
                                <span
                                  key={s}
                                  className="text-[0.62rem] px-[6px] py-[2px] rounded text-nav bg-ink/[0.04] border border-ink/[0.07] whitespace-nowrap">
                                  {s}
                                </span>
                              ))}
                              {c.skills.length > 2 && (
                                <span className="text-[0.62rem] text-nav">
                                  +{c.skills.length - 2}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Recommendation */}
                          <td className="px-4 py-3">
                            <span
                              className="text-[0.65rem] font-bold px-2 py-[3px] rounded-full inline-flex items-center gap-1 whitespace-nowrap border"
                              style={{
                                background: rec.bg,
                                color: rec.color,
                                borderColor: rec.border,
                              }}>
                              <RecIcon size={10} aria-hidden="true" />{" "}
                              {rec.label}
                            </span>
                          </td>

                          {/* Status */}
                          <td className="px-4 py-3">
                            <span
                              className="text-[0.65rem] font-bold px-2 py-[3px] rounded-full inline-flex items-center gap-1 whitespace-nowrap"
                              style={{
                                background: `${withAlpha(st.color,"15")}`,
                                color: st.color,
                                border: `1px solid ${withAlpha(st.color,"28")}`,
                              }}>
                              <span
                                className="w-[5px] h-[5px] rounded-full flex-shrink-0"
                                style={{ background: st.color }}
                                aria-hidden="true"
                              />
                              {st.label}
                            </span>
                          </td>

                          {/* Actions */}
                          <td
                            className="px-4 py-3"
                            onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center gap-1">
                              {actionButtons.map(
                                ({
                                  id,
                                  onClick,
                                  title,
                                  Icon,
                                  color,
                                  bg,
                                  border,
                                  disabled,
                                }) => (
                                  <button
                                    key={id}
                                    type="button"
                                    title={title}
                                    aria-label={title}
                                    onClick={onClick}
                                    disabled={disabled}
                                    className="w-7 h-7 rounded-[7px] flex items-center justify-center transition-all duration-150 hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                                    style={{
                                      background: bg,
                                      border: `1px solid ${border}`,
                                      color,
                                    }}>
                                    <Icon size={10} aria-hidden="true" />
                                  </button>
                                ),
                              )}
                            </div>
                          </td>
                        </motion.tr>

                        {/* Inline AI insight */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.tr
                              key={`ins-${c.id}`}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.15 }}>
                              <td
                                colSpan={8}
                                className="px-4 pb-3"
                                style={{ background: "color-mix(in srgb, var(--c-pri) 2%, transparent)" }}>
                                <DashboardCandidateInsightRow candidate={c} />
                              </td>
                            </motion.tr>
                          )}
                        </AnimatePresence>
                      </Fragment>
                    );

                    const card = (
                      <li
                        key={c.id}
                        className="rounded-[14px] border border-rule bg-canvas p-3 cursor-pointer list-none"
                        onClick={() => onView(c)}>
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[0.7rem] font-black flex-shrink-0"
                            style={{ background: `${withAlpha(c.color,"18")}`, border: `1px solid ${withAlpha(c.color,"25")}`, color: c.color }}
                            aria-hidden="true">
                            {c.avatar}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[0.82rem] font-semibold text-ink truncate">{c.name}</div>
                            <div className="text-[0.68rem] text-nav">#{i + 1} · {c.appliedDate}</div>
                          </div>
                          <span
                            className="text-[0.65rem] font-bold px-2 py-[3px] rounded-full inline-flex items-center gap-1 whitespace-nowrap"
                            style={{ background: `${withAlpha(st.color,"15")}`, color: st.color, border: `1px solid ${withAlpha(st.color,"28")}` }}>
                            {st.label}
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.72rem] text-nav">
                          <span>AI Score: <b style={{ color: getScoreColor(c.resumeScore) }}>{hasScore(c.resumeScore) ? c.resumeScore : "—"}</b></span>
                          <span>Match: <b style={{ color: getScoreColor(c.matchScore) }}>{hasScore(c.matchScore) ? `${c.matchScore}%` : "—"}</b></span>
                          <span
                            className="font-bold px-2 py-[2px] rounded-full inline-flex items-center gap-1 border"
                            style={{ background: rec.bg, color: rec.color, borderColor: rec.border }}>
                            <RecIcon size={10} aria-hidden="true" /> {rec.label}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                          {actionButtons.map(({ id, onClick, title, Icon, color, bg, border, disabled }) => (
                            <button
                              key={id}
                              type="button"
                              title={title}
                              aria-label={title}
                              onClick={onClick}
                              disabled={disabled}
                              className="w-11 h-11 rounded-[10px] flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                              style={{ background: bg, border: `1px solid ${border}`, color }}>
                              <Icon size={14} aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="mt-3"
                              onClick={(e) => e.stopPropagation()}>
                              <DashboardCandidateInsightRow candidate={c} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                    return { key: c.id, tr, card };
  });

  return (
    <div className="rounded-[14px] overflow-hidden mb-3 bg-canvas border border-rule">
      {/* Group header */}
      <button
        type="button"
        title={`${collapsed ? "Open" : "Close"} group ${group.title}`}
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex flex-wrap items-center gap-x-3 gap-y-2 px-4 sm:px-5 py-4 bg-transparent border-none cursor-pointer text-left hover:bg-ink/[0.02] transition-colors"
        style={{
          borderBottom: collapsed ? "none" : "1px solid rgba(0,0,0,0.04)",
        }}>
        <span
          className="w-[10px] h-[10px] rounded-full flex-shrink-0"
          style={{
            background: group.color,
            boxShadow: `0 0 8px ${withAlpha(group.color,"60")}`,
          }}
          aria-hidden="true"
        />
        <span className="font-bold text-ink text-[0.85rem] flex-1 truncate">
          {group.title}
        </span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mr-2 order-last w-full sm:order-none sm:w-auto flex-shrink-0">
          {groupMetrics.map((m) => (
            <div key={m.label} className="flex items-center gap-1">
              <span className="text-[0.68rem] text-nav">{m.label}:</span>
              <span
                className="text-[0.75rem] font-black"
                style={{ color: m.color }}>
                {m.val}
              </span>
            </div>
          ))}
        </div>
        <ChevronDown
          size={14}
          className="text-nav flex-shrink-0 transition-transform duration-200"
          style={{ transform: collapsed ? "rotate(-90deg)" : "rotate(0)" }}
          aria-hidden="true"
        />
      </button>

      {/* Table */}
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}>
            <ul className="md:hidden flex flex-col gap-2 p-3 m-0 list-none">
              {rows.map((r) => r.card)}
            </ul>
            <div className="hidden md:block overflow-x-auto">
              <table
                className="w-full border-collapse"
                style={{ minWidth: 700 }}>
                <thead>
                  <tr className="bg-ink/25">
                    {TABLE_HEADERS.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-4 py-2 text-left text-[0.62rem] font-bold tracking-widest uppercase text-nav whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => r.tr)}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {pendingAction && (
        <DashboardStatusConfirmModal
          status={pendingAction.status}
          candidateName={pendingAction.name}
          onConfirm={handleConfirmAction}
          onCancel={handleCancelAction}
        />
      )}
    </div>
  );
}
