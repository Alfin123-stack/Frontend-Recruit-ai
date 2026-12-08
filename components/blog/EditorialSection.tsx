import Link from "next/link";
import { ArrowRight, Clock, Sparkles, Search, Brain } from "lucide-react";

import { EditorialArticle } from "@/types/main/blogs";
import { CATEGORIES } from "@/constants/main/blogs";
import { BlogFadeIn } from "./BlogFadeIn";

// ── Editorial card ─────────────────────────────────────────────────────────────
function EditorialCard({
  article,
  index,
}: {
  article: EditorialArticle;
  index: number;
}) {
  return (
    <BlogFadeIn delay={index * 0.07}>
      <Link
        href={`/blog/${article.slug}`}
        className="no-underline block h-full">
        <article className={`h-full ${article.featured ? "!bg-proof-pink" : "bg-soft"} rounded-[24px] p-8 flex flex-col gap-4 transition-all duration-300 hover:border-violet/35 hover:-translate-y-[3px] hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)] group cursor-pointer`}>
          <div className="flex items-start justify-between gap-3">
            <div className="w-9 h-9 rounded-[9px] bg-violet/10 border border-rule flex items-center justify-center text-violet flex-shrink-0 group-hover:bg-violet/15 transition-colors">
              {article.icon}
            </div>
            <div className="flex items-center gap-2 flex-wrap justify-end">
              {article.featured && (
                <span className="inline-flex items-center gap-1 bg-[#ffb900]/10 border border-[#ffb900]/25 text-[var(--c-amber)] px-[9px] py-[3px] rounded-full text-[0.62rem] font-bold tracking-[0.08em] uppercase">
                  <Sparkles size={9} /> Editor&apos;s Pick
                </span>
              )}
              <span className="bg-violet/[0.08] border border-rule text-violet px-[9px] py-[3px] rounded-full text-[0.62rem] font-semibold">
                {article.tag}
              </span>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-[0.68rem] text-violet/70 font-semibold uppercase tracking-[0.08em] mb-2">
              {article.category}
            </p>
            <h3 className="font-medium tracking-[-0.02em] text-[1rem] leading-[1.4] text-ink mb-3 group-hover:text-violet transition-colors">
              {article.title}
            </h3>
            <p className="text-nav text-[0.845rem] leading-[1.65] line-clamp-3">
              {article.excerpt}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-rule">
            <div className="flex items-center gap-3 text-reassure text-[0.75rem]">
              <span className="flex items-center gap-1">
                <Clock size={11} /> {article.readTime}
              </span>
              <span>·</span>
              <span>{article.date}</span>
            </div>
            <span className="text-violet/60 group-hover:text-violet transition-colors">
              <ArrowRight size={14} />
            </span>
          </div>
        </article>
      </Link>
    </BlogFadeIn>
  );
}

// ── CTA Strip ──────────────────────────────────────────────────────────────────
function EditorialCTAStrip() {
  return (
    <div className="max-w-[1180px] mx-auto px-6 pb-[80px]">
      <div className="bg-soft border border-rule rounded-[24px] px-8 py-7 flex items-center justify-between gap-6 flex-wrap relative overflow-hidden">
        <div className="absolute right-0 top-0 w-[300px] h-full pointer-events-none bg-[radial-gradient(ellipse_at_right,rgba(14,92,82,0.06)_0%,transparent_70%)]" />
        <div className="relative">
          <p className="font-medium tracking-[-0.02em] text-[1.2rem] text-ink mb-2">
            Already know how to optimize your CV the right way?
          </p>
          <p className="text-nav text-[0.875rem] max-w-[440px] leading-[1.65]">
            Try analyzing your CV now — see your Resume Score, ATS Score, and
            specific recommendations you can apply right away.
          </p>
        </div>
        <Link
          href="/analyze"
          className="relative inline-flex items-center gap-2 bg-violet hover:bg-violet text-onpri font-bold text-[0.9rem] px-7 py-[12px] rounded-full no-underline transition-all hover:-translate-y-[1px] hover:shadow-[0_8px_28px_rgba(14,92,82,0.3)] flex-shrink-0">
          <Brain size={15} /> Analyze My CV
        </Link>
      </div>
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────────
interface EditorialSectionProps {
  articles: EditorialArticle[];
  search: string;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

export default function EditorialSection({
  articles,
  search,
  activeCategory,
  onCategoryChange,
}: EditorialSectionProps) {
  const featured = articles.filter((a) => a.featured);
  const regular = articles.filter((a) => !a.featured);
  // NOTE: "All" is the sentinel value used by the CATEGORIES constant
  // (@/constants/main/blogs) for the "All" filter option. Left untranslated
  // here so filtering still matches — rename it in both places together
  // if you want the value itself in English (e.g. "All").
  const isFiltered = search !== "" || activeCategory !== "All";

  return (
    <>
      <section className="pb-[80px]">
        <div className="max-w-[1180px] mx-auto px-6">
          {/* Category filter */}
          <div className="flex items-center gap-2 mb-8 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`px-4 py-[7px] rounded-[8px] text-[0.82rem] font-medium transition-all border cursor-pointer
                  ${
                    activeCategory === cat
                      ? "bg-violet/10 border-rule text-violet"
                      : "bg-transparent border-rule text-nav hover:text-ink hover:border-violet/20"
                  }`}>
                {cat}
              </button>
            ))}
            <span className="ml-auto text-reassure text-[0.78rem]">
              {articles.length} editorial articles
            </span>
          </div>

          {/* Section label */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-violet" />
              <span className="font-medium tracking-[-0.02em] text-[0.85rem] text-ink">
                RecruitAI Editor&apos;s Picks
              </span>
            </div>
            <div className="flex-1 h-[1px] bg-violet/10" />
          </div>

          {articles.length === 0 ? (
            <div className="text-center py-16 text-reassure">
              <Search size={32} className="mx-auto mb-3 opacity-40" />
              <p className="text-[0.9rem]">
                No articles match your search.
              </p>
            </div>
          ) : (
            <>
              {!isFiltered && featured.length > 0 && (
                <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))] mb-5">
                  {featured.map((a, i) => (
                    <EditorialCard key={a.slug} article={a} index={i} />
                  ))}
                </div>
              )}
              <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
                {(isFiltered ? articles : regular).map((a, i) => (
                  <EditorialCard key={a.slug} article={a} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {search === "" && <EditorialCTAStrip />}
    </>
  );
}
