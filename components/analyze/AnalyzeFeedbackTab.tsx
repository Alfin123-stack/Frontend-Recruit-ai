"use client";

import { useState } from "react";
import { m as motion } from "framer-motion";
import { LineFeedback } from "@/types/main/analyze";
import { ITEM_STYLES } from "@/constants/main/analyze";

// ─── EMPTY STATE ──────────────────────────────────────────────────────────────
function EmptyTabState({ message }: { message: string }) {
  return (
    <div
      className="rounded-[12px] p-8 text-center"
      style={{
        background: "color-mix(in srgb, var(--c-ink) 2%, transparent)",
        border: "1px solid rgba(0,0,0,0.06)",
      }}>
      <p className="text-[12.5px]" style={{ color: "color-mix(in srgb, var(--c-ink2) 64%, transparent)" }}>
        {message}
      </p>
    </div>
  );
}

type Props = { feedback: LineFeedback[] | undefined };

export default function FeedbackTab({ feedback }: Props) {
  const [active, setActive] = useState("All");

  if (!feedback || feedback.length === 0) {
    return (
      <EmptyTabState message="Feedback data is not available for this analysis." />
    );
  }

  const sections = [
    "All",
    ...Array.from(new Set(feedback.map((f) => f.section))),
  ];
  const visible =
    active === "All" ? feedback : feedback.filter((f) => f.section === active);

  return (
    <div>
      <div className="flex gap-[5px] mb-5 flex-wrap">
        {sections.map((s) => (
          <button
            key={s}
            onClick={() => setActive(s)}
            className="text-[11.5px] px-[12px] py-[5px] rounded-full transition-all"
            style={
              active === s
                ? {
                    background: "color-mix(in srgb, var(--c-ink) 8%, transparent)",
                    color: "color-mix(in srgb, var(--c-ink2) 75%, transparent)",
                    border: "1px solid rgba(0,0,0,0.15)",
                  }
                : {
                    background: "transparent",
                    color: "color-mix(in srgb, var(--c-ink2) 65%, transparent)",
                    border: "1px solid rgba(0,0,0,0.07)",
                  }
            }>
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-[7px]">
        {visible.map((f, i) => {
          const st = ITEM_STYLES[f.type];
          const Icon = st.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.045 }}
              className="rounded-[10px] p-4"
              style={{ background: st.bg, border: `1px solid ${st.border}` }}>
              <div className="flex items-start gap-3">
                <Icon
                  size={13}
                  className="flex-shrink-0 mt-[2px]"
                  style={{ color: st.iconColor }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-[6px] flex-wrap">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wide px-[6px] py-[2px] rounded-[4px]"
                      style={{
                        background: "color-mix(in srgb, var(--c-ink) 5%, transparent)",
                        color: "color-mix(in srgb, var(--c-ink2) 67%, transparent)",
                      }}>
                      {f.section}
                    </span>
                    <span
                      className="text-[10px] font-bold px-[7px] py-[2px] rounded-full"
                      style={{
                        background: st.badge.bg,
                        color: st.badge.color,
                      }}>
                      {st.badge.label}
                    </span>
                  </div>
                  <div
                    className="text-[12.5px] font-medium mb-[5px] truncate"
                    style={{ color: "color-mix(in srgb, var(--c-ink2) 80%, transparent)" }}>
                    &ldquo;{f.line}&rdquo;
                  </div>
                  <p
                    className="text-[12px] leading-[1.6]"
                    style={{ color: "color-mix(in srgb, var(--c-ink2) 68%, transparent)" }}>
                    → {f.tip}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
