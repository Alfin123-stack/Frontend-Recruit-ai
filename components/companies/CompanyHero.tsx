import PageHero, { StatPill } from "@/components/ui/PageHero";
export default function CompanyHero({ companyCount, totalJobs }: { companyCount: number; totalJobs: number }) {
  return (
    <PageHero title="Companies that are" accent="hiring" sub="Browse company profiles and open positions, then apply directly.">
      <StatPill n={companyCount} l="companies" />
      <StatPill n={totalJobs} l="open positions" />
    </PageHero>
  );
}
