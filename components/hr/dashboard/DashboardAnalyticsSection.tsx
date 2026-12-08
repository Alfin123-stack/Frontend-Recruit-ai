"use client";

import { useMemo } from "react";
import { m as motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

import {
  BarChart2,
  Brain,
  Target,
  PieChart,
  Inbox,
  Eye,
  Star,
  XCircle,
  Briefcase,
  Award,
} from "lucide-react";
import { getScoreColor, getScoreGradient } from "@/lib/helpers/hr/dashboard";

import type { TooltipProps } from "recharts";
import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";
import { CandidateUI, JobGroup } from "@/types/hr/dashboard";

type CustomTooltipProps = TooltipProps<ValueType, NameType> & {
  active?: boolean;
  payload?: Array<{
    color?: string;
    name?: string;
    value?: ValueType;
  }>;
  label?: string;
};

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-[10px] px-3 py-2 text-[0.72rem] font-semibold shadow-xl"
      style={{
        background: "var(--c-surface)",
        border: "1px solid rgba(14,92,82,0.25)",
        color: "var(--c-ink)",
      }}>
      <div className="text-nav mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: p.color }}
          />
          <span style={{ color: p.color }}>
            {p.name}: <b>{p.value}</b>
          </span>
        </div>
      ))}
    </div>
  );
}

// ── Donut Segment ─────────────────────────────────────────────────────────────
type DonutSegment = {
  value: number;
  color: string;
  label: string;
};

type DonutPath = {
  d: string;
  color: string;
};

function DonutChart({
  segments,
  size = 120,
  centerLabel,
  centerSub,
}: {
  segments: DonutSegment[];
  size?: number;
  centerLabel?: string;
  centerSub?: string;
}) {
  const paths = useMemo((): DonutPath[] => {
    const total = segments.reduce((a, s) => a + s.value, 0) || 1;
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 10;
    const ri = r - 16;

    // ✅ uses reduce — no reassignment, angle is accumulated in the accumulator
    return segments.reduce<{ paths: DonutPath[]; angle: number }>(
      (acc, seg) => {
        const sweep = (seg.value / total) * 2 * Math.PI;
        if (sweep < 0.001) return acc;

        const ea = acc.angle + sweep;
        const x1 = cx + r * Math.cos(acc.angle);
        const y1 = cy + r * Math.sin(acc.angle);
        const x2 = cx + r * Math.cos(ea);
        const y2 = cy + r * Math.sin(ea);
        const xi1 = cx + ri * Math.cos(acc.angle);
        const yi1 = cy + ri * Math.sin(acc.angle);
        const xi2 = cx + ri * Math.cos(ea);
        const yi2 = cy + ri * Math.sin(ea);
        const lg = sweep > Math.PI ? 1 : 0;
        const d = `M${x1} ${y1} A${r} ${r} 0 ${lg} 1 ${x2} ${y2} L${xi2} ${yi2} A${ri} ${ri} 0 ${lg} 0 ${xi1} ${yi1}Z`;

        return {
          paths: [...acc.paths, { d, color: seg.color }],
          angle: ea, // ✅ not a reassign — new value in the accumulator
        };
      },
      { paths: [], angle: -Math.PI / 2 },
    ).paths;
  }, [segments, size]);

  const cx = size / 2;
  const cy = size / 2;
  const ri = size / 2 - 10 - 16;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ flexShrink: 0 }}
      aria-hidden="true">
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.color} opacity={0.85} />
      ))}
      <circle cx={cx} cy={cy} r={ri - 1} fill="var(--c-surface)" />
      {centerLabel && (
        <>
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fill="var(--c-ink)"
            fontSize="14"
            fontWeight="800">
            {centerLabel}
          </text>
          {centerSub && (
            <text
              x={cx}
              y={cy + 13}
              textAnchor="middle"
              fill="var(--c-muted)"
              fontSize="9">
              {centerSub}
            </text>
          )}
        </>
      )}
    </svg>
  );
}

// ── Stat Item ─────────────────────────────────────────────────────────────────
type StatItem = {
  label: string;
  val: number;
  color: string;
};

