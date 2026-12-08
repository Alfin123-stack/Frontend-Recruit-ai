"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { UserProfile } from "@/types/candidate/dashboard";

interface DashboardWelcomeProps {
  user: UserProfile | null;
  shortlistedCount: number;
  upcomingInterviewCount: number;
}

export function DashboardWelcome({ user, shortlistedCount, upcomingInterviewCount }: DashboardWelcomeProps) {
  const firstName = user?.full_name?.split(" ")[0] || "Candidates";
  const hour = new Date().getHours();
  const greeting = hour < 11 ? "Good morning" : hour < 15 ? "Good afternoon" : hour < 18 ? "Good evening" : "Good evening";
  const summary = shortlistedCount > 0
    ? `${shortlistedCount} of your applications made the shortlist${upcomingInterviewCount > 0 ? ` and you have ${upcomingInterviewCount} upcoming interviews` : ""}.`
    : upcomingInterviewCount > 0 ? `${upcomingInterviewCount} upcoming interviews.` : "Start applying to jobs that match your skills.";
  return (
    <div className="mb-10 flex flex-col justify-between gap-8 rounded-[24px] bg-soft p-8 lg:flex-row lg:items-center lg:p-12">
      <div>
        <p className="text-[14px] text-nav">{greeting}</p>
        <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.15] tracking-[-0.02em]">{firstName}, <span className="text-violet">ready to apply?</span></h2>
        <p className="mt-3 max-w-[480px] text-[16px] text-secondary-ink">{summary}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/analyze" className="inline-flex h-[50px] items-center gap-2 rounded-[160px] bg-violet px-8 text-[16px] text-onpri no-underline hover:opacity-90">CV Analysis <ArrowRight size={13} /></Link>
        <Link href="/jobs" className="inline-flex h-[50px] items-center gap-2 rounded-[160px] border border-ink px-8 text-[16px] text-ink no-underline hover:bg-ink/5">Find jobs <ArrowRight size={13} /></Link>
      </div>
    </div>
  );
}
