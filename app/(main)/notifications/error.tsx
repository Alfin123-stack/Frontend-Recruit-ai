"use client";


import { useEffect } from "react";
import { RefreshCw, AlertTriangle } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function NotificationsError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("[NotificationsError]", error);
  }, [error]);

  return (
    <div
      className="min-h-dvh flex items-center justify-center"
      style={{ background: "var(--c-surface)" }}
    >
      <div className="text-center max-w-sm px-6">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-[#df2f4a]/20"
          style={{ background: "rgba(239,68,68,0.08)" }}
        >
          <AlertTriangle size={22} className="text-[var(--c-bad)]" />
        </div>

        <h2 className="font-medium tracking-[-0.02em] text-[1rem] mb-2 text-secondary-ink">
          Failed to load notifications
        </h2>
        <p className="text-[0.75rem] mb-6 text-reassure">
          Something went wrong while fetching data. Please try again.
        </p>

        <button
          onClick={reset}
          className="flex items-center gap-2 mx-auto px-4 py-2 rounded-xl text-[0.8rem] font-medium transition-all cursor-pointer border border-rule text-violet hover:bg-violet/10"
          style={{ background: "color-mix(in srgb, var(--c-pri) 6%, transparent)" }}
        >
          <RefreshCw size={13} />
          Try again
        </button>
      </div>
    </div>
  );
}
