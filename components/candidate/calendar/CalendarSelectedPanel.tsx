"use client";

import { m as motion, AnimatePresence } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import CalendarInterviewDetailCard from "./CalendarInterviewDetailCard";
import type { Interview } from "@/types/calendar";

interface CalendarSelectedPanelProps {
  selectedDate: string | null;
  selectedIvs: Interview[];
  onClose: () => void;
}

export default function CalendarSelectedPanel({
  selectedDate,
  selectedIvs,
  onClose,
}: CalendarSelectedPanelProps) {
  return (
    <AnimatePresence mode="wait">
      {selectedDate && (
        <motion.div
          key={selectedDate}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}>
          <div className="bg-canvas border border-[#0073ea]/20 rounded-[16px] overflow-hidden">
            <div className="px-4 py-3 border-b border-ink/[0.04] flex items-center justify-between">
              <div>
                <div className="font-bold text-[0.88rem] text-ink">
                  {new Date(selectedDate + "T00:00:00").toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                    },
                  )}
                </div>
                <div className="text-[0.68rem] text-nav mt-[1px]">
                  {selectedIvs.length > 0
                    ? `${selectedIvs.length} interview`
                    : "No interviews"}
                </div>
              </div>
              <button
                title="Close date panel"
                onClick={onClose}
                className="w-6 h-6 rounded-[5px] flex items-center justify-center text-nav hover:text-ink bg-transparent border-0 cursor-pointer transition-colors">
                <ChevronLeft size={13} />
              </button>
            </div>
            <div className="p-3">
              {selectedIvs.length === 0 ? (
                <div className="text-center py-5 text-[0.75rem] text-nav">
                  No schedule on this date.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {selectedIvs.map((iv) => (
                    <CalendarInterviewDetailCard key={iv.id} iv={iv} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
