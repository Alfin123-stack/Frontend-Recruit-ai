import { Award, Target } from "lucide-react";

interface SavedJobsScoreBarsProps {
  resumeScore?: number;
  matchingScore?: number;
}

export default function SavedJobsScoreBars({
  resumeScore,
  matchingScore,
}: SavedJobsScoreBarsProps) {
  if (!(resumeScore ?? 0) && !(matchingScore ?? 0)) return null;

  return (
    <div className="flex gap-5 mb-3 flex-wrap">
      {(resumeScore ?? 0) > 0 && (
        <div className="flex items-center gap-2">
          <Award size={10} className="text-violet shrink-0" />
          <div className="w-[56px] h-[3px] rounded-full bg-ink/[0.05] overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${resumeScore}%`,
                background: "linear-gradient(90deg,#0E5C52,#0073ea)",
              }}
            />
          </div>
          <span className="text-[0.69rem] font-bold text-violet">
            {resumeScore}{" "}
            <span className="text-nav font-normal">CV</span>
          </span>
        </div>
      )}
      {(matchingScore ?? 0) > 0 && (
        <div className="flex items-center gap-2">
          <Target size={10} className="text-violet shrink-0" />
          <div className="w-[56px] h-[3px] rounded-full bg-ink/[0.05] overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${matchingScore}%`,
                background: "linear-gradient(90deg,#F2A33A,#0073ea)",
              }}
            />
          </div>
          <span className="text-[0.69rem] font-bold text-violet">
            {matchingScore}%{" "}
            <span className="text-nav font-normal">Match</span>
          </span>
        </div>
      )}
    </div>
  );
}
