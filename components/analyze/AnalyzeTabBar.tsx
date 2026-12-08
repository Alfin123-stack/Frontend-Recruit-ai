"use client";

import { BarChart3, ShieldCheck, Layers, Pencil } from "lucide-react";
import type { Tab } from "@/types/main/analyze";

// ─── TAB BAR ─────────────────────────────────────────────────────────────────
type Props = {
  active: Tab;
  onChange: (t: Tab) => void;
};

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <BarChart3 size={12} /> },
  { id: "ats", label: "ATS Check", icon: <ShieldCheck size={12} /> },
  { id: "feedback", label: "Feedback", icon: <Layers size={12} /> },
  { id: "writing", label: "Writing Suggestions", icon: <Pencil size={12} /> },
];

export default function TabBar({ active, onChange }: Props) {
  return (
    <div className="mx-auto mb-6 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-[160px] bg-surface p-1 shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]">
      {TABS.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)}
          className={`flex items-center gap-[6px] rounded-[160px] px-4 py-2 text-[14px] transition ${active === t.id ? "bg-lilac text-violet" : "text-secondary-ink hover:bg-soft"}`}>
          {t.icon}{t.label}
        </button>
      ))}
    </div>
  );
}
