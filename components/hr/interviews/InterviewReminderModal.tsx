"use client";

import { useState } from "react";
import { m as motion } from "framer-motion";
import { Bell, X, CheckCircle2 } from "lucide-react";
import { Interview } from "@/types/hr/interviews";

export function InterviewReminderModal({
  interview,
  onClose,
}: {
  interview: Interview;
  onClose: () => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const options = [
    { label: "15 minutes before", value: "15" },
    { label: "30 minutes before", value: "30" },
    { label: "1 hour before", value: "60" },
    { label: "1 day before", value: "1440" },
  ];

  const handleSend = () => {
    if (!selected) return;
    setSent(true);
    setTimeout(() => onClose(), 1500);
  };

  return (
    <div data-sheet className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/70 backdrop-blur-sm p-4">
      <div className="absolute inset-0" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.18 }}
        className="relative bg-canvas border border-rule rounded-[24px] w-full max-w-[340px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ffb900]/40 to-transparent" />
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-[9px] bg-[#ffb900]/10 border border-[#ffb900]/25 flex items-center justify-center text-[var(--c-amber)]">
                <Bell size={14} />
              </div>
              <div>
                <div className="text-[0.85rem] font-bold text-ink">
                  Set Reminder
                </div>
                <div className="text-[0.7rem] text-nav">
                  {interview.candidate_name}
                </div>
              </div>
            </div>
            <button
              title="close"
              onClick={onClose}
              className="w-7 h-7 rounded-[7px] bg-ink/[0.03] border border-ink/[0.07] flex items-center justify-center text-nav hover:text-ink transition-all cursor-pointer">
              <X size={12} />
            </button>
          </div>

          {sent ? (
            <div className="flex flex-col items-center py-4 gap-2">
              <div className="w-10 h-10 rounded-full bg-violet/15 border border-rule flex items-center justify-center text-violet">
                <CheckCircle2 size={18} />
              </div>
              <span className="text-[0.83rem] text-violet font-semibold">
                Reminder diset!
              </span>
            </div>
          ) : (
            <>
              <p className="text-[0.75rem] text-nav mb-3">
                Remind me before the interview:
              </p>
              <div className="flex flex-col gap-2 mb-4">
                {options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelected(opt.value)}
                    className={`flex items-center gap-3 px-3 py-[9px] rounded-[9px] border text-[0.8rem] text-left cursor-pointer transition-all ${
                      selected === opt.value
                        ? "bg-[#ffb900]/10 border-[#ffb900]/35 text-[var(--c-amber)]"
                        : "bg-canvas border-rule text-nav hover:border-violet/25 hover:text-secondary-ink"
                    }`}>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        selected === opt.value
                          ? "border-[#ffb900] bg-[#ffb900]"
                          : "border-reassure"
                      }`}>
                      {selected === opt.value && (
                        <span className="w-1.5 h-1.5 rounded-full bg-deep" />
                      )}
                    </span>
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleSend}
                disabled={!selected}
                className="w-full py-[9px] rounded-[10px] bg-[#ffb900] hover:bg-[#ffb900] disabled:opacity-40 disabled:cursor-not-allowed text-ink text-[0.82rem] font-bold transition-all cursor-pointer flex items-center justify-center gap-2">
                <Bell size={13} /> Set Reminder
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
