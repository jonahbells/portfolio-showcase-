import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141416",
          borderRadius: "9999px",
          color: "#f5f5f7",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: 64,
          fontWeight: 600,
          letterSpacing: "-0.055em",
        }}
      >
        JD
      </div>
    ),
    { ...size }
  );
}
