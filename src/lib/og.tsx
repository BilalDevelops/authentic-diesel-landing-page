import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { business, images } from "@/content/site";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared 1200×630 social card for Open Graph and Twitter/X. Rendered once, at build time. */
async function getLogoDataUrl() {
  const logo = await readFile(join(process.cwd(), "public", images.logo.schemaSrc));
  return `data:image/png;base64,${logo.toString("base64")}`;
}

export async function renderOgImage() {
  const logoSrc = await getLogoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "64px 72px",
          backgroundImage: "linear-gradient(135deg, #0A1F44 0%, #1D4ED8 55%, #0EA5E9 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
          <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#BAE6FD", fontWeight: 700 }}>
            Pensacola, FL · Light, Medium & Heavy Duty
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, marginTop: 18, textTransform: "uppercase" }}>
            Diesel Repair in Pensacola
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 18 }}>{business.name}</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: 36,
              background: "white",
              color: "#0A1F44",
              borderRadius: 18,
              padding: "16px 28px",
              fontSize: 46,
              fontWeight: 800,
              alignSelf: "flex-start",
            }}
          >
            Call {business.phone}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={logoSrc} width={400} height={350} style={{ objectFit: "contain" }} />
      </div>
    ),
    OG_SIZE,
  );
}
