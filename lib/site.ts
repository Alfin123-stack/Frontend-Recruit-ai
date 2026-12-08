export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://airecruit.ai").replace(/\/$/, "");
export const SITE_NAME = "RecruitAI";
export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
