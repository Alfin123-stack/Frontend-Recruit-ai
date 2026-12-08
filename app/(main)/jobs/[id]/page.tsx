import { Suspense } from "react";
import Link from "next/link";

import { getColor, parseRequirements } from "@/lib/utils";

import JobDetailHero from "@/components/job-detail/JobDetailHero";
import JobDetailBody from "@/components/job-detail/JobDetailBody";
import JobDetailSidebar from "@/components/job-detail/JobDetailSidebar";
import {
  JobDetailHeroSkeleton,
  JobDetailContentSkeleton,
  JobDetailSidebarSkeleton,
} from "@/components/job-detail/JobDetailSkeleton";
import { getJob, getPopularJobIds } from "@/lib/fetchers/jobs";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { parseSalary } from "@/lib/seo/salary";

export const revalidate = 60;

type PageParams = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return getPopularJobIds();
}

export async function generateMetadata({ params }: PageParams) {
  const { id } = await params;
  const job = await getJob(id);

  if (!job) return { title: "Jobs" };

  return {
    // FIX: guard companies because it can be null
    title: `${job.title}${job.companies ? ` — ${job.companies.name}` : ""}`,
    description: job.description?.slice(0, 155),
    alternates: { canonical: `/jobs/${id}` },
    openGraph: { title: job.title, description: job.description?.slice(0, 155), url: `/jobs/${id}`, type: "website" as const },
  };
}

const EMPLOYMENT: Record<string, string> = { "full-time": "FULL_TIME", "part-time": "PART_TIME", contract: "CONTRACTOR", internship: "INTERN", remote: "FULL_TIME" };
function jobPostingLd(job: NonNullable<Awaited<ReturnType<typeof getJob>>>, id: string) {
  if (job.is_active === false || !job.description) return null;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.created_at ? job.created_at.slice(0, 10) : undefined,
    validThrough: job.deadline || undefined,
    employmentType: job.type ? EMPLOYMENT[job.type.toLowerCase()] : undefined,
    identifier: { "@type": "PropertyValue", name: job.companies?.name || SITE_NAME, value: String(job.id) },
    directApply: true,
    baseSalary: parseSalary(job.salary) ?? undefined,
    skills: job.skills?.length ? job.skills.join(", ") : undefined,
    hiringOrganization: { "@type": "Organization", name: job.companies?.name || "Confidential", logo: job.companies?.logo_url || undefined },
    jobLocation: job.location ? { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "ID" } } : undefined,
    url: absoluteUrl(`/jobs/${id}`),
  };
}

export default async function JobDetailPage({ params }: PageParams) {
  const { id } = await params;
  const job = await getJob(id);

  if (!job) {
    return (
      <div className="min-h-dvh bg-canvas flex items-center justify-center text-center px-6 text-ink">
        <div>
          <div className="text-5xl mb-4 opacity-40">🔍</div>
          <div className="font-medium tracking-[-0.02em] text-[1.2rem] mb-2">
            Job not found
          </div>
          <p className="text-nav text-[0.85rem] mb-6">
            It may have been closed or is no longer available.
          </p>
          <Link
            href="/jobs"
            className="bg-violet hover:bg-violet text-onpri font-bold px-6 py-3 rounded-full no-underline text-[0.88rem]">
            ← Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const color = getColor(Number(job.id));
  const requirements = parseRequirements(job.requirements);

  const ld = jobPostingLd(job, id);

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      {ld && <JsonLd data={ld} />}
      <main className="pt-[72px]">
        <Suspense fallback={<JobDetailHeroSkeleton />}>
          <JobDetailHero job={job} color={color} />
        </Suspense>

        <div
          className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-6 pb-24 grid gap-10 lg:grid-cols-[1fr_340px]">
          <Suspense fallback={<JobDetailContentSkeleton />}>
            <JobDetailBody
              job={job}
              requirements={requirements}
              color={color}
            />
          </Suspense>

          <Suspense fallback={<JobDetailSidebarSkeleton />}>
            <div className="lg:sticky lg:top-[96px] self-start"><JobDetailSidebar job={job} color={color} /></div>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
