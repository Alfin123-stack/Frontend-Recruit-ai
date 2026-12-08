import Link from "next/link";
import type { IconBtnProps } from "@/types/topbar";

export function TopbarIconBtn({ onClick, active, children, title, href }: IconBtnProps) {
  const cls = `w-[34px] h-[34px] rounded-lg border flex items-center justify-center transition-colors duration-150 cursor-pointer
    ${
      active
        ? "bg-violet/10 border-rule text-violet"
        : "bg-soft border-ink/[0.08] text-nav hover:border-ink/[0.14] hover:text-ink"
    }`;

  if (href) {
    return (
      <Link href={href} title={title} aria-label={title} className={`${cls} no-underline`}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} title={title} aria-label={title} className={cls}>
      {children}
    </button>
  );
}
