"use client";

import { ChevronRight, LogOut } from "lucide-react";
import { ProfileTab, TabDefinition } from "@/types/main/profile";

interface ProfileSidebarNavProps {
  tabs: TabDefinition[];
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
  onLogout: () => void;
}

export function ProfileSidebarNav({
  tabs,
  activeTab,
  onTabChange,
  onLogout,
}: ProfileSidebarNavProps) {
  return (
    <div className="rounded-[16px] border border-rule p-2 flex flex-col gap-1 bg-soft">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] text-[0.85rem] font-medium w-full text-left transition-all duration-200 cursor-pointer
            ${
              activeTab === tab.id
                ? "text-violet bg-violet/[0.08] border border-rule"
                : "text-nav border border-transparent hover:text-ink hover:bg-ink/[0.04]"
            }`}>
          <span className="flex items-center gap-2">
            <tab.icon size={15} />
            {tab.label}
          </span>
          <ChevronRight size={13} className="opacity-40" />
        </button>
      ))}

      <div className="h-px bg-violet/8 my-1" />

      <button
        onClick={onLogout}
        className="flex items-center gap-2 px-3 py-2.5 rounded-[10px] text-[0.85rem] font-medium text-nav hover:text-[var(--c-bad)] hover:bg-[#df2f4a]/[0.06] border border-transparent transition-all duration-200 w-full cursor-pointer">
        <LogOut size={15} />
        Log Out
      </button>
    </div>
  );
}
