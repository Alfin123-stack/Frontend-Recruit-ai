import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { ARTICLE_MAP } from "@/lib/articles";
import { getAllJobIds } from "@/lib/fetchers/jobs";
import { fetchCompanies } from "@/lib/fetchers/companies";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes = ["/", "/jobs", "/companies", "/blog", "/privacy", "/terms"].map((p) => ({
    url: absoluteUrl(p),
    lastModified: now,
    changeFrequency: (p === "/" || p === "/jobs" ? "daily" : "weekly") as "daily" | "weekly",
    priority: p === "/" ? 1 : p === "/jobs" ? 0.9 : 0.6,
  }));
  const articles = Object.keys(ARTICLE_MAP).map((slug) => ({ url: absoluteUrl(`/blog/${slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 }));
  let jobs: MetadataRoute.Sitemap = [];
  let companies: MetadataRoute.Sitemap = [];
  try { jobs = (await getAllJobIds()).map((id) => ({ url: absoluteUrl(`/jobs/${id}`), lastModified: now, changeFrequency: "daily" as const, priority: 0.8 })); } catch {}
  try { companies = (await fetchCompanies()).map((c) => ({ url: absoluteUrl(`/companies/${c.id}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.5 })); } catch {}
  return [...staticRoutes, ...articles, ...jobs, ...companies];
}
