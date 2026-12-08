"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { getColor, timeAgo } from "@/lib/utils";
import { Briefcase, Building2, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import type { Job } from "@/types/jobs";
import { DEFAULT_TYPE_STYLE, TYPE_STYLES } from "@/constants/jobs";
import type { UserRole } from "@/hooks/main/useUserRole";

export default function JobsCard({
  job,
  role,
}: {
  job: Job;
  role?: UserRole;
}) {
  if (!job) return null;

  const isHR = role === "hr";
  const color = getColor(Number(job.id));
  const typeStyle = TYPE_STYLES[job.type ?? ""] ?? DEFAULT_TYPE_STYLE;

  const meta = [
    { icon: MapPin, label: job.location },
    {
      icon: Clock,
      label: job.created_at ? timeAgo(job.created_at) : undefined,
    },
    { icon: Briefcase, label: job.salary },
  ].filter((m) => Boolean(m.label));

  return (
    <div className="group relative bg-surface border border-edge rounded-[24px] p-6 flex flex-col gap-3 transition-all duration-300 hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)] hover:-translate-y-[2px] overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div
            className="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 border border-ink/[0.08]"
            style={{ background: `${withAlpha(color,"18")}`, color }}>
            <Building2 size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="text-[16px] font-medium text-ink leading-snug truncate">
              {job.title ?? "—"}
            </h3>
            <p className="text-xs text-nav mt-0.5">
              {job.companies?.name ?? "Unknown company"}
            </p>
          </div>
        </div>
        {job.type && (
          <span
            className={`text-[11px] font-medium px-2.5 py-1 rounded-full border whitespace-nowrap flex-shrink-0 ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border}`}>
            {job.type}
          </span>
        )}
      </div>

      {meta.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {meta.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="flex items-center gap-1.5 text-xs text-nav">
              <Icon size={12} /> {label}
            </span>
          ))}
        </div>
      )}

      {job.description && (
        <p className="text-xs text-nav leading-relaxed line-clamp-2">
          {job.description}
        </p>
      )}

      {(job.skills ?? []).length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {(job.skills ?? []).map((s) => (
            <span
              key={s}
              className="text-[11px] text-ink bg-ink/[0.04] border border-ink/[0.08] px-2 py-0.5 rounded-[6px] transition-all duration-200 hover:border-violet/35 hover:text-violet cursor-default">
              {s}
            </span>
          ))}
        </div>
      )}

      <hr className="border-rule -mx-1" />

      <div className="flex gap-2 mt-auto">
        {isHR ? (
          // HR accounts can only review listings, not apply to them
          <Link
            href={`/jobs/${job.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 h-10 rounded-[160px] border border-ink text-ink text-[14px] no-underline hover:bg-ink/5 transition-all">
            View Details
          </Link>
        ) : (
          <>
            <Link
              href={`/jobs/${job.id}`}
              className="flex-1 flex items-center justify-center gap-1.5 h-10 rounded-[160px] border border-ink text-ink text-[14px] no-underline hover:bg-ink/5 transition-all">
              Details
            </Link>
            <Link
              href={`/jobs/${job.id}`}
              className="flex-1 flex items-center justify-center h-10 rounded-[160px] bg-violet text-onpri text-[14px] no-underline hover:opacity-90 transition-all">
              Apply Now →
            </Link>
          </>
        )}
      </div>
    </div>
  );
}