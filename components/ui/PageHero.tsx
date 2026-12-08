import type { ReactNode } from "react";
export default function PageHero({ title, accent, sub, children }: { title: string; accent?: string; sub?: string; children?: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-[1376px] px-6 pb-10 pt-14 text-center lg:px-10 lg:pt-20">
      <h1 className="mx-auto max-w-[900px] text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.2] tracking-[-0.02em] text-ink">
        {title} {accent && <span className="text-violet">{accent}</span>}
      </h1>
      {sub && <p className="mx-auto mt-5 max-w-[620px] text-[18px] leading-[1.5] text-secondary-ink">{sub}</p>}
      {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>}
    </section>
  );
}
export const StatPill = ({ n, l }: { n: string | number; l: string }) => (
  <span className="rounded-[32px] bg-soft px-4 py-2 text-[14px] text-secondary-ink"><b className="font-semibold text-ink">{n}</b> {l}</span>
);
