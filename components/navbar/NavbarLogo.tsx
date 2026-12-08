import Link from "next/link";

export default function NavbarLogo() {
  return (
    <Link href="/" className="flex flex-shrink-0 items-center gap-2 no-underline">
      <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-violet text-[15px] font-semibold text-onpri">R</span>
      <span className="text-[20px] font-normal leading-none text-ink" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>RecruitAI</span>
    </Link>
  );
}
