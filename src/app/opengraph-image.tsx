import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: "#101310",
          color: "#FFFFFF",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "999px",
                backgroundColor: "#12B76A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#101310",
                fontSize: "24px",
                fontWeight: 900,
              }}
            >
              →
            </div>
            <span style={{ fontSize: "30px", fontWeight: 800 }}>transnova</span>
          </div>

          <div
            style={{
              backgroundColor: "#FFD84D",
              color: "#231B00",
              padding: "10px 20px",
              borderRadius: "999px",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            India-First Global Settlement
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "920px",
            }}
          >
            Move money across borders in minutes, not days.
          </div>
          <div style={{ fontSize: "26px", color: "#C5C7C2" }}>
            0% hidden FX markup · Direct local bank payouts · 24/7 instant rails
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
