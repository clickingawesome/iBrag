import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ eyebrow, title, byline }: { eyebrow: string; title: string; byline?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f8f7",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 420, height: 420, borderRadius: 420, background: "#f1f7cf", display: "flex" }} />
        <div style={{ position: "absolute", right: 80, bottom: -160, width: 360, height: 360, borderRadius: 360, background: "#e1eef0", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "flex-end", fontSize: 56, fontWeight: 700, color: "#193f52", letterSpacing: -1 }}>
          iBrag
          <svg width="30" height="30" viewBox="0 0 24 24" style={{ marginLeft: 2, marginBottom: 30, transform: "rotate(-17deg)" }}>
            <g stroke="#b6d328" strokeWidth="3.4" strokeLinecap="round">
              <path d="M12 2.5v19" />
              <path d="M2.5 12h19" />
              <path d="M5.3 5.3l13.4 13.4" />
              <path d="M18.7 5.3L5.3 18.7" />
            </g>
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#087f83", textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</div>
          <div style={{ marginTop: 18, fontSize: title.length > 70 ? 54 : 64, fontWeight: 700, lineHeight: 1.1, color: "#193f52" }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#4c6571" }}>
          <span>{byline ?? "Career prep from the hiring side of the desk"}</span>
          <span style={{ color: "#193f52", fontWeight: 700 }}>You earned it. Say it well.</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
