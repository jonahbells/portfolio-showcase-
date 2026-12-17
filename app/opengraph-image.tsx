import { ImageResponse } from "next/og";

export const alt = "Jonah del Rosario — Senior Fullstack & Mobile Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "#000000",
          color: "#f5f5f7",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "-0.04em",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <span>JD</span>
            <span style={{ color: "#2997ff" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 400,
              color: "#a1a1a6",
              letterSpacing: "0em",
            }}
          >
            Senior Fullstack &amp; Mobile Engineer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 78,
              lineHeight: 1.06,
              fontWeight: 500,
              letterSpacing: "-0.035em",
            }}
          >
            <span>Web &amp; mobile apps,</span>
            <span style={{ color: "#2997ff" }}>front to back.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: "#a1a1a6",
              maxWidth: 880,
            }}
          >
            Jonah del Rosario · Production Next.js dashboards, React Native (Expo) apps, and cloud APIs.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: "1px solid #2c2c2e",
            fontSize: 20,
            color: "#a1a1a6",
          }}
        >
          <span>Next.js · React Native · Expo · Supabase · AWS</span>
          <span>Philippines (GMT+8)</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
