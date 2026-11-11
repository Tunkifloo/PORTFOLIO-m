---
version: 1
slug: "app-locale-page-tsx"
primary_target: "app/[locale]/page.tsx"
related_targets: ["app/[locale]/about/page.tsx","app/[locale]/projects/page.tsx","app/[locale]/projects/[slug]/page.tsx"]
---

# Portfolio surfaces (home, about, projects, project detail)

Mode: Experience (portfolio; the work leads). Bilingual routes /es and /en.

Audience: recruiters and tech leads first, freelance clients second. Action: download CV, open a project, write an email. Proof: Parkio live, MOVICAR repo, face recognition metrics, verifiable certificates. Constraints: dark only, terminal identity, content from lib/content, no fabricated claims, reduced motion respected, SEO-rendered content.

## Direction contract

THESIS: The whole site is one live shell session: every section is a command and its real output. It refuses the hero-headline-subcopy-button over three equal cards, and the green-on-black neon glow.

OWN-WORLD: Warm graphite ground, panes one step lighter with hairline rules, bone-white text, amber phosphor for prompts, cursor and the single primary action, a muted sage for success lines, grey for comments. No glow, no gradients, no traffic-light dots: panes carry tmux-style titled rules. JetBrains Mono for commands, labels, metadata and the display name; Schibsted Grotesk for reading copy. Buttons are commands (`./cv --download`), filters are flags (`--ai`).

STORY: In seconds the visitor reads who Adrián is, what he does now and where; can download the CV or jump to projects; scrolls through `ls ~/projects`, `git log` of experience, `cat certs/` with verify links, and closes on `contact` with a copyable email.

FIRST VIEWPORT: One full-width session pane. Prompt `adrian@trujillo:~$ whoami` types in; output sets the name at display scale in mono, title and tagline, a live line "Software Engineer @ CorAll", location. Below, three command buttons, amber primary `./cv --download`. Desktop right column: a compact neofetch-style stack block. The next prompt `ls ~/projects --featured` peeks above the fold.

SIGNATURE: Commands type when their section enters view, once per session; output streams line by line; click, Enter or Esc skips; reduced motion shows final state. Command palette on `/` or Ctrl+K (`projects`, `cv`, `lang en`).

FORM: user-pinned direction (shell session, amber phosphor), position 1 of 3 offered; no seed roll, pinned direction beats the roll.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
