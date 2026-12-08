export const FILTERS_JOB = [
  "All",
  "Full-time",
  "Part-time",
  "Remote",
  "Contract",
] as const;

export const TYPE_STYLES: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  "Full-time": {
    bg: "bg-[#00c875]/10",
    text: "text-[#037f4c]",
    border: "border-[#00c875]/25",
  },
  Remote: {
    bg: "bg-[#0073ea]/10",
    text: "text-[var(--c-info)]",
    border: "border-[#0073ea]/25",
  },
  Contract: {
    bg: "bg-[#ffb900]/10",
    text: "text-[var(--c-amber)]",
    border: "border-[#ffb900]/25",
  },
  "Part-time": {
    bg: "bg-quote-pink/10",
    text: "text-quote-pink",
    border: "border-quote-pink/25",
  },
};

export const DEFAULT_TYPE_STYLE = {
  bg: "bg-deep/5",
  text: "text-nav",
  border: "border-ink/10",
};
