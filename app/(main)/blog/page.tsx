import { Suspense } from "react";
import BlogHero from "@/components/blog/BlogHero";
import BlogSearchClient from "@/components/blog/BlogSearchClient";
import DevToSection from "@/components/blog/DevToSection";
import BlogSkeleton from "@/components/blog/BlogSkeleton";
import { EDITORIAL_ARTICLES } from "@/constants/main/blogs";

export const revalidate = 3600;

export const metadata = {
  title: "Career & hiring tips | RecruitAI Blog",
  description: "Guides to writing your CV, passing the ATS, and preparing for interviews.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <main className="pt-[72px]">

        <Suspense fallback={<BlogSkeleton />}>
          <BlogHero />
          <BlogSearchClient articles={EDITORIAL_ARTICLES} />
          <DevToSection />
        </Suspense>
      </main>
    </div>
  );
}