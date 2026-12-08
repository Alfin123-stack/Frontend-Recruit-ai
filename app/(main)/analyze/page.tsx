// page.tsx
import { Suspense } from "react";
import AnalyzeClient from "@/components/analyze/AnalyzeClient";
import AnalyzeSkeleton from "@/components/analyze/AnalyzeSkeleton";

export default function AnalyzePage() {
  return (
    <Suspense fallback={<AnalyzeSkeleton />}>
      <AnalyzeClient initialData={null} />
    </Suspense>
  );
}

export const metadata = {
  robots: { index: false, follow: false }, // the page needs an account, so it is not indexed
  alternates: { canonical: "/analyze" },
  title: "CV Analysis | AI Resume Analyzer",
  description:
    "Upload your CV and get a score, ATS check, feedback, and writing suggestions in seconds.",
};
