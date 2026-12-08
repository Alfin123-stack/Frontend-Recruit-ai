

export const T = {
  bg: "var(--c-canvas)",
  card: "var(--c-surface)",
  cardBorder: "color-mix(in srgb, var(--c-pri) 13%, transparent)",
  cardBorderHover: "color-mix(in srgb, var(--c-pri) 32%, transparent)",
  emerald: "var(--c-pri)",
  cyan: "#0073ea",
  violet: "#F2A33A",
  amber: "#ffb900",
  rose: "#df2f4a",
  orange: "#ffb900",
  textPrimary: "var(--c-ink)",
  textSecondary: "var(--c-muted)",
  textMuted: "var(--c-muted2)",
  gridLine: "color-mix(in srgb, var(--c-ink) 8%, transparent)",
  tick: { fill: "var(--c-muted)", fontSize: 10.5, fontWeight: 600 } as const,
} as const;

export const PALETTE = [
  T.emerald,
  T.cyan,
  T.violet,
  T.amber,
  T.rose,
  T.orange,
  "var(--c-pri)",
  "var(--c-acc)",
] as const;
