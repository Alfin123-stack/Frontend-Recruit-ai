import { Suspense } from "react";
import { Building2 } from "lucide-react";
import Link from "next/link";

import CompanyDetailHeader from "@/components/company-detail/CompanyDetailHeader";
import CompanyDetailTabs from "@/components/company-detail/CompanyDetailTabs";
import CompanyDetailSkeleton from "@/components/company-detail/CompanyDetailSkeleton";
import { fetchCompanyDetail } from "@/lib/fetchers/companies";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await fetchCompanyDetail(id).catch(() => null);
  const c = data?.company as { name?: string | null; description?: string | null } | undefined;
  if (!c?.name) return { title: "Companies" };
  return {
    title: `${c.name} — Jobs & company profile`,
    description: c.description?.slice(0, 155) || `Open positions at ${c.name}.`,
    alternates: { canonical: `/companies/${id}` },
    openGraph: { title: c.name, description: c.description?.slice(0, 155) || undefined, url: `/companies/${id}`, type: "website" as const },
  };
}

async function CompanyDetailContent({ id }: { id: string }) {
  const data = await fetchCompanyDetail(id);

  if (!data) {
    return (
      <div className="min-h-dvh bg-canvas flex items-center justify-center text-center">
        <div>
          <Building2 size={40} className="mx-auto mb-4 text-reassure" />
          <h2 className="text-ink font-medium tracking-[-0.02em] mb-2">
            Company not found
          </h2>
          <p className="text-nav text-[0.8rem] mb-4">
            This company may no longer be active, or the ID is invalid.
          </p>
          <Link
            href="/companies"
            className="text-violet text-sm hover:underline">
            ← Back to directory
          </Link>
        </div>
      </div>
    );
  }

  const { company, jobs } = data;
  const accent = company.color || "var(--c-pri)";

  const org = company as { name?: string | null; description?: string | null; logo_url?: string | null };
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: org.name || undefined, description: org.description || undefined, logo: org.logo_url || undefined, url: absoluteUrl(`/companies/${company.id}`) }} />
      <CompanyDetailHeader
        company={company}
        jobCount={jobs.length}
        accent={accent}
      />
      <CompanyDetailTabs company={company} jobs={jobs} accent={accent} />
    </>
  );
}

// Next.js 15: params is a Promise
type CompanyDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function CompanyDetailPage({
  params,
}: CompanyDetailPageProps) {
  const { id } = await params;

  // Log the awaited id — make sure it is not undefined
  console.log("[CompanyDetailPage] id from params:", id);

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <main className="pt-[72px]">
        <Suspense fallback={<CompanyDetailSkeleton />}>
          <CompanyDetailContent id={id} />
        </Suspense>
      </main>
    </div>
  );
}
