"use client";

import { m as motion } from "framer-motion";
import { CheckCircle2, Eye, Loader2 } from "lucide-react";
import type { AnalysisData } from "@/types/main/analyze";

// ─── ANALYZE HERO ─────────────────────────────────────────────────────────────
// CSR: reacts to live upload/analysis state passed down from parent
type Props = {
  isLoading: boolean;
  analysisData: AnalysisData | null;
};

export default function AnalyzeHero({ isLoading, analysisData }: Props) {
  return (
    <section className="relative bg-surface pb-10 pt-[104px] text-center">
      <motion.div className="mx-auto max-w-[760px] px-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.2] tracking-[-0.02em] text-ink">
          CV Analysis with <span className="text-violet">artificial intelligence</span>
        </h1>
        <p className="mx-auto mb-6 mt-5 max-w-[520px] text-[18px] leading-[1.5] text-secondary-ink">
          Score, ATS check, section-by-section feedback, and AI writing suggestions in seconds.
        </p>
        <div className="inline-flex items-center gap-2 rounded-[32px] bg-soft px-4 py-2 text-[14px] text-secondary-ink">
          {isLoading ? (<><Loader2 size={13} className="animate-spin text-violet" /><span>Menganalisis…</span></>)
          : analysisData ? (<><CheckCircle2 size={13} className="text-[var(--c-ok)]" /><span>{analysisData.isFromDB ? "Your latest analysis" : "Analysis complete"}</span>{analysisData.fileName && <span className="text-nav">· {analysisData.fileName}</span>}</>)
          : (<><Eye size={13} /><span>Upload a CV to get started</span></>)}
        </div>
      </motion.div>
    </section>
  );
}
