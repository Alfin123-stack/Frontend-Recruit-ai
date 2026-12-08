// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site";
import MotionProvider from "@/components/MotionProvider";
import { Besley, Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";

const display = Besley({ variable: "--font-display", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], display: "swap" });
const body = Atkinson_Hyperlegible_Next({ variable: "--font-body", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "RecruitAI — Clear hiring for job seekers and HR",
    template: "%s · RecruitAI",
  },
  description:
    "A recruitment platform for job seekers and HR teams: CV analysis, jobs, applicants, interviews, offers, and onboarding in one place.",
  keywords: [
    "AI recruitment",
    "resume analyzer",
    "job matching",
    "HR automation",
    "Gemini AI",
  ],
  authors: [{ name: "RecruitAI Team" }],
  creator: "RecruitAI",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "RecruitAI",
    title: "RecruitAI — Clear hiring for job seekers and HR",
    description:
      "Automated CV analysis, smart job matching, and faster hiring with artificial intelligence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RecruitAI — Clear hiring for job seekers and HR",
    description: "Automated CV analysis with Google Gemini AI.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FBF8F1" }, { media: "(prefers-color-scheme: dark)", color: "#0C1614" }],
  width: "device-width",
  initialScale: 1,
};

// Resolve the theme before first paint: saved choice, otherwise follow the system preference.
const THEME_INIT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className={`${display.variable} ${body.variable} font-sans antialiased`}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
