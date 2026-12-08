import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";
import LandingBehavior from "@/components/landing/LandingBehavior";
import { LANDING_HTML } from "@/components/landing/landingHtml";

export const metadata = {
  alternates: { canonical: "/" },
  title: "RecruitAI — Clear hiring, from application to first day",
  description:
    "A recruitment platform for job seekers and HR teams: CV analysis, jobs, applicants, interviews, offers, and onboarding in one place.",
};

// The reviews section ships with sample data. It is hidden in production
// unless NEXT_PUBLIC_SHOW_SAMPLE_REVIEWS="true" (set it once real survey data replaces the samples).
const SHOW_REVIEWS =
  process.env.NEXT_PUBLIC_SHOW_SAMPLE_REVIEWS === "true" || process.env.NODE_ENV !== "production";

export default function Page() {
  const html = SHOW_REVIEWS
    ? LANDING_HTML
    : LANDING_HTML.replace(/<section id="reviews">[\s\S]*?<\/section>/, "");
  return (
    <>
      <div className="lp" dangerouslySetInnerHTML={{ __html: html }} />
      <JsonLd data={[{ "@context": "https://schema.org", "@type": "Organization", name: "RecruitAI", url: SITE_URL, logo: `${SITE_URL}/apple-icon` }, { "@context": "https://schema.org", "@type": "WebSite", name: "RecruitAI", url: SITE_URL }]} />
      <LandingBehavior />
    </>
  );
}