// ── Total Overview Panel ──────────────────────────────────────────────────────
function TotalOverview({
  total,
  shortlisted,
  inReview,
  totalInterviews,
  totalRejected,
  totalHired,
}: {
  total: number;
  shortlisted: number;
  inReview: number;
  totalInterviews: number;
  totalRejected: number;
  totalHired: number;
}) {
  // FIX: the second segment used to be labeled "Interview" — wrong. `inReview`
  // is computed in DashboardClient.tsx as the number of candidates with status
  // "review" (candidates.filter(c => c.status === "review").length), not the
  // number of scheduled interviews. Worse, statItems below (the
  // "Interview" row) correctly uses `totalInterviews` (from
  // interviews.length) — so there used to be 2 DIFFERENT numbers both
  // labeled "Interview" in the same panel. The label here is fixed
  // to "In Review", consistent with the already-correct label in
  // HiringPipeline (line 293) and constants/candidates.ts STATUS_TABS.
  const donutSegments: DonutSegment[] = [
    { value: shortlisted, color: "var(--c-pri)", label: "Shortlisted" },
    { value: inReview, color: "var(--c-info)", label: "In Review" },
    { value: totalRejected, color: "var(--c-bad)", label: "Rejected" },
    {
      value: Math.max(0, total - shortlisted - inReview - totalRejected),
      color: "#F2A33A",
      label: "Applied",
    },
  ];

  const statItems: StatItem[] = [
    { label: "Shortlisted", val: shortlisted, color: "var(--c-pri)" },
    { label: "Applicants", val: total, color: "#F2A33A" },
    { label: "Interview", val: totalInterviews, color: "var(--c-amber)" },
    { label: "Rejected", val: totalRejected, color: "var(--c-bad)" },
    { label: "Hired", val: totalHired, color: "var(--c-info)" },
  ];

  return (
    <div className="bg-canvas border border-rule rounded-[24px] p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-[6px] bg-[#0073ea]/15 flex items-center justify-center">
          <PieChart size={12} className="text-[var(--c-info)]" aria-hidden="true" />
        </div>
        <span className="font-bold text-[0.82rem] text-ink">
          Total Overview
        </span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <DonutChart
          segments={donutSegments}
          size={110}
          centerLabel={String(total)}
          centerSub="Total"
        />
        <div className="w-full space-y-2">
          {statItems.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-[7px] h-[7px] rounded-full flex-shrink-0"
                  style={{ background: item.color }}
                  aria-hidden="true"
                />
                <span className="text-[0.68rem] text-nav">
                  {item.label}
                </span>
              </div>
              <span
                className="text-[0.75rem] font-black"
                style={{ color: item.color }}>
                {item.val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Pipeline Stage ────────────────────────────────────────────────────────────
type PipelineStage = {
  label: string;
  count: number;
  color: string;
  Icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
};

type MetricItem = {
  label: string;
  val: string;
  color: string;
};

// ── Hiring Pipeline ───────────────────────────────────────────────────────────
function HiringPipeline({
  total,
  inReview,
  shortlisted,
  totalRejected,
  totalHired,
}: {
  total: number;
  inReview: number;
  shortlisted: number;
  totalRejected: number;
  totalHired: number;
}) {
  const stages: PipelineStage[] = [
    { label: "Applied", count: total, color: "var(--c-pri)", Icon: Inbox },
    { label: "In Review", count: inReview, color: "var(--c-info)", Icon: Eye },
    { label: "Shortlisted", count: shortlisted, color: "#F2A33A", Icon: Star },
    { label: "Hired", count: totalHired, color: "var(--c-amber)", Icon: Award },
    {
      label: "Rejected",
      count: totalRejected,
      color: "var(--c-bad)",
      Icon: XCircle,
    },
  ];

  const metrics: MetricItem[] = [
    {
      label: "Conversion",
      val: `${total ? Math.round((shortlisted / total) * 100) : 0}%`,
      color: "var(--c-pri)",
    },
    {
      label: "Hire Rate",
      val: `${total ? Math.round((totalHired / total) * 100) : 0}%`,
      color: "var(--c-amber)",
    },
    {
      label: "Rejection",
      val: `${total ? Math.round((totalRejected / total) * 100) : 0}%`,
      color: "var(--c-bad)",
    },
  ];

  return (
    <div className="bg-canvas border border-rule rounded-[24px] p-5 h-full">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-6 h-6 rounded-[6px] bg-violet/15 flex items-center justify-center">
          <BarChart2
            size={12}
            className="text-violet"
            aria-hidden="true"
          />
        </div>
        <span className="font-bold text-[0.82rem] text-ink">
          Hiring Pipeline
        </span>
      </div>
      <div className="space-y-3">
        {stages.map((s, i) => (
          <div key={s.label} className="flex items-center gap-3">
            <s.Icon size={13} style={{ color: s.color, flexShrink: 0 }} />
            <div className="w-[72px] text-[0.7rem] font-semibold text-nav flex-shrink-0">
              {s.label}
            </div>
            <div className="flex-1 h-[5px] rounded-full bg-ink/[0.04] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: total ? `${(s.count / total) * 100}%` : "0%",
                }}
                transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ background: s.color }}
              />
            </div>
            <span
              className="text-[0.82rem] font-black w-6 text-right flex-shrink-0"
              style={{ color: s.color }}>
              {s.count}
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-ink/[0.04]">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="text-center py-3 rounded-[10px] bg-ink/[0.025] border border-ink/[0.05]">
            <div className="text-base font-black" style={{ color: m.color }}>
              {m.val}
            </div>
            <div className="text-[0.6rem] text-nav mt-[2px]">
              {m.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Chart Data Types ──────────────────────────────────────────────────────────
type WeeklyDataPoint = {
  day: string;
  label: string;
  Applications: number;
  Shortlist: number;
};

type ScoreBucket = {
  range: string;
  min: number;
  max: number;
  count: number;
  color: string;
};

type RadarDataPoint = {
  position: string;
  "Avg Score": number;
  Match: number;
};

type LegendItem = {
  color: string;
  label: string;
};

// ── Weekly Applications Area Chart ───────────────────────────────────────────
function WeeklyApplicationsChart({
  candidates,
}: {
  candidates: CandidateUI[];
}) {
  const data: WeeklyDataPoint[] = useMemo(() => {
    const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - 6 + i);
      const dateStr = date.toDateString();
      const dayCandidates = candidates.filter(
        (c) => new Date(c.createdAt).toDateString() === dateStr,
      );
      return {
        day: DAY_LABELS[date.getDay()],
        label: `${DAY_LABELS[date.getDay()]} ${date.getDate()}`,
        Applications: dayCandidates.length,
        Shortlist: dayCandidates.filter((c) => c.status === "shortlisted")
          .length,
      };
    });
  }, [candidates]);

  const legends: LegendItem[] = [
    { color: "var(--c-pri)", label: "Incoming Applications" },
    { color: "var(--c-info)", label: "Shortlisted" },
  ];

  return (
    <div className="bg-canvas border border-rule rounded-[24px] p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-[6px] bg-violet/15 flex items-center justify-center">
          <BarChart2
            size={12}
            className="text-violet"
            aria-hidden="true"
          />
        </div>
        <span className="font-bold text-[0.82rem] text-ink">
          Weekly Application Trend
        </span>
        <span className="ml-auto text-[0.65rem] text-nav">
          last 7 days
        </span>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart
          data={data}
          margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
          <defs>
            <linearGradient id="gradLamaran" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--c-pri)" stopOpacity={0.25} />
              <stop offset="95%" stopColor="var(--c-pri)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradShortlist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0073ea" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#0073ea" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="color-mix(in srgb, var(--c-ink) 4%, transparent)"
            vertical={false}
          />
          <XAxis
            minTickGap={12}
            dataKey="label"
            tick={{ fill: "var(--c-muted)", fontSize: 10, fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "var(--c-muted)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: "color-mix(in srgb, var(--c-pri) 15%, transparent)", strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="Applications"
            stroke="var(--c-pri)"
            strokeWidth={2}
            fill="url(#gradLamaran)"
            dot={{ fill: "var(--c-pri)", r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "var(--c-pri)" }}
          />
          <Area
            type="monotone"
            dataKey="Shortlist"
            stroke="#0073ea"
            strokeWidth={2}
            fill="url(#gradShortlist)"
            dot={{ fill: "#0073ea", r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#0073ea" }}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex items-center gap-4 mt-2">
        {legends.map((l) => (
          <div
            key={l.label}
            className="flex items-center gap-1 text-[0.62rem] text-nav">
            <div
              className="w-[18px] h-[2px] rounded-full"
              style={{ background: l.color }}
              aria-hidden="true"
            />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Score Distribution Bar Chart ──────────────────────────────────────────────
function ScoreDistributionChart({ candidates }: { candidates: CandidateUI[] }) {
  const data: ScoreBucket[] = useMemo(() => {
    const buckets: ScoreBucket[] = [
      { range: "0-20", min: 0, max: 20, count: 0, color: "var(--c-bad)" },
      { range: "21-40", min: 21, max: 40, count: 0, color: "var(--c-amber)" },
      { range: "41-60", min: 41, max: 60, count: 0, color: "var(--c-amber)" },
      { range: "61-80", min: 61, max: 80, count: 0, color: "var(--c-info)" },
      { range: "81-100", min: 81, max: 100, count: 0, color: "var(--c-pri)" },
    ];
    candidates.forEach((c) => {
      const bucket = buckets.find(
        (b) => c.resumeScore >= b.min && c.resumeScore <= b.max,
      );
      if (bucket) bucket.count++;
    });
    return buckets;
  }, [candidates]);

  return (
    <div className="bg-canvas border border-rule rounded-[24px] p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-[6px] bg-quote-pink/15 flex items-center justify-center">
          <Brain size={12} className="text-violet" aria-hidden="true" />
        </div>
        <span className="font-bold text-[0.82rem] text-ink">
          Distribusi AI Score
        </span>
        <span className="ml-auto text-[0.65rem] text-nav">
          all candidates
        </span>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart
          data={data}
          margin={{ top: 4, right: 4, left: -28, bottom: 0 }}
          barCategoryGap="30%">
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="color-mix(in srgb, var(--c-ink) 4%, transparent)"
            vertical={false}
          />
          <XAxis
            minTickGap={12}
            dataKey="range"
            tick={{ fill: "var(--c-muted)", fontSize: 10, fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "var(--c-muted)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "color-mix(in srgb, var(--c-ink) 3%, transparent)" }}
          />
          <Bar dataKey="count" name="Candidates" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Radar Chart ───────────────────────────────────────────────────────────────
function JobRadarChart({ jobGroups }: { jobGroups: JobGroup[] }) {
  const data: RadarDataPoint[] = useMemo(
    () =>
      jobGroups.slice(0, 6).map((g) => ({
        position: g.title.length > 12 ? g.title.slice(0, 12) + "…" : g.title,
        "Avg Score": g.avgScore,
        Match:
          g.allCandidates.length > 0
            ? Math.round(
                g.allCandidates.reduce((a, c) => a + c.matchScore, 0) /
                  g.allCandidates.length,
              )
            : 0,
      })),
    [jobGroups],
  );

  const legends: LegendItem[] = [
    { color: "var(--c-pri)", label: "Avg AI Score" },
    { color: "#F2A33A", label: "Avg Match" },
  ];

  if (data.length === 0) return null;

  return (
    <div className="bg-canvas border border-rule rounded-[24px] p-5">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 rounded-[6px] bg-[#ffb900]/15 flex items-center justify-center">
          <Target size={12} className="text-[var(--c-amber)]" aria-hidden="true" />
        </div>
        <span className="font-bold text-[0.82rem] text-ink">
          AI Score vs Match per Posisi
        </span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <RadarChart
          data={data}
          margin={{ top: 8, right: 24, left: 24, bottom: 8 }}>
          <PolarGrid stroke="color-mix(in srgb, var(--c-ink) 7%, transparent)" />
          <PolarAngleAxis
            dataKey="position"
            tick={{ fill: "var(--c-muted)", fontSize: 9, fontWeight: 600 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Radar
            name="Avg Score"
            dataKey="Avg Score"
            stroke="var(--c-pri)"
            fill="var(--c-pri)"
            fillOpacity={0.12}
            strokeWidth={2}
            dot={{ fill: "var(--c-pri)", r: 3 }}
          />
          <Radar
            name="Match"
            dataKey="Match"
            stroke="#F2A33A"
            fill="#F2A33A"
            fillOpacity={0.1}
            strokeWidth={2}
            dot={{ fill: "#F2A33A", r: 3 }}
          />
        </RadarChart>
      </ResponsiveContainer>
      <div className="flex items-center justify-center gap-4 mt-1">
        {legends.map((l) => (
          <div
            key={l.label}
            className="flex items-center gap-1 text-[0.62rem] text-nav">
            <div
              className="w-[18px] h-[2px] rounded-full"
              style={{ background: l.color }}
              aria-hidden="true"
            />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Table Header ──────────────────────────────────────────────────────────────
const TABLE_HEADERS = ["Position", "Total", "Score"] as const;

// ── Job Ads Table ─────────────────────────────────────────────────────────────
function JobAdsTable({ jobGroups }: { jobGroups: JobGroup[] }) {
  return (
    <div className="bg-canvas border border-rule rounded-[24px] overflow-hidden">
      <div className="px-5 py-4 border-b border-ink/[0.04] flex items-center gap-2">
        <div className="w-6 h-6 rounded-[6px] bg-violet/15 flex items-center justify-center">
          <Briefcase
            size={12}
            className="text-violet"
            aria-hidden="true"
          />
        </div>
        <span className="font-bold text-[0.82rem] text-ink">
          Active Jobs
        </span>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-ink/20">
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
          {jobGroups.length === 0 ? (
            <tr>
              <td
                colSpan={3}
                className="px-4 py-8 text-center text-[0.75rem] text-nav">
                No active jobs yet
              </td>
            </tr>
          ) : (
            jobGroups.map((g) => (
              <tr
                key={g.title}
                className="border-t border-ink/[0.04] hover:bg-ink/[0.02] transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: g.color }}
                      aria-hidden="true"
                    />
                    <span className="text-[0.72rem] font-semibold text-ink truncate max-w-[110px]">
                      {g.title}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-[0.78rem] font-black text-ink">
                    {g.allCandidates.length}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <div className="w-7 h-1 rounded-full bg-ink/[0.05] overflow-hidden flex-shrink-0">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${g.avgScore}%`,
                          background: getScoreGradient(g.avgScore),
                        }}
                      />
                    </div>
                    <span
                      className="text-[0.72rem] font-bold"
                      style={{ color: getScoreColor(g.avgScore) }}>
                      {g.avgScore}
                    </span>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// ── Analytics Section Props ───────────────────────────────────────────────────
type AnalyticsSectionProps = {
  candidates: CandidateUI[];
  jobGroups: JobGroup[];
  total: number;
  shortlisted: number;
  inReview: number;
  totalInterviews: number;
  totalRejected: number;
  totalHired: number;
};

// ── Analytics Section ─────────────────────────────────────────────────────────
export function AnalyticsSection({
  candidates,
  jobGroups,
  total,
  shortlisted,
  inReview,
  totalInterviews,
  totalRejected,
  totalHired,
}: AnalyticsSectionProps) {
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1.5fr" }}>
        <TotalOverview
          total={total}
          shortlisted={shortlisted}
          inReview={inReview}
          totalInterviews={totalInterviews}
          totalRejected={totalRejected}
          totalHired={totalHired}
        />
        <HiringPipeline
          total={total}
          inReview={inReview}
          shortlisted={shortlisted}
          totalRejected={totalRejected}
          totalHired={totalHired}
        />
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <WeeklyApplicationsChart candidates={candidates} />
        <ScoreDistributionChart candidates={candidates} />
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <JobRadarChart jobGroups={jobGroups} />
        <JobAdsTable jobGroups={jobGroups} />
      </div>
    </div>
  );
}