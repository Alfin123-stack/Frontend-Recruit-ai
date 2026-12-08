import { Suspense } from "react";

import JobsContainer from "@/components/jobs/JobsContainer";
import JobsSkeleton from "@/components/jobs/JobsSkeleton";
import JobsHero from "@/components/jobs/JobsHero";

import { Job } from "@/types/jobs";
import { getJobs } from "@/lib/fetchers/jobs";

export const revalidate = 60;

export const metadata = {
  alternates: { canonical: "/jobs" },
  title: "Job Openings | AI-Powered Careers",
  description:
    "Find thousands of jobs from trusted companies. Apply directly and measure how well your CV matches with AI analysis.",
};

export default async function JobsPage() {
  const jobsPromise = getJobs();

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <main className="pt-[72px]">
 
        <Suspense fallback={<JobsSkeleton />}>
          <JobsPageContent jobsPromise={jobsPromise} />
        </Suspense>
      </main>
    </div>
  );
}

async function JobsPageContent({
  jobsPromise,
}: {
  jobsPromise: Promise<Job[]>;
}) {
  const jobs = await jobsPromise;

  return (
    <>
      <JobsHero jobs={jobs} loading={false} />
      <JobsContainer initialJobs={jobs} />
    </>
  );
}