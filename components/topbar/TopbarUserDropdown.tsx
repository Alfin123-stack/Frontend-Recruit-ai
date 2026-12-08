"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Settings, ArrowRight, LogOut, Building2, LayoutDashboard } from "lucide-react";
import { m as motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import type { DashboardUser } from "@/types/dashboard";
import type { Company } from "@/types/topbar";

import { TopbarLogoutSpinner } from "./TopbarLogoutSpinner";
import { getInitials } from "@/lib/utils";
import { PROFILE_HREF } from "@/constants/topbar";

type TopbarUserDropdownProps = {
  user: DashboardUser;
  isHR: boolean;
  company?: Company | null;
  onClose: () => void;
};

export function TopbarUserDropdown({ user, isHR, company, onClose }: TopbarUserDropdownProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async (): Promise<void> => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await supabase.auth.signOut();
      onClose();
      router.push("/");
    } catch {
      setIsLoggingOut(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-label="User account menu"
      className="absolute right-0 top-[calc(100%+10px)] z-[200] w-[260px] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl
        bg-canvas border border-ink/[0.08]
        shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]">
      <div className="px-4 py-4 border-b border-ink/[0.06]">
        <div className="flex items-center gap-3 mb-3">
          {/* Avatar — foto jika ada, fallback initials */}
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.full_name}
              className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
            />
          ) : (
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet to-[#0073ea] flex items-center justify-center font-black text-[0.9rem] text-onpri flex-shrink-0">
              {getInitials(user.full_name)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-bold text-[0.88rem] text-ink truncate">{user.full_name}</p>
            <p className="text-[0.7rem] text-reassure truncate">{user.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 bg-violet/10 border border-rule text-violet px-2 py-[3px] rounded text-[0.62rem] font-bold">
            ✓ {isHR ? "HR Manager" : "Candidate"}
          </span>
          {isHR && company && (
            <span className="inline-flex items-center gap-1 bg-[#0073ea]/10 border border-[#0073ea]/20 text-[var(--c-info)] px-2 py-[3px] rounded text-[0.62rem] font-medium truncate max-w-[140px]">
              <Building2 size={9} aria-hidden="true" /> {company.name}
            </span>
          )}
        </div>
      </div>

      <div className="py-2 px-2">
        <Link
          href={PROFILE_HREF}
          onClick={onClose}
          title="Open profile settings page"
          aria-label="Profile, password and account settings"
          className="flex items-center gap-3 px-3 py-[9px] rounded-lg no-underline
            hover:bg-ink/[0.04] transition-colors group">
          <div className="w-7 h-7 rounded-md bg-ink/[0.04] border border-ink/[0.08] flex items-center justify-center text-reassure group-hover:text-violet transition-colors flex-shrink-0">
            <Settings size={13} aria-hidden="true" />
          </div>
          <div className="flex-1">
            <p className="text-[0.82rem] font-semibold text-secondary-ink group-hover:text-ink transition-colors leading-none mb-[3px]">
              Settings
            </p>
            <p className="text-[0.68rem] text-reassure leading-none">
              Profile, password &amp; account
            </p>
          </div>
          <ArrowRight
            size={11}
            aria-hidden="true"
            className="text-nav group-hover:text-violet group-hover:translate-x-[2px] transition-all flex-shrink-0"
          />
        </Link>

        <Link
          href="/"
          onClick={onClose}
          title="Back to home page"
          aria-label="Navigate to home"
          className="flex items-center gap-3 px-3 py-[9px] rounded-lg no-underline
            hover:bg-ink/[0.04] transition-colors group">
          <div className="w-7 h-7 rounded-md bg-ink/[0.04] border border-ink/[0.08] flex items-center justify-center text-reassure group-hover:text-violet transition-colors flex-shrink-0">
            <LayoutDashboard size={13} aria-hidden="true" />
          </div>
          <div className="flex-1">
            <p className="text-[0.82rem] font-semibold text-secondary-ink group-hover:text-ink transition-colors leading-none mb-[3px]">
              Home
            </p>
            <p className="text-[0.68rem] text-reassure leading-none">Back to main page</p>
          </div>
          <ArrowRight
            size={11}
            aria-hidden="true"
            className="text-nav group-hover:text-violet group-hover:translate-x-[2px] transition-all flex-shrink-0"
          />
        </Link>

        <div className="h-px bg-ink/[0.05] mx-1 my-1" />

        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          title={isLoggingOut ? "Logging out..." : "Sign out of this session"}
          aria-label={isLoggingOut ? "Logout in progress" : "Sign out of account"}
          className={`w-full flex items-center gap-3 px-3 py-[9px] rounded-lg transition-colors group
            ${isLoggingOut ? "opacity-70 cursor-not-allowed" : "hover:bg-[#df2f4a]/[0.06] cursor-pointer"}`}>
          <div
            className={`w-7 h-7 rounded-md border flex items-center justify-center transition-colors flex-shrink-0
              ${
                isLoggingOut
                  ? "bg-[#df2f4a]/[0.08] border-[#df2f4a]/20 text-[var(--c-bad)]"
                  : "bg-ink/[0.03] border-ink/[0.07] text-reassure group-hover:text-[var(--c-bad)] group-hover:border-[#df2f4a]/20"
              }`}>
            {isLoggingOut ? <TopbarLogoutSpinner /> : <LogOut size={13} aria-hidden="true" />}
          </div>
          <div className="flex-1 text-left">
            <p
              className={`text-[0.82rem] font-semibold leading-none mb-[3px] transition-colors
                ${isLoggingOut ? "text-[var(--c-bad)]" : "text-nav group-hover:text-[var(--c-bad)]"}`}>
              {isLoggingOut ? "Logging out..." : "Logout"}
            </p>
            <p className="text-[0.68rem] text-reassure leading-none">
              {isLoggingOut ? "Please wait" : "Log out of this session"}
            </p>
          </div>
          {isLoggingOut && (
            <div className="flex items-center gap-[3px] flex-shrink-0" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-[3px] h-[3px] rounded-full bg-[#df2f4a]/60"
                  style={{
                    animation: "logoutDot 1.2s ease-in-out infinite",
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      </div>

      <style>{`
        @keyframes logoutDot {
          0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </motion.div>
  );
}