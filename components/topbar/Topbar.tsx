"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { useSidebar } from "@/context/SidebarContext";
import { Bell, Plus, FileText, Building2, ChevronDown, Menu } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { TopbarProps } from "@/types/topbar";

import { TopbarIconBtn } from "./TopbarIconBtn";
import { TopbarNotifPopup } from "./TopbarNotifPopup";
import { TopbarUserDropdown } from "./TopbarUserDropdown";
import { useNotifications } from "@/hooks/dashboard/useNotifications";
import { useOutsideClick } from "@/hooks/dashboard/useOutsideClick";
import { getInitials } from "@/lib/utils";

export function Topbar({
  title,
  company,
  user,
  isHR = false,
  pathname = "",
  token,
  role = "candidate",
}: TopbarProps) {
  const isJobsPage = pathname === "/dashboard/hr/jobs";

  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const { open: menuOpen, toggle: toggleMenu } = useSidebar();

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const { notifs, loading, unreadCount, hasUnread, fetchNotifs, markAllRead, markOneRead } =
    useNotifications(token);

  useOutsideClick(
    [notifRef, profileRef],
    [() => setShowNotif(false), () => setShowProfile(false)],
  );

  return (
    <header
      className="sticky top-0 z-40 border-b border-ink/[0.06] px-3 sm:px-8 h-[64px] sm:h-[72px] flex items-center justify-between gap-2 bg-canvas/94 [backdrop-filter:blur(16px)]"
      role="banner">
      <div className="flex min-w-0 items-center gap-2">
        <button type="button" onClick={toggleMenu} aria-label="Open navigation menu" aria-expanded={menuOpen} aria-controls="app-sidebar" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-rule bg-surface text-ink lg:hidden"><Menu size={18} aria-hidden="true" /></button>
      <div className="min-w-0">
        <h1 className="truncate font-medium text-[18px] sm:text-[20px] tracking-[-0.02em] text-ink leading-none">{title}</h1>
        {isHR && company && (
          <p className="text-[0.68rem] text-reassure mt-[4px] flex items-center gap-1">
            <Building2 size={9} aria-hidden="true" />
            {company.name}
          </p>
        )}
      </div>
      </div>

      <nav aria-label="Topbar actions" className="flex flex-shrink-0 items-center gap-[6px]">
        {isHR && !isJobsPage && (
          <Link href="/dashboard/hr/jobs" title="Create new job posting">
            <Button
              aria-label="Create new job posting"
              className="inline-flex items-center gap-[6px] bg-violet hover:bg-violet text-onpri font-normal text-[14px] px-3 sm:px-5 h-11 sm:h-10 min-w-11 rounded-[160px] transition-colors">
              <Plus size={13} aria-hidden="true" /><span className="hidden sm:inline">Post Job</span>
            </Button>
          </Link>
        )}

        {!isHR && (
          <Link
            href="/analyze"
            title="Upload and analyze your CV"
            aria-label="CV Analyzer — Upload and analyze your CV"
            className="hidden sm:inline-flex items-center gap-[6px] h-10 px-5 rounded-[160px] border border-ink text-[14px] text-ink no-underline hover:bg-ink/5 transition-colors">
            <FileText size={13} aria-hidden="true" /> CV Analyzer
          </Link>
        )}

        <span className="hidden sm:inline-flex"><ThemeToggle /></span>

        <div aria-hidden="true" className="w-px h-5 bg-ink/[0.06] mx-[2px]" />

        <div className="relative" ref={notifRef}>
          <TopbarIconBtn
            active={showNotif}
            title="View notifications"
            onClick={() => {
              setShowNotif((v) => !v);
              setShowProfile(false);
              if (!showNotif) void fetchNotifs();
            }}>
            <Bell size={15} aria-hidden="true" />
          </TopbarIconBtn>
          {hasUnread && (
            <span
              aria-label={`${unreadCount} unread notifications`}
              className="absolute -top-[5px] -right-[5px] min-w-[16px] h-4 rounded-full
                bg-violet text-onpri text-[9px] font-semibold
                flex items-center justify-center px-[3px]
                ring-2 ring-canvas
                pointer-events-none">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
          <AnimatePresence>
            {showNotif && (
              <TopbarNotifPopup
                notifs={notifs}
                loading={loading}
                onClose={() => setShowNotif(false)}
                onMarkAllRead={markAllRead}
                onMarkOneRead={markOneRead}
              />
            )}
          </AnimatePresence>
        </div>

        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setShowProfile((v) => !v);
              setShowNotif(false);
            }}
            title="Open account menu"
            aria-label="Open user account menu"
            className={`flex items-center gap-[7px] h-[34px] pl-[4px] pr-[10px] rounded-lg border transition-colors duration-150 cursor-pointer
              ${
                showProfile
                  ? "bg-violet/[0.07] border-rule"
                  : "bg-soft border-ink/[0.08] hover:border-ink/[0.14]"
              }`}>
            {/* Avatar — foto jika ada, fallback initials */}
            {user?.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={user.full_name}
                className="w-[26px] h-[26px] rounded-md object-cover flex-shrink-0"
              />
            ) : (
              <div
                aria-hidden="true"
                className="w-[26px] h-[26px] rounded-md bg-gradient-to-br from-violet to-[#0073ea] flex items-center justify-center font-black text-[0.65rem] text-onpri flex-shrink-0 select-none">
                {user ? getInitials(user.full_name) : "U"}
              </div>
            )}
            <span className="hidden md:block text-[0.78rem] font-semibold text-secondary-ink max-w-[90px] truncate">
              {user?.full_name?.split(" ")[0] ?? "User"}
            </span>
            <ChevronDown
              size={11}
              aria-hidden="true"
              className={`text-reassure transition-transform duration-200 flex-shrink-0 ${showProfile ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence>
            {showProfile && user && (
              <TopbarUserDropdown
                user={user}
                isHR={isHR}
                company={company}
                onClose={() => setShowProfile(false)}
              />
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
}