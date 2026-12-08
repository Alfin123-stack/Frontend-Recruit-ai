import React from "react";
import { withAlpha } from "@/lib/colorAlpha";
import Link from "next/link";
import { MapPin, Clock, Briefcase, Building2, ArrowLeft } from "lucide-react";
import JobFadeIn from "./JobFadeIn";
import type { Job } from "@/types/jobs";
import { timeAgo } from "@/lib/utils";

export default function JobDetailHero({
  job,
  color,
}: {
  job: Job;
  color: string;
}) {
  return (
    <section className="relative bg-surface pb-10 pt-6">
      

      <JobFadeIn>
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          {/* Back button */}
          <div className="mt-6 mb-5">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 text-nav hover:text-violet text-[0.83rem] font-medium no-underline transition-colors group">
              <ArrowLeft
                size={14}
                className="transition-transform group-hover:-translate-x-[3px]"
              />
              Back to Jobs
            </Link>
          </div>

          {/* Badge */}
          <div className="block mb-5">
            <div className="inline-flex items-center gap-[6px] bg-violet/10 border border-rule text-violet px-[14px] py-[5px] rounded-full text-[0.7rem] font-semibold tracking-[0.1em] uppercase">
              Job Details
            </div>
          </div>

          <div className="flex items-start gap-5 mb-6">
            {/* Company logo */}
            <div
              className="w-20 h-20 rounded-[24px] flex items-center justify-center flex-shrink-0 border border-ink/[0.08]"
              style={{ background: `${withAlpha(color,"18")}`, color }}>
              {job.companies?.logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={job.companies.logo_url}
                  alt={job.companies?.name ?? "Company"}
                  className="w-full h-full object-cover rounded-[24px]"
                />
              ) : (
                <Building2 size={28} />
              )}
            </div>

            <div>
              <h1
                className="font-normal tracking-[-0.02em] leading-[1.15] mb-2"
                style={{ fontSize: "clamp(1.9rem,4vw,2.8rem)" }}>
                {job.title}
              </h1>

              <div className="text-nav text-[0.95rem] mb-4">
                {job.companies?.name
                  ? `${job.companies.name} · ${job.location}`
                  : job.location}
              </div>

              {/* Meta chips */}
              <div className="flex flex-wrap gap-[14px] mb-5">
                {[
                  { Icon: MapPin, text: job.location },
                  { Icon: Briefcase, text: job.type },
                  {
                    Icon: Clock,
                    text: `Posted ${timeAgo(job.created_at || "-")}`,
                  },
                ]
                  .filter((m) => m.text)
                  .map(({ Icon, text }) => (
                    <span
                      key={text}
                      className="flex items-center gap-[6px] text-nav text-[0.82rem]">
                      <Icon size={13} /> {text}
                    </span>
                  ))}
                {job.salary && (
                  <span
                    className="flex items-center gap-[6px] text-[0.82rem] font-semibold"
                    style={{ color }}>
                    💰 {job.salary}
                  </span>
                )}
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-[7px]">
                {(job.skills ?? []).map((s) => (
                  <span
                    key={s}
                    className="bg-soft text-secondary-ink px-3 py-[5px] rounded-[32px] text-[0.8rem] hover:border-violet/35 hover:text-violet transition-all cursor-default">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </JobFadeIn>
    </section>
  );
}
