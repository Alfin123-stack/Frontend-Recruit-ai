import Link from "next/link";

const COLS: [string, [string, string][]][] = [["Job seekers", [["CV Analysis", "/analyze"], ["Find jobs", "/jobs"], ["My applications", "/dashboard/candidate/applications"]]], ["HR", [["Post a job", "/dashboard/hr/jobs"], ["Manage applicants", "/dashboard/hr/candidates"], ["Interviews & offers", "/dashboard/hr/interviews"]]], ["Explore", [["Companies", "/companies"], ["Blog", "/blog"], ["FAQ", "/#faq"]]], ["Legal", [["Privacy policy", "/privacy"], ["Terms & conditions", "/terms"]]]];

export function Footer() {
  return (
    <footer className="border-t border-rule bg-canvas pb-10 pt-14 text-ink">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="text-[20px]" style={{ fontFamily: "var(--font-display)" }}>RecruitAI</Link>
            <p className="mt-2.5 max-w-[260px] text-[14px] text-nav">Clear hiring for job seekers and HR teams.</p>
          </div>
          {COLS.map(([h, links]) => (
            <div key={h}>
              <h4 className="mb-3 text-[13px] font-semibold">{h}</h4>
              {links.map(([t, href]) => (
                <Link key={t} href={href} className="block py-3 lg:py-[3px] text-[14px] text-nav transition-colors hover:text-ink">{t}</Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-rule pt-5 text-[13px] text-nav">
          <span>© 2026 RecruitAI</span>
          <span>English</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
