import { ImageResponse } from "next/og";

export const alt = "RecruitAI — Clear hiring, from application to first day";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#FBF8F1", color: "#14201E" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#0E5C52", color: "#fff", fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>R</div>
          <div style={{ fontSize: 40, fontWeight: 600 }}>RecruitAI</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>Clear hiring, from application to first day.</div>
          <div style={{ display: "flex", gap: 14, fontSize: 28 }}>
            {["CV analysis", "Jobs", "Interviews", "Offers", "Onboarding"].map((t) => (
              <div key={t} style={{ padding: "8px 20px", borderRadius: 999, background: "#CFE9DD", color: "#0E5C52", display: "flex" }}>{t}</div>
            ))}
          </div>
        </div>
        <div style={{ height: 10, width: 220, borderRadius: 6, background: "#F2A33A" }} />
      </div>
    ),
    size
  );
}
