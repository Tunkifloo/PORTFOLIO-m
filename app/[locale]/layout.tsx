import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google"
import "../globals.css"
import { isLocale, locales, type Locale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/dictionary"
import { profile } from "@/lib/content/profile"
import { projects } from "@/lib/content/projects"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CommandPalette } from "@/components/site/command-palette"
import { AnimScript } from "@/components/site/anim-script"
import { SkipListener } from "@/components/site/session"
import { StrokeField } from "@/components/site/stroke-field"

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })
const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" })

export const viewport: Viewport = { themeColor: "#121110", colorScheme: "dark" }

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = getDictionary(locale)
  return {
    metadataBase: new URL(profile.links.site),
    title: { default: d.meta.title, template: `%s · ${profile.name}` },
    description: d.meta.description,
    authors: [{ name: profile.fullName, url: profile.links.site }],
    creator: profile.fullName,
    keywords: ["Adrián Cisneros", "Full Stack Developer", "Java", "Spring Boot", "TypeScript", "Angular", "React", "Python", "LangChain", "Trujillo", "Perú"],
    alternates: {
      canonical: `/${locale}`,
      languages: { es: "/es", en: "/en", "x-default": "/es" },
    },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_PE" : "en_US",
      siteName: profile.name,
      title: d.meta.title,
      description: d.meta.description,
      url: `/${locale}`,
    },
    twitter: { card: "summary_large_image", title: d.meta.title, description: d.meta.description },
    robots: { index: true, follow: true },
  }
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const dict = getDictionary(locale)

  return (
    <html lang={locale} className={`${mono.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <AnimScript />
      </head>
      <body className="min-h-dvh flex flex-col">
        <StrokeField />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:font-mono focus:text-sm focus:text-primary-foreground"
        >
          {locale === "es" ? "Ir al contenido" : "Skip to content"}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main id="main" className="relative z-10 flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
        <CommandPalette
          locale={locale}
          dict={dict}
          email={profile.email}
          cv={profile.cv[locale]}
          projects={projects.map((p) => ({ slug: p.slug, title: p.title[locale] }))}
        />
        <SkipListener />
      </body>
    </html>
  )
}
