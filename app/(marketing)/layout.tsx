import type { Metadata } from "next"
import type { CSSProperties } from "react"
import "./marketing.css"
import { hanken } from "@/lib/fonts"
import { UtilBar } from "@/components/marketing/util-bar"
import { SiteHeader } from "@/components/marketing/site-header"
import { SiteFooter } from "@/components/marketing/site-footer"

// The mockup gates reveal-hiding behind a `js` class added before first paint,
// so content stays fully visible when JS never runs.
const jsClassScript = "document.currentScript.parentElement.classList.add('js')"

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mkt"
      // The inline script below adds the `js` class before hydration.
      suppressHydrationWarning
      style={
        {
          // P20: one family everywhere on the public site.
          "--serif": hanken.style.fontFamily,
          "--sans": hanken.style.fontFamily,
          "--mono": hanken.style.fontFamily,
        } as CSSProperties
      }
    >
      <script dangerouslySetInnerHTML={{ __html: jsClassScript }} />
      <UtilBar />
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  )
}
