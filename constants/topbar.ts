import { NotifType } from "@/types/main/notifications";

export const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const POPUP_LIMIT = 4;

export const PROFILE_HREF = "/profile";

export const NOTIF_TYPE_CFG: Record<
  NotifType,
  {
    bg: string;
    border: string;
    dotColor: string;
    emoji: string;
    label: string;
    labelColor: string;
  }
> = {
  status_update: {
    bg: "bg-violet/10",
    border: "border-violet/20",
    dotColor: "#0E5C52",
    emoji: "📋",
    label: "Status",
    labelColor: "text-violet",
  },
  interview: {
    bg: "bg-[#0073ea]/10",
    border: "border-[#0073ea]/20",
    dotColor: "#0073ea",
    emoji: "📅",
    label: "Interview",
    labelColor: "text-[var(--c-info)]",
  },
  offer_letter: {
    bg: "bg-[#ffb900]/10",
    border: "border-[#ffb900]/20",
    dotColor: "#fbbf24",
    emoji: "📨",
    label: "Offer",
    labelColor: "text-[var(--c-amber)]",
  },
  rejection: {
    bg: "bg-[#df2f4a]/10",
    border: "border-[#df2f4a]/20",
    dotColor: "#fb7185",
    emoji: "❌",
    label: "Rejected",
    labelColor: "text-[var(--c-bad)]",
  },
  general: {
    bg: "bg-quote-pink/10",
    border: "border-quote-pink/20",
    dotColor: "#c4b5fd",
    emoji: "🔔",
    label: "Info",
    labelColor: "text-quote-pink",
  },
};