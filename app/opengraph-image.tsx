import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} | ${site.role}`;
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
          background: "radial-gradient(circle at 80% 30%, #3b1d8f 0%, #0a0d1c 45%, #04050c 100%)",
          color: "#eef0f8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              background: "linear-gradient(135deg, #7c3aed, #22d3ee)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
              color: "white",
            }}
          >
            {site.shortName}
          </div>
          <div style={{ fontSize: 30, fontWeight: 600 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>Building Digital</div>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, display: "flex" }}>
            Experiences&nbsp;
            <span
              style={{
                backgroundImage: "linear-gradient(90deg, #a78bfa, #22d3ee)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Through Code.
            </span>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#a3a9c2" }}>
          {site.role} · Swift · React · FastAPI · PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}
