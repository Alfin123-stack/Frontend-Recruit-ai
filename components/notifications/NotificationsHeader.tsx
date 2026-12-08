
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { NotifNavItem } from "@/types/main/notifications";

interface NotificationsHeaderProps {
  backHref: string;
  navItems: NotifNavItem[];
}

export default function NotificationsHeader({
  backHref,
  navItems,
}: NotificationsHeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-xl"
      style={{
        background: "color-mix(in srgb, var(--c-surface) 85%, transparent)",
        borderBottom: "1px solid rgba(0,0,0,0.04)",
      }}>
      <div className="max-w-[720px] mx-auto px-5 h-14 flex items-center justify-between">
        {/* Left: back + logo */}
        <div className="flex items-center gap-2">
          <Link
            href={backHref}
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-all no-underline border border-ink/[0.07] text-reassure hover:text-reassure hover:border-ink/[0.12]"
            style={{ background: "color-mix(in srgb, var(--c-ink) 3%, transparent)" }}>
            <ArrowLeft size={14} />
          </Link>
          <Link
            href="/"
            className="font-semibold text-[0.95rem] flex items-center gap-1.5 no-underline ml-1"
            style={{ color: "var(--c-ink)" }}>
            <Sparkles size={13} className="text-violet" />
            Recruit<em className="not-italic text-violet">AI</em>
          </Link>
        </div>

        {/* Right: nav items */}
        <nav className="flex items-center gap-[1px]">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-[5px] px-3 py-[5px] rounded-lg text-[0.73rem] font-medium no-underline transition-colors text-reassure hover:text-reassure">
              <Icon size={12} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
