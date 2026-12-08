"use client";

import { m as motion } from "framer-motion";
import { Gift, CheckCircle2, XCircle, Clock, Mail, Trash2 } from "lucide-react";
import type { Notif } from "@/types/main/notifications";

interface OfferNotifCardProps {
  notif: Notif;
  /** Called when the user deletes this offer notification. */
  onDelete?: (id: string) => void;
}

function useCountdown(expiresAt?: string) {
  if (!expiresAt) return null;
  const diff = new Date(expiresAt).getTime() - Date.now();
  if (diff <= 0) return "Expired";
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 0) return `${days}d ${hours}h left`;
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return hours > 0 ? `${hours}h ${mins}m left` : `${mins}m left`;
}

export default function OfferNotifCard({ notif, onDelete }: OfferNotifCardProps) {
  const meta = notif.metadata;
  const offerStatus = meta?.offer_status ?? "pending";
  const countdown = useCountdown(meta?.expires_at);
  const isExpired = countdown === "Expired";
  const status: "pending" | "accepted" | "declined" | "expired" = isExpired
    ? "expired"
    : (offerStatus as "pending" | "accepted" | "declined");

  const statusConfig = {
    pending: null,
    accepted: {
      label: "Offer Accepted",
      color: "var(--c-pri)",
      bg: "color-mix(in srgb, var(--c-pri) 8%, transparent)",
      border: "color-mix(in srgb, var(--c-pri) 20%, transparent)",
      icon: CheckCircle2,
    },
    declined: {
      label: "Offer Declined",
      color: "var(--c-muted)",
      bg: "rgba(107,114,128,0.06)",
      border: "rgba(107,114,128,0.15)",
      icon: XCircle,
    },
    expired: {
      label: "Offer Expired",
      color: "var(--c-amber)",
      bg: "rgba(245,158,11,0.06)",
      border: "rgba(245,158,11,0.15)",
      icon: Clock,
    },
  };

  const responded = statusConfig[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative rounded-[14px] overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,rgba(14,92,82,0.07) 0%,rgba(0,115,234,0.04) 100%)",
        border: "1px solid rgba(14,92,82,0.2)",
      }}>
      {/* Top accent — keeps this card visually distinct from regular notif cards */}
      <div
        className="h-[2px]"
        style={{ background: "linear-gradient(90deg,#0E5C52,#0073ea)" }}
      />

      {/* Delete button — only visible on hover, top-right corner */}
      {onDelete && (
        <button
          onClick={() => onDelete(notif.id)}
          title="Delete notification"
          className="absolute top-3 right-3 z-10 w-6 h-6 rounded-md flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-nav hover:text-[var(--c-bad)]"
          style={{ background: "color-mix(in srgb, var(--c-ink) 4%, transparent)" }}>
          <Trash2 size={11} />
        </button>
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-9 h-9 rounded-[10px] flex items-center justify-center flex-shrink-0"
            style={{ background: "color-mix(in srgb, var(--c-pri) 12%, transparent)" }}>
            <Gift size={16} className="text-violet" />
          </div>
          <div className="flex-1 min-w-0 pr-6">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[0.85rem] font-bold text-ink">
                {notif.title}
              </span>
              {!notif.read && (
                <span className="w-[6px] h-[6px] rounded-full bg-violet flex-shrink-0" />
              )}
            </div>
            <p className="text-[0.75rem] text-nav mt-[2px] leading-relaxed">
              {notif.message}
            </p>
          </div>
        </div>

        {/* Offer details */}
        {(meta?.salary || meta?.start_date) && (
          <div
            className="rounded-[10px] px-3 py-2.5 mb-3 flex gap-4 flex-wrap"
            style={{
              background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
              border: "1px solid rgba(0,0,0,0.06)",
            }}>
            {meta.salary && (
              <div>
                <div className="text-[0.6rem] text-reassure uppercase tracking-wide font-bold mb-[2px]">
                  Salary
                </div>
                <div className="text-[0.82rem] font-bold text-violet">
                  {meta.salary}
                </div>
              </div>
            )}
            {meta.start_date && (
              <div>
                <div className="text-[0.6rem] text-reassure uppercase tracking-wide font-bold mb-[2px]">
                  Start Date
                </div>
                <div className="text-[0.82rem] font-semibold text-secondary-ink">
                  {new Date(meta.start_date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* HR message */}
        {meta?.notes && (
          <div
            className="rounded-[10px] px-3 py-2.5 mb-3"
            style={{
              background: "color-mix(in srgb, var(--c-pri) 4%, transparent)",
              borderLeft: "2px solid rgba(14,92,82,0.3)",
            }}>
            <div className="text-[0.6rem] text-reassure uppercase tracking-wide font-bold mb-1">
              Message from HR
            </div>
            <p className="text-[0.75rem] text-nav leading-relaxed m-0">
              {meta.notes}
            </p>
          </div>
        )}

        {/* Response area — accept/decline is done via the link in the email, not here */}
        {status === "pending" ? (
          <div
            className="flex items-center gap-2.5 rounded-[10px] px-3 py-2.5"
            style={{
              background: "rgba(0,115,234,0.05)",
              border: "1px solid rgba(0,115,234,0.15)",
            }}>
            <Mail size={14} className="text-[var(--c-info)] flex-shrink-0" />
            <span className="text-[0.74rem] text-nav leading-relaxed">
              Check your email to accept or decline this offer.
            </span>
            {countdown && countdown !== "Expired" && (
              <span className="ml-auto flex items-center gap-1 text-[0.68rem] text-[var(--c-amber)] font-semibold flex-shrink-0">
                <Clock size={10} />
                {countdown}
              </span>
            )}
          </div>
        ) : (
          responded && (
            <div
              className="flex items-center gap-2 rounded-[9px] px-3 py-2.5"
              style={{
                background: responded.bg,
                border: `1px solid ${responded.border}`,
              }}>
              <responded.icon size={14} style={{ color: responded.color }} />
              <span
                className="text-[0.78rem] font-bold"
                style={{ color: responded.color }}>
                {responded.label}
              </span>
            </div>
          )
        )}
      </div>
    </motion.div>
  );
}