// SERVER Component — no "use client" directive.
// Pure render, no hooks or interactivity.

import Link from "next/link";
import { FileText, AlertCircle, ArrowRight, Upload } from "lucide-react";

export default function MatchesNoCVState() {
  const steps = [
    { num: "01", label: "Upload your CV" },
    { num: "02", label: "AI analyzes your skills" },
    { num: "03", label: "Job Matches active" },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* Icon */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-[24px] bg-violet/[0.07] border border-rule flex items-center justify-center mx-auto">
          <FileText size={36} className="text-violet/40" />
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#ffb900]/10 border border-[#ffb900]/30 flex items-center justify-center">
          <AlertCircle size={14} className="text-[var(--c-amber)]" />
        </div>
      </div>

      <h2 className="font-medium tracking-[-0.02em] text-[1.1rem] mb-3">CV Not Analyzed Yet</h2>
      <p className="text-[0.83rem] text-white/40 max-w-[360px] leading-relaxed mb-8">
        The Job Matches feature uses the skills from your CV analysis. Upload and analyze your CV so we can match you with the most suitable jobs.
      </p>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8 flex-wrap justify-center">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex items-center gap-[8px] bg-soft border border-ink/[0.07] rounded-[10px] px-4 py-[10px]">
              <span className="font-semibold text-[0.68rem] text-violet/40 ">
                {step.num}
              </span>
              <span className="text-[0.78rem] text-white/45">{step.label}</span>
            </div>
            {i < 2 && (
              <ArrowRight size={13} className="text-white/15 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>

      <Link
        href="/analyze"
        className="inline-flex items-center gap-2 bg-violet hover:bg-violet text-onpri font-bold px-6 py-[10px] rounded-full no-underline text-[0.88rem] transition-all hover:shadow-[0_6px_20px_rgba(14,92,82,0.25)] hover:-translate-y-[1px]">
        <Upload size={15} /> Analyze CV Now
      </Link>
    </div>
  );
}
