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
          background: "#fbf7f1",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 420, height: 420, borderRadius: 420, background: "#fde4dc", display: "flex" }} />
        <div style={{ position: "absolute", right: 80, bottom: -160, width: 360, height: 360, borderRadius: 360, background: "#e3eee6", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "flex-end", fontSize: 56, fontWeight: 700, color: "#1f2a44", letterSpacing: -1 }}>
          <span style={{ position: "relative", display: "flex" }}>
            ı
            <svg width="26" height="26" viewBox="0 0 24 24" style={{ position: "absolute", top: -4, left: -5 }}>
              <path d="M12 0c.6 5.9 2.6 9.6 12 12-9.4 2.4-11.4 6.1-12 12-.6-5.9-2.6-9.6-12-12C9.4 9.6 11.4 5.9 12 0Z" fill="#f26b4e" />
            </svg>
          </span>
          Brag
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#c2452b", textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</div>
          <div style={{ marginTop: 18, fontSize: title.length > 70 ? 54 : 64, fontWeight: 700, lineHeight: 1.1, color: "#1f2a44" }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#5b6478" }}>
          <span>{byline ?? "Career prep from the hiring side of the desk"}</span>
          <span style={{ color: "#1f2a44", fontWeight: 700 }}>You earned it. Say it well.</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
