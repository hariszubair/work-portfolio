import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #1F3864 0%, #10203b 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 20,
            background: "#ffffff",
            color: "#1F3864",
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          {profile.initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>{profile.name}</div>
          <div style={{ marginTop: 16, fontSize: 38, color: "#b4c4e6" }}>{profile.headline}</div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#d9e1f2" }}>
            Production AI agents · AI-DLC · Agentic coding · PHP · React
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#d9e1f2" }}>{profile.badges[0]}</div>
      </div>
    ),
    size,
  );
}
