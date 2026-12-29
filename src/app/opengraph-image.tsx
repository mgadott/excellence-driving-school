import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — driving lessons in Igbogbo, Ikorodu, Lagos`;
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
          backgroundColor: "#14273E",
          color: "#FFFFFF",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "72px",
              height: "72px",
              backgroundColor: "#27815E",
              color: "#FFFFFF",
              fontSize: "44px",
              fontWeight: 700,
            }}
          >
            E
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              {siteConfig.shortName}
            </span>
            <span
              style={{
                fontSize: "18px",
                letterSpacing: "6px",
                textTransform: "uppercase",
                color: "#9FB0BD",
              }}
            >
              Driving School
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <span
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-1px",
            }}
          >
            Learn to drive.
            <br />
            <span style={{ color: "#34A37A" }}>Drive</span> with confidence.
          </span>
          <span style={{ fontSize: "28px", color: "#C7D1DA" }}>
            {siteConfig.address.full}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #27815E",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#9FB0BD",
          }}
        >
          <span>Driving programmes · Igbogbo, Ikorodu</span>
          <span style={{ color: "#FFFFFF" }}>
            WhatsApp {siteConfig.contact.whatsapp.display}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
