"use client";

import { m as motion } from "framer-motion";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";

export function InterviewConfirmModal({
  type,
  candidateName,
  onConfirm,
  onCancel,
  loading,
}: {
  type: "done" | "cancelled";
  candidateName: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const isDone = type === "done";
  return (
    <div data-sheet className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.2 }}
        className="bg-canvas border border-rule rounded-[24px] w-full max-w-[360px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-violet/40 to-transparent" />
        <div className="p-6">
          <div
            className="w-12 h-12 rounded-[13px] flex items-center justify-center mx-auto mb-4"
            style={{
              background: isDone
                ? "color-mix(in srgb, var(--c-pri) 12%, transparent)"
                : "rgba(239,68,68,0.12)",
              color: isDone ? "var(--c-pri)" : "#df2f4a",
              border: `1px solid ${isDone ? "color-mix(in srgb, var(--c-pri) 25%, transparent)" : "rgba(239,68,68,0.25)"}`,
            }}>
            {isDone ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
          </div>
          <div className="text-center mb-5">
            <div className="font-bold text-[1rem] text-ink mb-1">
              {isDone ? "Mark Interview as Completed?" : "Cancel Interview?"}
            </div>
            <div className="text-[0.78rem] text-nav mb-3">
              {candidateName}
            </div>
            <p className="text-[0.8rem] text-nav leading-[1.65]">
              {isDone
                ? "The interview will be marked as completed. This action cannot be undone."
                : "The interview will be cancelled. You can still reschedule it afterwards."}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              disabled={loading}
              className="flex-1 py-[10px] rounded-[10px] bg-canvas border border-rule text-nav text-[0.83rem] font-medium cursor-pointer hover:text-ink hover:border-violet/30 transition-all disabled:opacity-40">
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 py-[10px] rounded-[10px] text-[0.83rem] font-bold cursor-pointer transition-all disabled:opacity-40 flex items-center justify-center gap-2"
              style={{
                background: isDone
                  ? "color-mix(in srgb, var(--c-pri) 15%, transparent)"
                  : "rgba(239,68,68,0.15)",
                border: `1px solid ${isDone ? "color-mix(in srgb, var(--c-pri) 35%, transparent)" : "rgba(239,68,68,0.35)"}`,
                color: isDone ? "var(--c-pri)" : "#df2f4a",
              }}>
              {loading && <Loader2 size={13} className="animate-spin" />}
              {isDone ? "Yes, Complete" : "Yes, Cancel"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
