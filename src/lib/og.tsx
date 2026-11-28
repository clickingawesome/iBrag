import { ImageResponse } from "next/og";
import { ACCENT_PATH, WORDMARK_PATH } from "@/components/logo-paths";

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
        <div style={{ position: "absolute", right: -120, top: -120, width: 420, height: 420, borderRadius: 420, background: "#f2f7cb", display: "flex" }} />
        <div style={{ position: "absolute", right: 80, bottom: -160, width: 360, height: 360, borderRadius: 360, background: "#e1eef0", display: "flex" }} />
        <svg width="252" height="116" viewBox="6 2 386 178">
          <path fill="#193F52" fillRule="evenodd" d={WORDMARK_PATH} />
          <path fill="#D8E975" fillRule="evenodd" d={ACCENT_PATH} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#07666a", textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</div>
          <div style={{ marginTop: 18, fontSize: title.length > 70 ? 54 : 64, fontWeight: 700, lineHeight: 1.1, color: "#193f52" }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#506a76" }}>
          <span>{byline ?? "Career prep from the hiring side of the desk"}</span>
          <span style={{ color: "#193f52", fontWeight: 700 }}>You earned it. Say it well.</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
