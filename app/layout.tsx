import type { Metadata, Viewport } from "next"
import { Hanken_Grotesk, JetBrains_Mono, Unbounded } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Header } from "@/components/layout/Header"
import { Hud } from "@/components/layout/Hud"
import { Preloader } from "@/components/motion/Preloader"
import { ScrollAnimations } from "@/components/motion/ScrollAnimations"
import { SmoothScroll } from "@/components/motion/SmoothScroll"
import { SceneCanvas } from "@/components/scene/SceneCanvas"
import { Cursor } from "@/components/ui/Cursor"
import { getSiteUrl, site, socials } from "@/lib/site"
import "./globals.css"

const display = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
})

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

const title = `${site.name} — ${site.role}`

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
}

export const viewport: Viewport = {
  themeColor: "#07061a",
  colorScheme: "dark",
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  description: site.description,
  url: getSiteUrl(),
  email: `mailto:${site.email}`,
  sameAs: socials
    .filter((social) => social.id !== "email")
    .map((social) => social.href),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-loading=""
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <noscript>
          <style>{`.preloader{display:none}html[data-loading]{overflow:auto}`}</style>
        </noscript>
        <a
          href="#about"
          className="sr-only z-[110] rounded-full bg-bone px-4 py-2 text-sm font-semibold text-void focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>

        <Preloader />
        <SceneCanvas />
        <Header />
        <main className="relative z-10">{children}</main>
        <Hud />
        <Cursor />

        <SmoothScroll />
        <ScrollAnimations />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
