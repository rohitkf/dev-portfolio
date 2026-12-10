import { ImageResponse } from "next/og"
import { site } from "@/lib/site"

export const alt = `${site.name} — ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#efeae2",
        backgroundColor: "#07061a",
        backgroundImage:
          "radial-gradient(circle at 85% 20%, rgba(143,91,255,0.45), transparent 55%), radial-gradient(circle at 10% 95%, rgba(255,122,77,0.3), transparent 50%)",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 28,
          letterSpacing: 4,
          color: "#a7a2c4",
        }}
      >
        {site.name.toUpperCase()}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            lineHeight: 1.05,
            letterSpacing: -3,
            maxWidth: 940,
          }}
        >
          I build AI agents and the products around them.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 30,
            color: "#a7a2c4",
          }}
        >
          {site.role} · {site.location}
        </div>
      </div>
    </div>,
    size
  )
}
