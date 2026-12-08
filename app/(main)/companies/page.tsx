import { Suspense } from "react";

import CompanyHero from "@/components/companies/CompanyHero";
import CompanyListClient from "@/components/companies/CompanyListClient";
import CompanySkeleton from "@/components/companies/CompanySkeleton";
import { fetchCompanies } from "@/lib/fetchers/companies";

async function CompanySection() {
  const companies = await fetchCompanies();
  const totalJobs = companies.reduce((a, c) => a + (c.openJobs || 0), 0);

  return (
    <>
      <CompanyHero companyCount={companies.length} totalJobs={totalJobs} />
      <CompanyListClient companies={companies} />
    </>
  );
}

export const metadata = {
  title: "Companies hiring now | RecruitAI",
  description: "Browse company profiles and open positions, then apply directly.",
  alternates: { canonical: "/companies" },
};

export default function CompanyPage() {
  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <main className="pt-[72px]">
        <Suspense fallback={<CompanySkeleton />}>
          <CompanySection />
        </Suspense>
      </main>
    </div>
  );
}