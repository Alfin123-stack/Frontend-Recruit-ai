import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function NavbarAuthButtons() {
  return (
    <>
      <span className="hidden sm:inline-flex"><ThemeToggle /></span>
      <Link href="/login" className="hidden h-9 items-center rounded-[8px] px-3 text-[14px] font-light text-nav no-underline transition hover:bg-soft sm:flex">Sign in</Link>
      <Link href="/register" className="hidden h-10 items-center rounded-[160px] border border-violet px-5 text-[14px] text-violet no-underline transition hover:bg-violet/5 lg:flex">For HR</Link>
      <Link href="/register" className="inline-flex h-10 flex-shrink-0 items-center gap-2 rounded-[160px] bg-violet px-4 sm:px-5 text-[14px] text-onpri no-underline transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">
        Get started<span className="hidden sm:inline">&nbsp;free</span> <ArrowRight size={12} />
      </Link>
    </>
  );
}
