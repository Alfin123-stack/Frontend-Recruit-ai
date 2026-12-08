import { Suspense } from "react";
import type { Metadata } from "next";

import CalendarClient from "@/components/candidate/calendar/CalendarClient";
import CalendarPageSkeleton from "@/components/candidate/calendar/CalendarSkeleton";

export const metadata: Metadata = {
  title: "Interview Calendar",
  description: "View and manage your interview schedule",
};

export default function CalendarPage() {
  return (
    <div>
      {/* Page header — di-render di server, langsung ada di HTML */}
      <div className="mb-5">
        <h1 className="font-medium tracking-[-0.02em] text-[1.2rem] mb-1">
          Interview Calendar
        </h1>
        <p className="text-[0.78rem] text-nav">
          Click a date to see details. Colored dots indicate the interview type.
        </p>
      </div>

      <Suspense fallback={<CalendarPageSkeleton />}>
        <CalendarClient />
      </Suspense>
    </div>
  );
}
