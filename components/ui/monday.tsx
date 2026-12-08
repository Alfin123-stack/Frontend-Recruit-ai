import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type V = "violet" | "black" | "outline" | "white";
const VAR: Record<V, string> = {
  violet: "bg-violet text-onpri border-transparent hover:opacity-90",
  black: "bg-ink text-canvas border-ink hover:opacity-90",
  outline: "bg-transparent text-ink border-ink hover:bg-ink/5",
  white: "bg-surface text-ink border-surface hover:opacity-90",
};
export function Button({ href, children, variant = "violet", small, arrow = true }: { href: string; children: ReactNode; variant?: V; small?: boolean; arrow?: boolean }) {
  return (
    <Link href={href} className={`inline-flex items-center gap-2 rounded-[160px] border no-underline transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${small ? "h-10 px-5 text-[14px]" : "h-[50px] px-8 text-[16px]"} ${VAR[variant]}`}>
      {children}
      {arrow && <ArrowRight size={13} />}
    </Link>
  );
}
export function Chip({ active, onClick, children }: { active?: boolean; onClick?: () => void; children: ReactNode }) {
  return <button onClick={onClick} className={`h-8 rounded-[32px] border px-3 text-[14px] transition ${active ? "border-lilac bg-lilac text-violet" : "border-soft bg-soft text-secondary-ink hover:bg-[#e6e7ea]"}`}>{children}</button>;
}
export function Card({ children, tone = "soft", className = "" }: { children: ReactNode; tone?: "soft" | "outline" | "pink" | "lilac" | "black" | "white"; className?: string }) {
  const t = { soft: "bg-soft", outline: "bg-surface border border-edge", pink: "bg-proof-pink", lilac: "bg-lilac", black: "bg-ink text-canvas", white: "bg-surface shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]" }[tone];
  return <div className={`rounded-[24px] ${t} ${className}`}>{children}</div>;
}
export const STATUS: Record<string, string> = {
  applied: "bg-soft text-secondary-ink", review: "bg-[#ffb900] text-ink", shortlisted: "bg-[#00c875] text-onpri",
  interview: "bg-[#0073ea] text-onpri", evaluated: "bg-violet text-onpri", offered: "bg-quote-pink text-ink",
  hired: "bg-[#00c875] text-onpri", onboard: "bg-[#00d2d2] text-ink", rejected: "bg-[#df2f4a] text-onpri",
  declined: "bg-[#df2f4a] text-onpri", expired: "bg-[#c4c4c4] text-ink",
};

export function MetricCard({ label, value, sub, tag = "#ffb900" }: { label: string; value: ReactNode; sub?: string; tag?: string }) {
  return (
    <div className="relative flex min-h-[190px] flex-col items-center justify-between rounded-[25px] bg-soft px-6 pb-6 pt-9 text-center">
      <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[8px] px-3 py-1 text-[13px] font-medium text-[#14201E]" style={{ background: tag }}>{label}</span>
      <p className="text-[clamp(3rem,4.5vw,4.5rem)] font-normal leading-[1.2] tracking-[-0.075em] text-ink">{value}</p>
      {sub && <p className="text-[14px] text-nav">{sub}</p>}
    </div>
  );
}
