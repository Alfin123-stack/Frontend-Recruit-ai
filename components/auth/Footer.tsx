import Link from "next/link";
import {
  FileText,
  Shield,
  Sparkles,
  Brain,
  Building2,
  Search,
} from "lucide-react";
export function Footer() {
  return (
    <footer className="bg-canvas border-t border-rule pt-14 pb-8">
      <div className="max-w-[1180px] mx-auto px-6">
        {/* HR strip */}
        <div className="flex items-center justify-between gap-6 flex-wrap bg-violet/[0.05] border border-rule rounded-[14px] px-7 py-5 mb-14">
          <div>
            <p className="font-medium tracking-[-0.02em] text-[0.95rem] text-ink mb-[3px]">
              Are you from an HR team or company?
            </p>
            <p className="text-nav text-[0.82rem]">
              Contact us for access to the recruitment dashboard and start
              receiving applications with AI-powered analysis.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex items-center gap-2 border border-violet/35 text-violet hover:bg-violet/[0.08] px-5 py-[9px] rounded-[9px] no-underline text-[0.84rem] font-semibold transition-all whitespace-nowrap flex-shrink-0">
            <Building2 size={14} /> Contact Us
          </Link>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 mb-12 [grid-template-columns:2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-medium tracking-[-0.02em] text-[1.15rem] mb-3 text-ink">
              <Sparkles size={16} className="text-violet" />
              RecruitAI
            </div>
            <p className="text-nav text-[0.855rem] leading-[1.72] max-w-[270px] mb-5">
              An AI-powered recruitment platform. Helping candidates put their
              best foot forward and companies find the right talent.
            </p>
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center gap-2 text-reassure text-[0.78rem]">
                <Brain size={13} className="text-violet" />
                Powered by the latest generative AI models
              </div>
              <div className="flex items-center gap-2 text-reassure text-[0.78rem]">
                <Shield size={13} className="text-violet" />
                Built in Indonesia, for the local market
              </div>
            </div>
          </div>

          <nav>
            <div className="font-medium tracking-[-0.02em] text-[0.82rem] tracking-[0.07em] uppercase text-secondary-ink mb-4">
              Platform
            </div>
            <ul className="flex flex-col gap-[10px] list-none p-0 m-0">
              {[
                {
                  label: "CV Analysis",
                  href: "/analyze",
                  icon: <FileText size={12} />,
                },
                {
                  label: "Find Jobs",
                  href: "/jobs",
                  icon: <Search size={12} />,
                },
                {
                  label: "Company Directory",
                  href: "/company",
                  icon: <Building2 size={12} />,
                },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-nav text-[0.855rem] no-underline hover:text-violet transition-colors flex items-center gap-[7px]">
                    <span className="opacity-55">{l.icon}</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <div className="font-medium tracking-[-0.02em] text-[0.82rem] tracking-[0.07em] uppercase text-secondary-ink mb-4">
              Information
            </div>
            <ul className="flex flex-col gap-[10px] list-none p-0 m-0">
              {[
                { label: "FAQ", href: "/faq" },
                { label: "Contact Us", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-nav text-[0.855rem] no-underline hover:text-violet transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-rule pt-6 flex justify-between items-center flex-wrap gap-3">
          <p className="text-reassure text-[0.775rem]">
            © 2025 RecruitAI. All rights reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-[6px] text-reassure text-[0.775rem]">
              <span className="w-[6px] h-[6px] rounded-full bg-violet inline-block" />
              All systems operational
            </span>
            <Link
              href="/privacy"
              className="text-reassure text-[0.775rem] no-underline hover:text-nav transition-colors">
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-reassure text-[0.775rem] no-underline hover:text-nav transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
