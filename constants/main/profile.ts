import { User, Shield, Building2 } from "lucide-react";
import { Tab, TabDefinition } from "@/types/main/profile";

export const CANDIDATE_TABS: TabDefinition[] = [
  { id: "profile" as Tab, label: "Profile", icon: User },
  { id: "security" as Tab, label: "Security", icon: Shield },
];

export const HR_TABS: TabDefinition[] = [
  { id: "profile" as Tab, label: "Account Profile", icon: User },
  { id: "company" as Tab, label: "Company Profile", icon: Building2 },
  { id: "security" as Tab, label: "Security", icon: Shield },
];

export const FADE_IN_TRANSITION = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

export const TAB_TRANSITION = {
  duration: 0.25,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

export const MAX_WIDTH = "max-w-[920px]";
export const SIDEBAR_WIDTH = "280px";

export const COLORS = {
  bg: "#ffffff",
  card: "#F1ECE0",
  border: "emerald-500/15",
  textMuted: "#5C6B67",
  textPrimary: "#14201E",
  textLabel: "#5C6B67",
  accent: "emerald-400",
} as const;