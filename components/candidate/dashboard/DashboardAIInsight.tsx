"use client";

// app/dashboard/candidate/_components/AiInsightCard.tsx
// CSR — interactive expand/collapse, radial progress animations

import { withAlpha } from "@/lib/colorAlpha";
import { useState } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Brain,
  FileText,
  Clock,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Sparkles,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CvAnalysis } from "@/types/candidate/dashboard";
import { timeAgo } from "@/lib/utils";

// ── Radial Score ──────────────────────────────────────────────────────────────
function RadialScore({
  score,
  size = 80,
  strokeWidth = 6,
  color = "var(--c-pri)",
  label,
}: {
  score: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
}) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-1">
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
      {label && (
        <span className="text-[0.65rem] text-nav font-medium tracking-wide">
          {label}
        </span>
      )}
    </div>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────
function CvEmptyState() {
  return (
    <div className="bg-canvas border border-dashed border-rule rounded-[24px] px-6 py-5 mb-5 flex items-center gap-4">
      <div className="w-11 h-11 rounded-[12px] bg-violet/[0.05] border border-rule flex items-center justify-center text-violet/30 flex-shrink-0">
        <Brain size={20} />
      </div>
      <div className="flex-1">
        <p className="text-[0.88rem] font-bold mb-1">CV not analyzed by AI yet</p>
        <p className="text-[0.74rem] text-nav leading-relaxed">
          Upload your CV to get a Resume Score, ATS Score, skill extraction, strengths, and improvement suggestions from AI.</p>
      </div>
      <Button
        asChild
        className="bg-violet hover:bg-violet text-onpri font-bold text-[0.8rem] px-4 py-2 rounded-full flex-shrink-0">
        <Link href="/analyze" className="inline-flex items-center gap-2">
          <Upload size={13} /> Upload CV
        </Link>
      </Button>
    </div>
  );
}

