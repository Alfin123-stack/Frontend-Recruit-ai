"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { JobMeta } from "@/types/candidates";
import { Briefcase, MapPin } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// OPENING CARD
// ─────────────────────────────────────────────────────────────────────────────
function OpeningCard({
  job,
  count,
  color,
  todayCount,
}: {
  job: string;
  count: number;
  color: string;
  todayCount: number;
}) {
  return (
    <div
      className="rounded-[14px] p-4 flex flex-col gap-3 flex-shrink-0 w-[200px] cursor-pointer transition-all"
      style={{
        background: "var(--c-soft)",
        border: "1px solid rgba(14,92,82,0.12)",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.border = `1px solid ${withAlpha(color,"30")}`)
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.border = "1px solid rgba(14,92,82,0.12)")
      }>
      <div className="flex items-center justify-between">
        <div
          className="w-9 h-9 rounded-[10px] flex items-center justify-center"
          style={{ background: `${withAlpha(color,"15")}`, border: `1px solid ${withAlpha(color,"30")}` }}>
          <Briefcase size={14} style={{ color }} />
        </div>
        <span className="text-[10px] text-nav">2 days left</span>
      </div>
      <div>
        <div className="font-bold text-ink text-[13px] leading-tight line-clamp-2">
          {job}
        </div>
        <div className="flex items-center gap-1 mt-[2px]">
          <MapPin size={10} style={{ color: "var(--c-muted)" }} />
          <span className="text-[11px] text-nav">Jakarta</span>
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div
            className="font-semibold text-[22px] leading-none"
            style={{ color }}>
            {count}
          </div>
          <div className="text-[10px] text-nav mt-[2px]">Applicants</div>
        </div>
        {todayCount > 0 && (
          <span
            className="text-[10px] font-bold px-2 py-[3px] rounded-full"
            style={{
              background: `${withAlpha(color,"12")}`,
              color,
              border: `1px solid ${withAlpha(color,"25")}`,
            }}>
            +{todayCount} today
          </span>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CANDIDATES OPENINGS SECTION
// Props: jobMetas passed from CandidatesTable after data is fetched
// ─────────────────────────────────────────────────────────────────────────────
export default function CandidatesOpeningsSection({
  jobMetas,
}: {
  jobMetas: JobMeta[];
}) {
  return (
    <div
      className="flex-shrink-0 px-6 pt-5 pb-4"
      style={{ borderBottom: "1px solid rgba(14,92,82,0.1)" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="font-medium tracking-[-0.02em] text-ink text-[15px]">
            Current Openings
          </h2>
          <span
            className="text-[12px] px-2 py-[2px] rounded-full font-bold"
            style={{
              background: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
              color: "var(--c-pri)",
              border: "1px solid rgba(14,92,82,0.2)",
            }}>
            {jobMetas.length}
          </span>
        </div>
      </div>

      {/* Scrollable cards */}
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
        {jobMetas.slice(0, 5).map((job) => (
          <OpeningCard
            key={job.key}
            job={job.label}
            count={job.count}
            color={job.color}
            todayCount={job.todayCount}
          />
        ))}
        {jobMetas.length === 0 && (
          <p className="text-[13px] text-nav py-4">
            No active job openings yet.
          </p>
        )}
      </div>
    </div>
  );
}
