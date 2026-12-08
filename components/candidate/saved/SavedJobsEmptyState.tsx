import Link from "next/link";
import { Briefcase, Bookmark } from "lucide-react";
import SavedJobsFadeIn from "./SavedJobsFadeIn";

export default function SavedJobsEmptyState() {
  return (
    <SavedJobsFadeIn delay={0.05}>
      <div className="text-center py-20 text-nav">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-violet/[0.05] border border-dashed border-rule mb-5">
          <Bookmark size={22} className="text-violet/30" />
        </div>
        <div className="font-bold text-[1rem] text-ink mb-2">
          No saved jobs yet
        </div>
        <p className="text-[0.82rem] mb-6 max-w-[280px] mx-auto leading-relaxed">
          Tap the bookmark icon on any job listing to save it and find it again
          later.
        </p>
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 bg-violet hover:bg-violet text-onpri font-bold px-5 py-[10px] rounded-full no-underline text-[0.84rem] transition-all hover:shadow-[0_4px_16px_rgba(14,92,82,0.3)]">
          <Briefcase size={14} /> Browse Jobs
        </Link>
      </div>
    </SavedJobsFadeIn>
  );
}
