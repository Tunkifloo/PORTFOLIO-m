import { Github, Instagram, Linkedin, Mail } from "lucide-react"
import type { Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/dictionary"
import { profile } from "@/lib/content/profile"

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = [
    { href: profile.links.github, label: "GitHub", icon: Github },
    { href: profile.links.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: profile.links.instagram, label: "Instagram", icon: Instagram },
    { href: `mailto:${profile.email}`, label: profile.email, icon: Mail },
  ]
  return (
    <footer className="relative z-10 mt-24 border-t bg-background/80">
      <div className="container flex flex-col gap-4 py-8 font-mono text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          <span className="text-comment"># </span>
          {profile.fullName} · {profile.location[locale]} · {new Date().getFullYear()}
        </p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {links.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-comment">{dict.footer.built}</p>
      </div>
    </footer>
  )
}
