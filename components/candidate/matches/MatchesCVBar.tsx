// SERVER Component — no "use client" directive.
// Shows the CV analysis info currently used for matching.

import { withAlpha } from "@/lib/colorAlpha";
import Link from "next/link";
import { FileText, ChevronRight, Zap, Star } from "lucide-react";
import type { CvAnalysis } from "../../../types/candidate/matches";
import { timeAgo } from "../../../lib/helpers/candidate/matches";

type MatchesCVBarProps = {
  cvAnalysis: CvAnalysis;
};

export default function MatchesCVBar({ cvAnalysis }: MatchesCVBarProps) {
  const topSkills = (cvAnalysis.extracted_skills || [])
    .sort((a, b) => b.level - a.level)
    .slice(0, 5);

  const overallScore = cvAnalysis.overall_score;
  const scoreColor =
    overallScore >= 75 ? "var(--c-pri)" : overallScore >= 55 ? "#ffb900" : "var(--c-muted)";

  return (
    <div className="bg-soft border border-rule rounded-[12px] px-4 py-3 mb-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Left: CV info + skills */}
        <div className="flex items-center gap-3 flex-wrap min-w-0">
          {/* CV score mini */}
          <div
            className="flex items-center gap-[6px] px-[10px] py-[5px] rounded-[7px] flex-shrink-0"
            style={{
              background: `${withAlpha(scoreColor,"15")}`,
              border: `1px solid ${withAlpha(scoreColor,"25")}`,
            }}>
            <Star size={11} style={{ color: scoreColor }} />
            <span
              className="text-[0.72rem] font-bold tabular-nums"
              style={{ color: scoreColor }}>
              {overallScore}
            </span>
            <span className="text-[0.65rem] text-white/30">skor CV</span>
          </div>

          {/* Filename + time */}
          <div className="flex items-center gap-[6px] text-[0.72rem] text-white/35 min-w-0">
            <FileText size={12} className="text-violet flex-shrink-0" />
            {cvAnalysis.file_name && (
              <span className="text-violet font-medium truncate max-w-[120px]">
                {cvAnalysis.file_name}
              </span>
            )}
            <span className="text-white/20 flex-shrink-0">·</span>
            <span className="flex-shrink-0">
              {timeAgo(cvAnalysis.created_at)}
            </span>
          </div>

          {/* Skills chips */}
          {topSkills.length > 0 && (
            <div className="flex items-center gap-[5px] flex-wrap">
              <span className="text-[0.65rem] text-white/25">skills:</span>
              {topSkills.map((s) => (
                <span
                  key={s.name}
                  className="px-[7px] py-[2px] rounded-[4px] text-[0.65rem] bg-violet/10 text-violet border border-rule">
                  {s.name}
                </span>
              ))}
              {(cvAnalysis.extracted_skills?.length || 0) > 5 && (
                <span className="text-[0.65rem] text-white/25">
                  +{(cvAnalysis.extracted_skills?.length || 0) - 5}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right: update link */}
        <Link
          href="/analyze"
          className="flex items-center gap-1 text-[0.7rem] text-white/30 hover:text-violet transition-colors no-underline whitespace-nowrap flex-shrink-0">
          Update CV <ChevronRight size={11} />
        </Link>
      </div>
    </div>
  );
}