// ── Main Card ─────────────────────────────────────────────────────────────────
export function DashboardAIInsight({ cv }: { cv: CvAnalysis | null }) {
  const [expanded, setExpanded] = useState(false);

  if (!cv) return <CvEmptyState />;

  const getScoreLabel = (score: number) => {
    if (score >= 85) return { label: "Excellent", color: "var(--c-pri)" };
    if (score >= 70) return { label: "Good", color: "var(--c-info)" };
    if (score >= 55) return { label: "Fair", color: "var(--c-amber)" };
    return { label: "Needs Work", color: "var(--c-bad)" };
  };
  const overall = getScoreLabel(cv.overall_score);

  const strengths = cv.strengths ?? [];
  const improvements = cv.improvements ?? [];
  const hasInsights = strengths.length > 0 || improvements.length > 0;

  return (
    <div className="bg-canvas border border-rule rounded-[24px] overflow-hidden mb-5 min-w-0 max-w-full">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 bg-soft">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-[8px] bg-violet/15 flex items-center justify-center">
              <Brain size={14} className="text-violet" />
            </div>
            <span className="font-bold text-[0.88rem] text-ink">
              AI Resume Analysis
            </span>
            <span
              className="px-2 py-[2px] rounded-full text-[0.62rem] font-bold uppercase tracking-wider"
              style={{
                background: `${withAlpha(overall.color,"18")}`,
                color: overall.color,
                border: `1px solid ${withAlpha(overall.color,"25")}`,
              }}>
              {overall.label}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {cv.file_name && (
              <div className="flex items-center gap-1 text-[0.7rem] text-nav">
                <FileText size={11} />
                <span className="truncate max-w-[140px]">{cv.file_name}</span>
                <span className="opacity-40">·</span>
                <Clock size={10} />
                <span>{timeAgo(cv.created_at)}</span>
              </div>
            )}
            <Button
              variant="outline"
              asChild
              className="h-7 px-3 text-[0.73rem] border-rule text-violet hover:border-violet/40 bg-transparent rounded-[7px] gap-1">
              <Link href="/analyze">
                <RefreshCw size={11} /> Update
              </Link>
            </Button>
          </div>
        </div>

        {/* Score rings + category bars */}
        <div className="flex items-center gap-6">
          <RadialScore
            score={cv.resume_score}
            size={88}
            strokeWidth={7}
            color="var(--c-pri)"
            label="Resume"
          />
          <RadialScore
            score={cv.ats_score}
            size={72}
            strokeWidth={6}
            color="#F2A33A"
            label="ATS"
          />
          <RadialScore
            score={cv.overall_score}
            size={72}
            strokeWidth={6}
            color="#ffb900"
            label="Overall"
          />

          <div className="flex-1 min-w-0">
            {((cv.categories ?? []).length > 0
              ? cv.categories!
              : [
                  { label: "Resume Score", score: cv.resume_score },
                  { label: "ATS Compatibility", score: cv.ats_score },
                  { label: "Overall Quality", score: cv.overall_score },
                ]
            )
              .slice(0, 4)
              .map((cat) => (
                <div
                  key={cat.label}
                  className="flex items-center gap-3 mb-[9px] last:mb-0">
                  <span className="text-[0.71rem] text-nav w-[110px] shrink-0 truncate">
                    {cat.label}
                  </span>
                  <div className="flex-1 h-[4px] rounded-full bg-ink/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${cat.score}%`,
                        background:
                          cat.score >= 75
                            ? "linear-gradient(90deg,#0E5C52,#0073ea)"
                            : cat.score >= 55
                              ? "linear-gradient(90deg,#ffb900,#ffb900)"
                              : "linear-gradient(90deg,#df2f4a,#df2f4a)",
                        transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
                      }}
                    />
                  </div>
                  <span
                    className="text-[0.71rem] font-bold w-7 text-right"
                    style={{
                      color:
                        cat.score >= 75
                          ? "var(--c-pri)"
                          : cat.score >= 55
                            ? "#ffb900"
                            : "#df2f4a",
                    }}>
                    {cat.score}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Skill chips */}
        {(cv.extracted_skills?.length ?? 0) > 0 && (
          <div className="flex flex-wrap gap-[5px] mt-3">
            {cv.extracted_skills!.slice(0, 8).map((s) => (
              <div
                key={s.name}
                className="flex items-center gap-[5px] px-[8px] py-[3px] rounded-[5px] text-[0.67rem] bg-violet/[0.08] border border-rule">
                <span className="text-violet">{s.name}</span>
                {s.level > 0 && (
                  <div className="w-[28px] h-[3px] rounded-full bg-ink/[0.08]">
                    <div
                      className="h-full rounded-full bg-violet"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
            {cv.extracted_skills!.length > 8 && (
              <span className="px-[8px] py-[3px] text-[0.67rem] text-nav">
                +{cv.extracted_skills!.length - 8} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Expandable insights */}
      {hasInsights && (
        <>
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between px-5 py-[10px] text-[0.75rem] text-nav hover:text-ink transition-colors border-t border-rule bg-transparent cursor-pointer">
            <span className="flex items-center gap-2">
              <Sparkles size={12} className="text-violet" />
              Detail AI Insights ({strengths.length + improvements.length} poin)
            </span>
            <ChevronDown
              size={14}
              style={{
                transform: expanded ? "rotate(180deg)" : "rotate(0)",
                transition: "transform 0.2s",
              }}
            />
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden">
                <div className="px-5 pb-5 grid grid-cols-2 gap-4">
                  {strengths.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1 mb-2 text-[0.72rem] font-bold text-violet">
                        <CheckCircle2 size={12} /> CV Strengths
                      </div>
                      <div className="space-y-[6px]">
                        {strengths.slice(0, 4).map((s, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-[0.73rem] text-nav">
                            <div className="w-[5px] h-[5px] rounded-full bg-violet/60 mt-[5px] flex-shrink-0" />
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {improvements.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1 mb-2 text-[0.72rem] font-bold text-[var(--c-amber)]">
                        <AlertCircle size={12} /> Improvement Suggestions
                      </div>
                      <div className="space-y-[6px]">
                        {improvements.slice(0, 4).map((s, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-[0.73rem] text-nav">
                            <div className="w-[5px] h-[5px] rounded-full bg-[#ffb900]/60 mt-[5px] flex-shrink-0" />
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
