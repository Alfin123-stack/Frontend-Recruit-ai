"use client";

import { createPortal } from "react-dom";
import { m as motion, AnimatePresence } from "framer-motion";
import type { ConfirmableStatus } from "./dashboardStatus";
import { STATUS_CONFIRM_INFO } from "./dashboardStatus";

// Mounted in DashboardCandidateModal (3 actions: Shortlist/Review/Reject) and
// DashboardJobGroupTable (2 quick-action icons: Shortlist/Reject; there is no
// Review icon in the table row). Uses createPortal to document.body so it is not
// covered/clipped by the overflow of the modal or table that calls it,
// and z-[300] — one level above DashboardCandidateModal (z-[200]) so it
// stays visible when triggered from inside that modal.
export function DashboardStatusConfirmModal({
  status,
  candidateName,
  onConfirm,
  onCancel,
}: {
  status: ConfirmableStatus;
  candidateName: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const info = STATUS_CONFIRM_INFO[status];
  const Icon = info.Icon;

  const modal = (
    <AnimatePresence>
      <div
        data-sheet className="fixed inset-0 z-[300] flex items-center justify-center bg-ink/40 backdrop-blur-[4px] p-4"
        role="dialog"
        aria-modal="true"
        aria-label={info.title}>
        <div className="absolute inset-0" onClick={onCancel} />
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-[360px] rounded-[24px] overflow-hidden bg-canvas border border-rule"
          style={{ boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
          <div
            className="h-[3px] w-full"
            style={{
              background: `linear-gradient(90deg,${info.color},transparent)`,
            }}
          />
          <div className="p-6">
            <div
              className="w-12 h-12 rounded-[13px] flex items-center justify-center mx-auto mb-4"
              style={{
                background: info.bg,
                color: info.color,
                border: `1px solid ${info.border}`,
              }}>
              <Icon size={20} aria-hidden="true" />
            </div>
            <div className="text-center mb-5">
              <div className="font-black text-[0.95rem] text-ink mb-1">
                {info.title}
              </div>
              <p className="text-[0.78rem] text-nav leading-[1.65]">
                {info.description(candidateName)}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 py-[10px] rounded-[10px] text-[0.82rem] font-medium cursor-pointer transition-all bg-ink/[0.05] border border-ink/10 text-nav hover:text-ink">
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="flex-1 py-[10px] rounded-[10px] text-[0.82rem] font-bold cursor-pointer transition-all"
                style={{
                  background: info.bg,
                  border: `1px solid ${info.border}`,
                  color: info.color,
                }}>
                {info.confirmLabel}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return typeof document !== "undefined"
    ? createPortal(modal, document.body)
    : null;
}
