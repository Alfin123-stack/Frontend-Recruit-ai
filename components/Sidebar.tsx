"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Building2 } from "lucide-react";
import { getInitials } from "@/lib/utils";
import { useSidebar } from "@/context/SidebarContext";
import ThemeToggle from "@/components/ThemeToggle";

export type SidebarNavItem = {
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  matchPrefix?: boolean;
};

export type SidebarNavSection = {
  heading?: string;
  items: SidebarNavItem[];
};

type SidebarUser = {
  full_name?: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    [key: string]: string | undefined;
  };
};

export interface SidebarProps {
  role: "hr" | "candidate";
  sections: SidebarNavSection[];
  user?: SidebarUser;
  company?: { name: string } | null;
  token?: string;
  displayName?: string;
  roleLabel?: string;
}

// ── Nav Item ──────────────────────────────────────────────────────────────────

function NavItem({
  href,
  icon: Icon,
  label,
  matchPrefix,
  badge,
}: SidebarNavItem & { badge?: number }) {
  const pathname = usePathname();
  const active = matchPrefix ? pathname.startsWith(href) : pathname === href;

  return (
    <Link
      href={href}
      className={`
        group mt-1 flex items-center gap-[10px] px-3 h-11 lg:h-10 rounded-[8px] mx-3
        text-[0.82rem] font-medium no-underline relative overflow-hidden
        border transition-[color,background-color,border-color] duration-150
        ${
          active
            ? "text-violet bg-lilac border-transparent"
            : "text-secondary-ink bg-transparent border-transparent hover:bg-soft"
        }
      `}>
      
      <Icon
        size={15}
        className={`flex-shrink-0 transition-colors duration-150 ${
          active ? "text-violet" : "text-nav"
        }`}
      />
      <span className="flex-1">{label}</span>
      {badge && badge > 0 && (
        <span className="rounded-[5px] font-semibold bg-violet text-reassure text-[9px] px-[6px] leading-[16px]">
          {badge > 9 ? "9+" : badge}
        </span>
      )}
    </Link>
  );
}

// ── Main Sidebar ──────────────────────────────────────────────────────────────

export default function Sidebar({
  role,
  sections,
  user,
  company,
  token: _token,
  displayName,
  roleLabel,
}: SidebarProps) {
  const resolvedName =
    displayName ??
    user?.full_name ??
    user?.user_metadata?.full_name ??
    user?.email ??
    (role === "hr" ? "HR User" : "Candidate");

  const resolvedRole = roleLabel ?? (role === "hr" ? "HR Manager" : "Candidate");
  const initials = getInitials(resolvedName);
  const { open, setOpen } = useSidebar();

  return (
    <>
    {open && <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}
    <aside id="app-sidebar" aria-label="Main navigation" className={`w-[240px] max-w-[85vw] flex-shrink-0 flex flex-col fixed top-0 left-0 bottom-0 z-50 overflow-y-auto overflow-x-hidden bg-canvas border-r border-rule transition-transform duration-200 ease-out lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
      

      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-2 px-5 py-[18px] no-underline font-semibold text-[0.95rem] tracking-[-0.3px] text-ink border-b border-rule">
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-violet text-[15px] font-medium text-onpri">R</span>
        <span className="text-[20px] font-medium tracking-[-0.02em]">RecruitAI</span>
      </Link>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-2 [scrollbar-width:none]">
        {sections.map((section, si) => (
          <div key={si} className="mb-1">
            {section.heading && (
              <div className="px-4 pt-4 pb-[6px] text-[13px] font-semibold tracking-[0.08em] uppercase text-reassure">
                {section.heading}
              </div>
            )}
            {section.items.map((item) => (
              <NavItem key={item.href} {...item} />
            ))}
          </div>
        ))}
      </div>

      {/* User badge */}
      <div className="border-t border-rule">
        {company?.name && (
          <div className="flex items-center gap-[6px] px-5 pt-3 pb-1">
            <Building2 size={11} className="text-violet flex-shrink-0" />
            <span className="text-[0.7rem] font-semibold truncate text-violet">
              {company.name}
            </span>
          </div>
        )}
        <div className="flex items-center gap-[10px] px-[14px] py-[10px] rounded-[10px] mx-2 my-1 cursor-pointer transition-all border border-transparent hover:bg-[rgba(14,92,82,0.04)] hover:border-[rgba(14,92,82,0.08)]">
          <div className="w-[34px] h-[34px] rounded-[10px] flex items-center justify-center font-semibold flex-shrink-0 text-[12px] tracking-[0.5px] bg-[rgba(14,92,82,0.10)] border border-rule text-violet">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[0.8rem] font-semibold truncate text-ink">
              {resolvedName}
            </div>
            <div className="text-[0.67rem] text-reassure">{resolvedRole}</div>
          </div>
        </div>
      </div>
    </aside>
    </>
  );
}
