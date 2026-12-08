"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function HRDashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[HRDashboard Error]", error);
  }, [error]);

  return (
    <div
      className="min-h-dvh flex items-center justify-center p-8"
      style={{ background: "var(--c-surface)" }}>
      <div className="text-center max-w-sm">
        <div className="w-14 h-14 rounded-[16px] bg-[#df2f4a]/10 border border-[#df2f4a]/20 flex items-center justify-center mx-auto mb-5">
          <AlertTriangle size={24} className="text-[var(--c-bad)]" />
        </div>
        <h2 className="text-[1.1rem] font-medium tracking-[-0.02em] text-ink mb-2">
          Something Went Wrong
        </h2>
        <p className="text-[0.78rem] text-nav mb-6 leading-relaxed">
          Failed to load dashboard data. Please try again or contact the technical team if the problem persists.</p>
        <button
          onClick={reset}
          className="flex items-center gap-2 mx-auto px-5 py-2 rounded-[10px] text-[0.82rem] font-bold cursor-pointer transition-all hover:opacity-80"
          style={{
            background: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
            border: "1px solid rgba(14,92,82,0.25)",
            color: "var(--c-pri)",
          }}>
          <RefreshCw size={13} /> Try Again
        </button>
      </div>
    </div>
  );
}
