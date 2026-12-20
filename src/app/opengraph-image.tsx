import { ImageResponse } from "next/og";

export const alt =
  "JAI SRI RAM TRANSPORT — Industrial Road Goods Transportation Across Tamil Nadu";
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
          backgroundColor: "#101820",
          color: "#FFFFFF",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "20px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: "#F36B21",
          }}
        >
          <span>CHENNAI • TAMIL NADU</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            JAI SRI RAM TRANSPORT
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              color: "#F36B21",
            }}
          >
            30 Years of Experience. Moving Businesses Forward.
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#CBD5E1",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Manufacturing &amp; Factory Freight • Warehouse-to-Warehouse Logistics
            • Eicher 17 FT &amp; Customised Bolero 9 FT Fleet
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#E2E8F0",
          }}
        >
          <span>+91 9790742687 | +91 9360411418</span>
          <span>jaisriramtransport11@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
