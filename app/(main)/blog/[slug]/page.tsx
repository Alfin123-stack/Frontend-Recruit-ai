import { Suspense } from "react";
import { notFound } from "next/navigation";

import BlogDetailSkeleton from "@/components/blog-detail/BlogDetailSkeleton";
import { ARTICLE_MAP } from "@/lib/articles";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl } from "@/lib/site";
import BlogDetailHeader from "@/components/blog-detail/BlogDetailHeader";
import BlogDetailBody from "@/components/blog-detail/BlogDetailBody";
import BlogDetailCTA from "@/components/blog-detail/BlogDetailCTA";
import BlogDetailRelated from "@/components/blog-detail/BlogDetailRelated";

export function generateStaticParams() {
  return Object.keys(ARTICLE_MAP).map((slug) => ({ slug }));
}

export const revalidate = 3600;

// Metadata per artikel (SEO)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLE_MAP[slug];
  if (!article) return {};
  return {
    title: `${article.title} — RecruitAI Blog`,
    description: article.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: article.title, description: article.excerpt, url: `/blog/${slug}`, type: "article" as const },
  };
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: Props) {
  // Plain async/await — no need for use() since this is a Server Component
  const { slug } = await params;
  const article = ARTICLE_MAP[slug];

  if (!article) notFound();

  const related = article.relatedSlugs
    .map((s: string) => ARTICLE_MAP[s])
    .filter(Boolean);

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <JsonLd data={[{ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.excerpt, mainEntityOfPage: absoluteUrl(`/blog/${slug}`), author: { "@type": "Organization", name: "RecruitAI" }, publisher: { "@type": "Organization", name: "RecruitAI" } }, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Blog", item: absoluteUrl("/blog") }, { "@type": "ListItem", position: 2, name: article.title, item: absoluteUrl(`/blog/${slug}`) }] }]} />
      <main className="pt-[72px]">
        <Suspense fallback={<BlogDetailSkeleton />}>
          <BlogDetailHeader article={article} />
          <BlogDetailBody article={article} />
          <BlogDetailCTA />
          <BlogDetailRelated articles={related} />
        </Suspense>
      </main>
    </div>
  );
}
