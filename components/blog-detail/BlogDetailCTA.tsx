import Link from "next/link";
import { Brain, FileText, ArrowRight, CheckCircle2 } from "lucide-react";

export default function BlogDetailCTA() {
  return (
    <section
      className="max-w-[760px] mx-auto px-6 pb-16"
      style={{ animation: "fadeInUp 0.6s 0.2s ease-out both" }}>
      <div className="bg-soft border border-rule rounded-[24px] p-8 relative overflow-hidden">
        {/* Radial glow */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(14,92,82,0.07)_0%,transparent_65%)]" />

        <div className="relative">
          {/* Label */}
          <div className="flex items-center gap-2 mb-3">
            <Brain size={16} className="text-violet" />
            <span className="text-violet text-[0.75rem] font-bold uppercase tracking-[0.09em]">
              Try It Now
            </span>
          </div>

          {/* Heading */}
          <h3 className="font-medium tracking-[-0.02em] text-[1.25rem] text-ink mb-3 leading-[1.3]">
            Already know the tips? Now apply them to your CV.
          </h3>

          {/* Body */}
          <p className="text-nav text-[0.875rem] leading-[1.7] mb-6 max-w-[480px]">
            Upload your CV as a PDF and in 30 seconds you&apos;ll know your
            Resume Score, ATS Score, and specific improvement
            recommendations you can apply right away.
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 bg-violet hover:bg-violet text-onpri font-bold text-[0.9rem] px-6 py-[11px] rounded-full no-underline transition-all hover:-translate-y-[1px] hover:shadow-[0_8px_24px_rgba(14,92,82,0.28)]">
              <FileText size={15} /> Analyze My CV Now
            </Link>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 border border-rule text-violet hover:bg-violet/[0.06] px-5 py-[10px] rounded-[10px] no-underline text-[0.875rem] transition-all">
              View Job Openings <ArrowRight size={13} />
            </Link>
          </div>

          {/* Fine print */}
          <p className="text-reassure text-[0.72rem] mt-4 flex items-center gap-2">
            <CheckCircle2 size={11} className="text-violet" /> Free for
            candidates · No credit card required
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
