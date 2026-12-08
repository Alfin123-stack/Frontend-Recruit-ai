"use client";

import CalendarFull from "./CalendarFull";
import { useInterviews } from "@/hooks/dashboard/candidate/useInterviews";

export default function CalendarClient() {
  const { interviews, loading } = useInterviews();

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="bg-canvas border border-rule rounded-[24px] p-5">
          <div className="flex items-center justify-center h-64">
            <div className="w-5 h-5 border-2 border-violet border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
        <div className="space-y-4">
          {[80, 120, 80].map((h, i) => (
            <div
              key={i}
              className="animate-pulse rounded-[16px] bg-violet/[0.04] border border-rule"
              style={{ height: h }}
            />
          ))}
        </div>
      </div>
    );
  }

  return <CalendarFull interviews={interviews} />;
}
