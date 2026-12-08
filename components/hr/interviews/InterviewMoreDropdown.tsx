"use client";

import { m as motion, AnimatePresence } from "framer-motion";
import { Check, MoreHorizontal, RefreshCw, X } from "lucide-react";
import { Interview } from "@/types/hr/interviews";
import { InterviewDropItem } from "./InterviewDropItem";
import { useInterviewMoreDropdown } from "@/hooks/dashboard/hr/useInterviewMoreDropdown";

interface InterviewMoreDropdownProps {
  interview: Interview;
  onMarkDone: () => void;
  onCancel: () => void;
  onReschedule: () => void;
}

export function InterviewMoreDropdown({
  interview,
  onMarkDone,
  onCancel,
  onReschedule,
}: InterviewMoreDropdownProps) {
  const { open, toggle, close, pos, btnRef, dropRef } =
    useInterviewMoreDropdown();

  return (
    <>
      <button
        ref={btnRef}
        title="more options"
        onClick={toggle}
        className="w-7 h-7 rounded-[6px] flex items-center justify-center cursor-pointer transition-all duration-150 bg-ink/[0.03] border border-rule text-nav hover:border-violet/35 hover:text-ink">
        <MoreHorizontal size={13} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={dropRef}
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.12 }}
            style={{ position: "fixed", top: pos.top, right: pos.right }}
            className="z-[300] bg-soft border border-ink/[0.08] rounded-[11px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)] w-[168px] py-1">
            {interview.status === "scheduled" && (
              <>
                <InterviewDropItem
                  icon={Check}
                  label="Mark as Completed"
                  hoverClass="hover:bg-violet/10 hover:text-violet"
                  onClick={() => {
                    close();
                    onMarkDone();
                  }}
                />
                <InterviewDropItem
                  icon={RefreshCw}
                  label="Reschedule"
                  hoverClass="hover:bg-[#0073ea]/10 hover:text-[var(--c-info)]"
                  onClick={() => {
                    close();
                    onReschedule();
                  }}
                />
                <div className="h-px bg-ink/[0.06] my-[3px]" />
                <InterviewDropItem
                  icon={X}
                  label="Cancel"
                  hoverClass="hover:bg-[#df2f4a]/10 hover:text-[var(--c-bad)]"
                  onClick={() => {
                    close();
                    onCancel();
                  }}
                />
              </>
            )}
            {(interview.status === "done" ||
              interview.status === "overdue" ||
              interview.status === "cancelled") && (
              <InterviewDropItem
                icon={RefreshCw}
                label="Reschedule"
                hoverClass="hover:bg-violet/10 hover:text-violet"
                onClick={() => {
                  close();
                  onReschedule();
                }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
