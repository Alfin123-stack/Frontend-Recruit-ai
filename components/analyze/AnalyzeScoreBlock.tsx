"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { m as motion } from "framer-motion";
import AnimatedBar from "./AnalyzeAnimatedBar";
import { getScoreColor } from "@/lib/utils";

type Props = {
  label: string;
  value: number;
  sub: string;
  primary?: boolean;
  delay?: number;
};

export default function ScoreBlock({
  label,
  value,
  sub,
  primary = false,
  delay = 0,
}: Props) {
  const accent = getScoreColor(value);
  const bg = primary ? accent : "color-mix(in srgb, var(--c-ink) 2%, transparent)";
  const border = primary ? accent : "color-mix(in srgb, var(--c-ink) 7%, transparent)";
  const valueColor = primary ? "rgba(255,255,255,0.92)" : accent;
  const labelColor = primary ? "rgba(255,255,255,0.55)" : "color-mix(in srgb, var(--c-ink2) 65%, transparent)";
  const subColor = primary ? "rgba(255,255,255,0.45)" : "color-mix(in srgb, var(--c-ink2) 62%, transparent)";
  const suffixColor = primary
    ? "rgba(255,255,255,0.35)"
    : "color-mix(in srgb, var(--c-ink) 18%, transparent)";
  const badgeBg = primary ? "rgba(255,255,255,0.14)" : `${withAlpha(accent,"18")}`;
  const badgeColor = primary ? "rgba(255,255,255,0.85)" : accent;
  const barFill = primary ? "rgba(255,255,255,0.7)" : accent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className="rounded-[12px] p-4"
      style={{ background: bg, border: `1px solid ${border}` }}>
      <div
        className="text-[9.5px] font-bold tracking-[0.08em] uppercase mb-2"
        style={{ color: labelColor }}>
        {label}
      </div>
      <div className="flex items-end gap-2 mb-3">
        <span
          className="font-black leading-none"
          style={{ fontSize: primary ? 40 : 28, color: valueColor }}>
          {value}
        </span>
        <span
          className="font-medium mb-[3px]"
          style={{
            fontSize: primary ? 14 : 12,
            color: suffixColor,
          }}>
          /100
        </span>
        <span
          className="mb-[3px] text-[10.5px] font-bold px-[7px] py-[2px] rounded-[5px]"
          style={{
            background: badgeBg,
            color: badgeColor,
            marginLeft: "auto",
          }}>
          {value}
        </span>
      </div>
      <AnimatedBar
        value={value}
        color={barFill}
        delay={delay * 1000 + 300}
        height={primary ? 5 : 3}
      />
      <div className="text-[10px] mt-[6px]" style={{ color: subColor }}>
        {sub}
      </div>
    </motion.div>
  );
}