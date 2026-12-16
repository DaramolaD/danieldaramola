import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const C = {
  canvas: "#fdfbf7",
  ink: "#181716",
  muted: "#736e68",
  accent: "#c27854",
  border: "#e6dfd5",
};

/** Shared share-card layout for the site and each case study. */
export function renderOgCard({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: C.canvas,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 22, height: 22, background: C.accent }} />
          <div style={{ fontSize: 30, fontWeight: 700, color: C.ink }}>
            daniel.d
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: C.muted, marginBottom: 20 }}>
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: title.length > 40 ? 60 : 72,
              fontWeight: 700,
              color: C.ink,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 30,
              color: C.muted,
              lineHeight: 1.35,
              maxWidth: 980,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `2px solid ${C.border}`,
            paddingTop: 24,
            fontSize: 24,
            color: C.muted,
          }}
        >
          <div>Daniel Daramola · Full-stack engineer</div>
          <div>danieldaramola.vercel.app</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
