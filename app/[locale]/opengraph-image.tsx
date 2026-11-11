import { ImageResponse } from "next/og"
import { isLocale } from "@/lib/i18n/config"
import { profile } from "@/lib/content/profile"

export const runtime = "edge"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Adrián Cisneros"

export default async function OpenGraph({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  const locale = isLocale(raw) ? raw : "es"
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#121110",
          color: "#ECE6D9",
          padding: 72,
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 26 }}>
          <span style={{ color: "#8FBF9F" }}>guest@acisneros</span>
          <span style={{ color: "#776F62" }}>:</span>
          <span style={{ color: "#F5A524" }}>~</span>
          <span style={{ color: "#776F62" }}>$&nbsp;</span>
          <span>whoami</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 104, letterSpacing: -4, lineHeight: 1, display: "flex", flexDirection: "column" }}>
            <span>Adrián</span>
            <span style={{ color: "#F5A524" }}>Cisneros</span>
          </div>
          <div style={{ fontSize: 34, color: "#ECE6D9" }}>{profile.title[locale]}</div>
          <div style={{ fontSize: 24, color: "#9A9284" }}>{profile.current[locale]} · {profile.location[locale]}</div>
        </div>
        <div style={{ display: "flex", fontSize: 20, color: "#9A9284" }}>Java · Spring Boot · TypeScript · Python · LangChain</div>
      </div>
    ),
    size,
  )
}
