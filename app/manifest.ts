import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RecruitAI",
    short_name: "RecruitAI",
    description: "Clear hiring for job seekers and HR teams.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBF8F1",
    theme_color: "#0E5C52",
    icons: [{ src: "/apple-icon", sizes: "180x180", type: "image/png" }],
  };
}
