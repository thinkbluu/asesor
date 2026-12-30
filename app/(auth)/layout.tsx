import type { CSSProperties, ReactNode } from "react"
import "./auth.css"
import { hanken } from "@/lib/fonts"

// Auth shares the mockup tokens without loading the marketing CSS: the token
// values come from tokens.css, the real font families from next/font here.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="au"
      style={
        {
          // P20: one family everywhere on the public site.
          "--serif": hanken.style.fontFamily,
          "--sans": hanken.style.fontFamily,
          "--mono": hanken.style.fontFamily,
        } as CSSProperties
      }
    >
      {children}
    </div>
  )
}
