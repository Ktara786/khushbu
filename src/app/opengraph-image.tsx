import { ImageResponse } from "next/og";
import { portfolio } from "@/data";

export const alt = portfolio.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#F5F5FA 0%,#E4DDFA 100%)", color: "#171725" }}>
        <div style={{ fontSize: 28, color: "#8B75D8", fontWeight: 600 }}>{portfolio.hero.greeting}</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 8 }}>{portfolio.person.name}</div>
        <div style={{ fontSize: 44, color: "#8B75D8", marginTop: 8 }}>{portfolio.person.titleShort}</div>
      </div>
    ),
    size,
  );
}
