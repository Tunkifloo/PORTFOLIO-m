import type { MetadataRoute } from "next"
import { locales } from "@/lib/i18n/config"
import { projects } from "@/lib/content/projects"
import { profile } from "@/lib/content/profile"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/projects", "/research", "/about", ...projects.map((p) => `/projects/${p.slug}`)]
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${profile.links.site}/${locale}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${profile.links.site}/${l}${path}`])) },
    })),
  )
}
