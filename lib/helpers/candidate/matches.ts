export { timeAgoShort as timeAgo, getColor, PALETTE as COLORS } from "@/lib/utils";

/**
 * calcMatchScore — canonical implementation.
 * Default score is 50 if jobSkills is empty (no requirements = everyone can match).
 * Default score is 0 if candidateSkills is empty.
 * NOTE: ini hanya untuk TAMPILAN (halaman Matches/dashboard). Skor pada lamaran dihitung SERVER saat apply.
 */
// Alias umum supaya "NodeJS" = "Node.js", "Postgres" = "PostgreSQL", dst. (selaras dengan backend).
const SKILL_ALIASES: Record<string, string> = {
  js: "javascript", ecmascript: "javascript", ts: "typescript", node: "node.js", nodejs: "node.js",
  "node js": "node.js", reactjs: "react", "react.js": "react", nextjs: "next.js", "next js": "next.js",
  vuejs: "vue", "vue.js": "vue", expressjs: "express", "express.js": "express", postgres: "postgresql",
  psql: "postgresql", mongo: "mongodb", k8s: "kubernetes", ml: "machine learning", gcp: "google cloud",
  golang: "go", dotnet: ".net", tailwind: "tailwind css", tailwindcss: "tailwind css", sklearn: "scikit-learn",
};

const canonSkill = (s: string) => {
  const n = s.toLowerCase().trim().replace(/\s+/g, " ");
  return SKILL_ALIASES[n] ?? n;
};

export const calcMatchScore = (
  candidateSkills: string[],
  jobSkills: string[],
): { score: number; matched: string[]; missing: string[] } => {
  if (!jobSkills.length) return { score: 50, matched: [], missing: [] };
  if (!candidateSkills.length)
    return { score: 0, matched: [], missing: jobSkills };

  // Pencocokan per-skill (bukan substring): "java" TIDAK lagi cocok dengan "javascript".
  const have = new Set(candidateSkills.map(canonSkill));
  const matched = jobSkills.filter((js) => have.has(canonSkill(js)));
  const missing = jobSkills.filter((js) => !have.has(canonSkill(js)));

  const score = Math.round((matched.length / jobSkills.length) * 100);
  return { score: Math.min(score, 100), matched, missing };
};

export const getMatchLabel = (
  score: number,
): { label: string; color: string; bg: string } => {
  if (score >= 80)
    return { label: "Excellent Match", color: "#0E5C52", bg: "#10b98115" };
  if (score >= 60) return { label: "Match", color: "#0073ea", bg: "#06b6d415" };
  if (score >= 40)
    return { label: "Good Match", color: "#b86e00", bg: "#f59e0b15" };
  return { label: "Weak Match", color: "#5C6B67", bg: "#6b728015" };
};
