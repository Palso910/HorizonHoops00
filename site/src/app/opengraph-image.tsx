import { ImageResponse } from "next/og";

export const alt = "Horizon Hoops — Beyond the Court";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0A0A0A", color: "#F5F5F0", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28, letterSpacing: 10 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#FF5A1F" }} />
          HORIZON HOOPS
        </div>
        <div style={{ fontSize: 150, fontWeight: 900, lineHeight: 0.95, marginTop: 40 }}>BEYOND THE COURT.</div>
        <div style={{ fontSize: 28, marginTop: 30, color: "#A3A39C", letterSpacing: 6 }}>PARIS · DROP 0 · RISE ABOVE — VOL. 01</div>
      </div>
    ),
    size
  );
}
