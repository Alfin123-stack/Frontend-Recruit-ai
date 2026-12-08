import PageHero, { StatPill } from "@/components/ui/PageHero";
import type { Job } from "@/types/jobs";
export default function JobsHero({ jobs }: { jobs: Job[]; loading?: boolean }) {
  const companies = new Set(jobs.map((j) => j.companies?.name).filter(Boolean)).size;
  return (
    <PageHero title="Find jobs that" accent="match you" sub="Apply directly and measure how well your CV matches with AI analysis.">
      <StatPill n={jobs.length} l="active jobs" />
      <StatPill n={companies} l="companies" />
    </PageHero>
  );
}
