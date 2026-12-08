import { Suspense } from "react";
import { Metadata } from "next";

// Components
import { AnalyticsDashboard } from "@/components/hr/analytics/AnalyticsDashboard";
import { AnalyticsPageSkeleton } from "@/components/hr/analytics/AnalyticsPageSkeleton";

// ─── Metadata (SSG-like, dihasilkan build-time) ──────────────────────────────
export const metadata: Metadata = {
  title: "Analytics — HR Dashboard",
  description:
    "Real-time hiring data: pipeline, candidates, and performance per position.",
};

export const dynamic = "force-dynamic";

export default function AnalyticsPage() {
  return (
    <Suspense fallback={<AnalyticsPageSkeleton />}>
      <AnalyticsDashboard />
    </Suspense>
  );
}
