"use client";

import { LucideIcon } from "lucide-react";

interface InterviewIconBtnProps {
  onClick: () => void;
  title: string;
  icon: LucideIcon;
  hoverClass?: string;
  danger?: boolean;
  disabled?: boolean;
}

export function InterviewIconBtn({
  onClick,
  title,
  icon: Icon,
  hoverClass = "hover:text-violet hover:border-violet/35",
  danger = false,
  disabled = false,
}: InterviewIconBtnProps) {
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={[
        "w-7 h-7 rounded-[6px] flex items-center justify-center",
        "cursor-pointer transition-all duration-150",
        "bg-ink/[0.03] border border-rule text-nav",
        disabled
          ? "opacity-30 cursor-not-allowed"
          : danger
            ? "hover:text-[var(--c-bad)] hover:border-[#df2f4a]/30"
            : hoverClass,
      ].join(" ")}>
      <Icon size={11} />
    </button>
  );
}
