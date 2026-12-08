"use client";

// app/dashboard/candidate/_components/ApplicationList.tsx
// CSR — tab filter, animated card list, detail expand

import { withAlpha } from "@/lib/colorAlpha";
import { useState } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  Clock,
  Eye,
  Award,
  Target,
  ArrowUpRight,
} from "lucide-react";
import type { Application } from "@/types/candidate/dashboard";
import { STATUS_MAP, TABS } from "@/constants/candidate/dashboard";
import { getCardColor } from "@/lib/utils";


// ── Radial Score (mini) ───────────────────────────────────────────────────────
function RadialScoreMini({ score, color }: { score: number; color: string }) {
  const size = 56;
  const strokeWidth = 5;
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="color-mix(in srgb, var(--c-ink) 5%, transparent)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{
          transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
      <text
        x={size / 2}
        y={size / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={color}
        fontSize={size * 0.22}
        fontWeight="700"
        style={{
          transform: "rotate(90deg)",
          transformOrigin: `${size / 2}px ${size / 2}px`,
        }}>
        {score}
      </text>
    </svg>
  );
}

// ── Application Card ──────────────────────────────────────────────────────────
function AppCard({ app, index }: { app: Application; index: number }) {
  const st = STATUS_MAP[app.status] ?? { label: app.status, color: "var(--c-muted)" };
  const color = getCardColor(index);
  const [showDetail, setShowDetail] = useState(false);

  const matchScore = app.matching_score || 0;
  const resumeScore = app.resume_score || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}>
      <div className="bg-canvas border border-rule rounded-[16px] p-5 mb-3 transition-all duration-300 hover:border-violet/30 hover:-translate-y-[2px] hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]">
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 border border-ink/[0.06]"
            style={{ background: `${withAlpha(color,"15")}`, color }}>
            <Building2 size={17} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-[0.93rem] mb-[2px] truncate">
              {app.job_title}
            </div>
            <div className="text-[0.76rem] text-nav">
              {app.company_name}
            </div>
          </div>
          <span
            className="inline-flex items-center gap-1 px-[9px] py-[4px] rounded-full text-[0.65rem] font-bold tracking-wide uppercase flex-shrink-0"
            style={{
              background: `${withAlpha(st.color,"12")}`,
              color: st.color,
              border: `1px solid ${withAlpha(st.color,"28")}`,
            }}>
            {st.label}
          </span>
        </div>

        {(resumeScore > 0 || matchScore > 0) && (
          <div className="space-y-[7px] mb-3">
            {resumeScore > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-[0.7rem] text-nav w-[105px] shrink-0 flex items-center gap-1">
                  <Award size={9} className="text-violet" /> Resume Score
                </span>
                <div className="flex-1 h-[4px] rounded-full bg-ink/[0.05] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${resumeScore}%`,
                      background: "linear-gradient(90deg,#0E5C52,#0073ea)",
                      transition: "width 1.2s ease",
                    }}
                  />
                </div>
                <span className="text-[0.72rem] font-bold w-7 text-right text-violet">
                  {resumeScore}
                </span>
              </div>
            )}
            {matchScore > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-[0.7rem] text-nav w-[105px] shrink-0 flex items-center gap-1">
                  <Target size={9} className="text-violet" /> Job Match
                </span>
                <div className="flex-1 h-[4px] rounded-full bg-ink/[0.05] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${matchScore}%`,
                      background: "linear-gradient(90deg,#F2A33A,#0073ea)",
                      transition: "width 1.2s ease",
                    }}
                  />
                </div>
                <span className="text-[0.72rem] font-bold w-7 text-right text-violet">
                  {matchScore}%
                </span>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-[0.69rem] text-nav flex items-center gap-1">
            <Clock size={10} /> Dilamar{" "}
            {new Date(app.created_at).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          {(resumeScore > 0 || matchScore > 0) && (
            <button
              onClick={() => setShowDetail(!showDetail)}
              className="flex items-center gap-1 text-[0.69rem] text-nav hover:text-violet transition-colors bg-transparent border-0 cursor-pointer">
              <Eye size={10} /> Detail
            </button>
          )}
        </div>

        <AnimatePresence>
          {showDetail && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden">
              <div className="pt-3 mt-3 border-t border-ink/[0.05] grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-[10px] bg-ink/[0.025]">
                  <RadialScoreMini score={resumeScore} color="var(--c-pri)" />
                  <div className="text-[0.65rem] text-nav mt-1">
                    Resume Score
                  </div>
                </div>
                <div className="text-center p-3 rounded-[10px] bg-ink/[0.025]">
                  <RadialScoreMini score={matchScore} color="#F2A33A" />
                  <div className="text-[0.65rem] text-nav mt-1">
                    Job Match Score
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ── Application List ──────────────────────────────────────────────────────────
interface DashboardAppListProps {
  applications: Application[];
  filteredApplications: Application[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function DashboardAppList({
  applications,
  filteredApplications,
  activeTab,
  onTabChange,
}: DashboardAppListProps) {
  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 bg-canvas border border-rule rounded-[10px] p-[5px] mb-4 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => onTabChange(t.id)}
            className={`px-4 py-[6px] rounded-[7px] text-[0.78rem] font-medium cursor-pointer transition-all whitespace-nowrap border-0
              ${
                activeTab === t.id
                  ? "bg-violet/12 text-violet border border-rule"
                  : "bg-transparent text-nav hover:text-ink"
              }`}>
            {t.label}
            {t.id !== "all" && (
              <span className="ml-[5px] bg-ink/[0.06] rounded-[4px] px-[5px] py-[1px] text-[0.63rem]">
                {applications.filter((a) => a.status === t.id).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {filteredApplications.length === 0 ? (
        <div className="text-center py-14">
          <div className="text-[2.8rem] mb-3 opacity-25">📭</div>
          <div className="font-bold text-[0.93rem] mb-2">
            {applications.length === 0
              ? "No applications yet"
              : "Nothing in this category"}
          </div>
          <p className="text-nav text-[0.8rem] mb-5">
            {applications.length === 0
              ? "Start applying to jobs that match your skills."
              : "Coba tab lain."}
          </p>
          {applications.length === 0 && (
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 bg-violet hover:bg-violet text-onpri font-bold px-5 py-[9px] rounded-full text-[0.83rem] no-underline transition-all">
              Find Jobs <ArrowUpRight size={14} />
            </Link>
          )}
        </div>
      ) : (
        filteredApplications.map((app, i) => (
          <AppCard key={app.id} app={app} index={i} />
        ))
      )}
    </div>
  );
}
