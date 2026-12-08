"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, FileText, ScanText, Target, Users, CalendarCheck, Mail, Briefcase, Building2, BookOpen, LayoutDashboard, BarChart3, UserPlus, Sparkles } from "lucide-react";

type Item = [React.ComponentType<{ size?: number }>, string, string, string];
type Col = { h: string; items: Item[] };
const MENUS: { key: string; label: string; cols: Col[] }[] = [
  { key: "platform", label: "Platform", cols: [
    { h: "Candidates", items: [[ScanText, "CV Analysis", "Score, ATS, and writing suggestions", "/analyze"], [Target, "Job match", "Jobs matched from your CV skills", "/jobs"], [LayoutDashboard, "Candidate dashboard", "Applications, schedules, and offers", "/dashboard/candidate"]] },
    { h: "HR", items: [[Users, "Candidate ranking", "Applicants ranked by score", "/dashboard/hr/candidates"], [CalendarCheck, "Interview", "Scheduling and evaluation", "/dashboard/hr/interviews"], [Mail, "Offer & onboarding", "Automatic PDFs and emails", "/dashboard/hr"], [BarChart3, "Analytics", "Funnel and position performance", "/dashboard/hr/analytics"]] },
    { h: "Capabilities", items: [[FileText, "8 ATS checks", "Screening-system compatibility", "/analyze"], [Sparkles, "AI suggestions", "Weak sentences rewritten", "/analyze"]] },
  ] },
  { key: "solusi", label: "Solutions", cols: [
    { h: "Who it’s for", items: [[Briefcase, "Job seekers", "Free CV analysis", "/analyze"], [UserPlus, "HR teams", "List and manage jobs", "/register"], [Building2, "Companies", "Profiles and open positions", "/companies"]] },
  ] },
  { key: "sumber", label: "Resources", cols: [
    { h: "Learn", items: [[BookOpen, "Blog", "Career and hiring tips", "/blog"], [FileText, "FAQ", "Common questions", "/#faq"]] },
  ] },
];

export default function NavbarDesktopLinks({ isActive }: { isActive: (href: string) => boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const path = usePathname();
  const timer = useRef<number>(0);
  const hover = (k: string) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(k), open ? 0 : 120); };
  const leave = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(null), 150); };
  const stay = () => window.clearTimeout(timer.current);
  useEffect(() => setOpen(null), [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const cur = MENUS.find((m) => m.key === open);
  const pill = (on: boolean) => `flex h-9 items-center gap-1 rounded-[8px] px-3 text-[14px] font-light no-underline transition ${on ? "bg-lilac text-violet" : "text-nav hover:bg-soft"}`;
  return (
    <div className="hidden flex-1 items-center md:flex" onMouseLeave={leave} onMouseEnter={stay}>
      <div className="flex items-center gap-1">
        {MENUS.map((m) => (
          <button key={m.key} aria-expanded={open === m.key} onClick={() => setOpen(open === m.key ? null : m.key)} onMouseEnter={() => hover(m.key)} className={pill(open === m.key)}>
            {m.label}<ChevronDown size={11} className={`transition ${open === m.key ? "rotate-180" : ""}`} />
          </button>
        ))}
        <Link href="/jobs" className={pill(isActive("/jobs"))}>Jobs</Link>
      </div>
      {cur && (
        <>
          <div onClick={() => setOpen(null)} className="fixed inset-0 top-[72px] z-[-1] animate-[fadein_.15s_ease_both] bg-[#c8c9cc]/40 backdrop-blur-[6px]" />
          <div key={cur.key} className="fixed left-1/2 top-[80px] z-10 w-[min(1040px,94vw)] -translate-x-1/2 animate-[fadein_.15s_ease_both] rounded-[16px] bg-surface p-8 shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]">
            <div className={`grid divide-x divide-rule ${cur.cols.length === 3 ? "grid-cols-3" : cur.cols.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
              {cur.cols.map((c) => (
                <div key={c.h} className="px-6 first:pl-0 last:pr-0">
                  <p className="mb-4 text-[13px] uppercase tracking-[0.04em] text-reassure">{c.h}</p>
                  {c.items.map(([Icon, t, d, href]) => (
                    <Link key={t} href={href} className="group flex items-start gap-3 rounded-[8px] p-2 no-underline transition hover:bg-lilac/40">
                      <span className="mt-[2px] text-secondary-ink group-hover:text-violet"><Icon size={16} /></span>
                      <span><span className="block text-[14px] text-ink">{t}</span><span className="block text-[12px] text-reassure">{d}</span></span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
