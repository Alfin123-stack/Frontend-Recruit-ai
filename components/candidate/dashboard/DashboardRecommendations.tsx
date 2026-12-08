"use client";

// app/dashboard/candidate/_components/RecommendationsPanel.tsx
// Recommendation data is already computed in DashboardShell (memoized from server data)
// This component is purely presentational + UploadCtaCard below

import { withAlpha } from "@/lib/colorAlpha";
import Link from "next/link";
import {
  Zap,
  Building2,
  MapPin,
  Brain,
  ChevronRight,
  ExternalLink,
  Layers,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { JobRecommendation } from "@/hooks/dashboard/candidate/useDashboardDerived";

// ── Recommendations Panel ─────────────────────────────────────────────────────
interface DashboardRecommendationsProps {
  recommendations: JobRecommendation[];
  hasCv: boolean;
}

export function DashboardRecommendations({
  recommendations,
  hasCv,
}: DashboardRecommendationsProps) {
  return (
    <div className="bg-canvas border border-rule rounded-[24px] p-5 mb-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-[8px] bg-violet/15 flex items-center justify-center">
          <Zap size={13} className="text-violet" />
        </div>
        <span className="font-bold text-[0.88rem]">AI Recommendations</span>
      </div>

      {!hasCv ? (
        <div className="text-center py-5">
          <div className="w-10 h-10 rounded-full bg-violet/[0.06] border border-dashed border-rule flex items-center justify-center mx-auto mb-3">
            <Brain size={16} className="text-violet/30" />
          </div>
          <p className="text-[0.75rem] text-nav">
            Upload your CV so AI can recommend matching jobs.
          </p>
          <Link
            href="/analyze"
            className="inline-flex items-center gap-1 mt-3 text-violet text-[0.75rem] font-semibold no-underline hover:opacity-75">
            Upload CV <ChevronRight size={12} />
          </Link>
        </div>
      ) : recommendations.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-[0.75rem] text-nav">
            No recommendations right now. Try applying to more jobs.
          </p>
        </div>
      ) : (
        <>
          {recommendations.map((r, i) => {
            const matchColor =
              r.match >= 75 ? "var(--c-pri)" : r.match >= 50 ? "#ffb900" : "#df2f4a";
            return (
              <Link
                key={r.id}
                href={`/jobs/${r.id}`}
                className={`block py-3 no-underline group ${i < recommendations.length - 1 ? "border-b border-ink/[0.05]" : ""}`}>
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-[8px] flex items-center justify-center flex-shrink-0 mt-[2px]"
                    style={{ background: `${withAlpha(r.color,"15")}`, color: r.color }}>
                    <Building2 size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-[2px]">
                      <span className="text-[0.82rem] font-semibold text-ink group-hover:text-violet transition-colors truncate">
                        {r.title}
                      </span>
                      <span
                        className="text-[0.73rem] font-bold flex-shrink-0"
                        style={{ color: matchColor }}>
                        {r.match}%
                      </span>
                    </div>
                    <div className="text-[0.7rem] text-nav mb-[6px]">
                      {r.company}
                    </div>
                    <div className="h-[3px] rounded-full bg-ink/[0.05] overflow-hidden mb-2">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${r.match}%`,
                          background: matchColor,
                          transition: "width 1s ease",
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {r.location && (
                        <span className="flex items-center gap-[3px] text-[0.63rem] text-nav">
                          <MapPin size={9} /> {r.location}
                        </span>
                      )}
                      {r.skills.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="px-[5px] py-[1px] rounded-[3px] text-[0.62rem] bg-violet/[0.07] text-violet border border-rule">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronRight
                    size={13}
                    className="text-nav flex-shrink-0 mt-1 group-hover:text-violet transition-colors"
                  />
                </div>
              </Link>
            );
          })}
          <Link
            href="/dashboard/candidate/matches"
            className="flex items-center justify-center gap-1 mt-3 text-violet text-[0.78rem] font-semibold no-underline hover:opacity-75">
            View all matches <ExternalLink size={11} />
          </Link>
        </>
      )}
    </div>
  );
}

// ── Upload CTA Card ───────────────────────────────────────────────────────────
export function DashboardUploadCTA({ hasCv }: { hasCv: boolean }) {
  return (
    <div className="bg-soft border border-rule rounded-[24px] p-5 text-center">
      <div className="w-10 h-10 rounded-full bg-violet/10 border border-rule flex items-center justify-center mx-auto mb-3">
        <Layers size={16} className="text-violet" />
      </div>
      <div className="font-bold text-[0.88rem] mb-[6px]">
        {hasCv ? "Update Your CV" : "Analyze Your CV"}
      </div>
      <p className="text-nav text-[0.75rem] leading-[1.6] mb-4">
        {hasCv
          ? "Upload your latest CV for AI re-analysis and more accurate matching."
          : "Upload your CV for a Resume Score, ATS Score, and personalized job recommendations from AI."}
      </p>
      <Button
        asChild
        className="w-full bg-violet hover:bg-violet hover:shadow-[0_4px_16px_rgba(14,92,82,0.3)] text-onpri font-bold text-[0.82rem] py-[9px] rounded-full transition-all">
        <Link
          href="/analyze"
          className="inline-flex items-center justify-center gap-2">
          <Upload size={13} /> {hasCv ? "Upload New CV" : "Upload CV"}
        </Link>
      </Button>
    </div>
  );
}
