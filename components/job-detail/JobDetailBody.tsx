// Server Component — no "use client"
// Renders description, requirements, benefits, and about company

import { withAlpha } from "@/lib/colorAlpha";
import React from "react";
import { CheckCircle2, Building2 } from "lucide-react";
import JobFadeIn from "./JobFadeIn";
import { Job } from "@/types/jobs";

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-soft border border-rule rounded-[16px] p-7 mb-4 ${className}`}>
      {children}
    </div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-[18px] font-sans text-[1.05rem] font-bold">
      <span className="w-2 h-2 rounded-full bg-violet flex-shrink-0" />
      {children}
    </div>
  );
}

export default function JobDetailBody({
  job,
  requirements,
  color,
}: {
  job: Job;
  requirements: string[];
  color: string;
}) {
  return (
    <div>
      {/* Description */}
      <JobFadeIn delay={0.05}>
        <Card>
          <CardTitle>Job Description</CardTitle>
          <p className="text-nav text-[0.9rem] leading-[1.75] whitespace-pre-line">
            {job.description}
          </p>
        </Card>
      </JobFadeIn>

      {/* Requirements */}
      {requirements.length > 0 && (
        <JobFadeIn delay={0.1}>
          <Card>
            <CardTitle>Qualifications & Requirements</CardTitle>
            <div className="flex flex-col gap-[10px]">
              {requirements.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-[10px] text-nav text-[0.88rem] leading-[1.55]">
                  <CheckCircle2
                    size={16}
                    className="flex-shrink-0 mt-[1px] text-[var(--c-info)]"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </JobFadeIn>
      )}

      {/* Benefits */}
      {(job.benefits || []).length > 0 && (
        <JobFadeIn delay={0.15}>
          <Card>
            <CardTitle>Benefits & Facilities</CardTitle>
            <div className="grid grid-cols-2 gap-2">
              {job.benefits?.map((b, i) => (
                <div
                  key={i}
                  className="bg-violet/[0.06] border border-rule rounded-[9px] px-[14px] py-[10px] text-[0.8rem] text-ink flex items-center gap-[7px]">
                  <span className="text-violet">✦</span> {b}
                </div>
              ))}
            </div>
          </Card>
        </JobFadeIn>
      )}

      {/* About Company */}
      {job.companies && (
        <JobFadeIn delay={0.2}>
          <Card>
            <CardTitle>About the Company</CardTitle>
            <div className="flex gap-[14px] items-start mb-[14px]">
              <div
                className="w-12 h-12 rounded-[11px] flex items-center justify-center flex-shrink-0 border border-ink/[0.08]"
                style={{ background: `${withAlpha(color,"18")}`, color }}>
                <Building2 size={20} />
              </div>
              <div>
                <div className="font-medium tracking-[-0.02em] mb-1">
                  {job.companies.name}
                </div>
                {job.companies.company_size && (
                  <div className="text-[0.78rem] text-nav">
                    👥 {job.companies.company_size}
                  </div>
                )}
              </div>
            </div>
            {job.companies.description && (
              <p className="text-nav text-[0.9rem] leading-[1.75]">
                {job.companies.description}
              </p>
            )}
          </Card>
        </JobFadeIn>
      )}
    </div>
  );
}
