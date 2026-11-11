---
name: Adrián Cisneros · Portfolio
description: A bilingual developer portfolio rendered as one live shell session on warm graphite with amber phosphor.
colors:
  graphite-ground: "hsl(40 9% 6.5%)"
  pane-graphite: "hsl(42 8% 9.5%)"
  pane-raised: "hsl(40 9% 12.5%)"
  hairline: "hsl(38 9% 17%)"
  bone: "hsl(41 33% 89%)"
  ash: "hsl(39 9% 60%)"
  comment-grey: "hsl(39 8% 53%)"
  amber-phosphor: "hsl(38 92% 56%)"
  amber-ink: "hsl(36 60% 7%)"
  sage-ok: "hsl(140 24% 64%)"
  ember-error: "hsl(6 70% 62%)"
typography:
  display:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "clamp(2.5rem, 7.2vw, 5.75rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.75
    fontFeature: "\"ss01\", \"cv11\""
  command:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.375
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1rem
rounded:
  hair: "2px"
  sm: "4px"
  lg: "6px"
  dot: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "48px"
  section: "64px"
components:
  command:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.command}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  command-hover:
    textColor: "{colors.amber-phosphor}"
  command-primary:
    backgroundColor: "{colors.amber-phosphor}"
    textColor: "{colors.amber-ink}"
    typography: "{typography.command}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  flag:
    backgroundColor: "transparent"
    textColor: "{colors.ash}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  flag-production:
    textColor: "{colors.amber-phosphor}"
  filter-flag:
    textColor: "{colors.ash}"
    typography: "{typography.command}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  filter-flag-active:
    backgroundColor: "{colors.amber-phosphor}"
    textColor: "{colors.amber-ink}"
  pane:
    backgroundColor: "{colors.pane-graphite}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
  pane-title:
    textColor: "{colors.ash}"
    typography: "{typography.label}"
    padding: "8px 16px"
  nav-link:
    textColor: "{colors.ash}"
    typography: "{typography.command}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
  nav-link-active:
    backgroundColor: "{colors.pane-raised}"
    textColor: "{colors.amber-phosphor}"
---

# Design System: Adrián Cisneros · Portfolio

## Overview

**Creative North Star: "The Live Shell Session"**

The whole site reads as one terminal session that is happening now. Every section opens with a typed prompt (`guest@acisneros:~$ <command>`) and what follows is that command's real output: a name at display scale, an `ls` of projects, a `git log` of experience, a `cat` of certificates, a closing prompt with a blinking amber cursor. The interface is the metaphor, not a decoration on top of it: buttons are commands, filters are flags, containers are tmux-style panes with titled rules.

The material is warm graphite rather than pure black, lit by a single amber phosphor. Depth comes from three close graphite steps and 1px hairlines, never from glow, gradient or shadow. Mono carries everything that a shell would print (commands, labels, metadata, the display name); a grotesk carries everything a person would read (titles, summaries, long-form copy). The density is calm: generous section rhythm (64px), panes that breathe, reading measures held to 62–72ch.

The world rejects neon green-on-black, CRT glow and scanlines, and window chrome with traffic-light dots.

**Key Characteristics:**
- One prompt per section; the command is the section heading.
- Warm graphite ground with panes one tonal step lighter and hairline rules.
- Amber phosphor as the only accent: prompts' path, cursor, the filled command, live values.
- Mono for machine voice, Schibsted Grotesk for human voice.
- Flat surfaces; depth is tonal, not shadowed.
- Motion is typing and streaming, once per session, always skippable.

## Colors

A warm, near-monochrome graphite range lit by one amber phosphor, with sage reserved for success and status.

### Primary
- **Amber Phosphor** (`amber-phosphor`): the prompt path (`~`), the cursor, text selection, focus outlines, the one filled command per session block, the active filter and nav item, the surname in the display name, inline links (`ver todos los proyectos →`, `verificar`), metric values and grades, and the `production` flag. 9.63:1 on the ground.
- **Amber Ink** (`amber-ink`): text on amber fills (filled command, active filter, selection). 9.29:1 on amber.

### Secondary
- **Sage OK** (`sage-ok`): the prompt user (`acisneros`), `✓` lines in terminal covers, the "currently at" status dot, highlight bullets, data-tier strokes in architecture diagrams. Never used for actions.

### Neutral
- **Graphite Ground** (`graphite-ground`): page background, `themeColor`, scrollbar thumb border.
- **Pane Graphite** (`pane-graphite`): every pane, card, list container and terminal cover.
- **Pane Raised** (`pane-raised`): hover rows inside list panes, the active nav item, diagram node fills.
- **Hairline** (`hairline`): every border, divider, pane-title rule and scrollbar thumb.
- **Bone** (`bone`): primary text; long-form copy runs at 90% opacity of it.
- **Ash** (`ash`): secondary text, summaries, pane titles, flags. 6.9:1 on ground, 5.89:1 on raised.
- **Comment Grey** (`comment-grey`): shell punctuation (`:`, `$`, `@`, `#`, `·`), stack lists, idle arrows, past-entry dots. 5.51:1 on ground, 4.70:1 on raised; it stays a text color, not a decoration.
- **Ember Error** (`ember-error`): reserved destructive tone; currently unused on public surfaces.

### Named Rules
**The Single Phosphor Rule.** Amber is the only hue that signals "live or actionable". No second accent, no blue links, no colored categories; categories are flags in ash.

**The One Filled Command Rule.** Each session block carries at most one amber-filled command (`./cv --download`, the email, the primary project link). Every other action is an outlined command or an amber text link.

**The Sage Means OK Rule.** Sage marks success, identity of the prompt user and present-tense status. It never fills a button.

## Typography

**Display Font:** JetBrains Mono (with ui-monospace, monospace)
**Body Font:** Schibsted Grotesk (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono

**Character:** The mono is the machine's voice and also the owner's name, set large and tight so the shell itself feels authored; the grotesk is compact and slightly editorial, so titles and summaries read as a person speaking between commands. Body text enables stylistic sets `ss01` and `cv11`.

### Hierarchy
- **Display** (mono 500, clamp(2.5rem, 7.2vw, 5.75rem), line-height 0.95, -0.04em): the name in the `whoami` output, first name in bone, surname in amber. About page uses the same voice at 2.25rem → 3.75rem.
- **Headline** (grotesk 600, 2.25rem, stepping to 3.75rem from md, 1.05, tight tracking): project detail titles; the contact lead runs at 1.875rem → 2.75rem, leading-tight.
- **Title** (grotesk 600, 1.125rem, tight tracking): list rows, experience roles, certificate names. The lead project tile scales to 1.5rem → 1.75rem; secondary tiles 1.125rem → 1.25rem.
- **Lead** (grotesk 400, 1.25rem → 1.5rem, 1.375): hero title and tagline, project summary; the tagline continues in ash after the bone title.
- **Body** (grotesk 400, 1.05rem, 1.75, max 62–72ch): overview and bio paragraphs. Summaries in lists use 0.95rem at 1.625 in ash.
- **Command** (mono 400, 0.875rem → 0.95rem, snug): prompts, buttons, nav, filters, inline action links.
- **Label** (mono 400, 0.75rem): pane titles, flags, dates, employment type, stack lists; numbers use tabular figures.

### Named Rules
**The Two Voices Rule.** If a shell would print it, set it in mono; if a person would say it, set it in the grotesk. Project-detail subsection headings are printed as markdown (`## overview`) in mono amber, because that is how the file reads.

**The Tabular Numbers Rule.** Dates, hours, grades and metrics always use tabular figures.

## Layout

A single centered container (max 1280px, 16px side padding, 32px from md) holds a vertical stack of sessions. Each session is a prompt line followed by its output, separated by 64px of vertical rhythm (48px top for the first after the hero). The first viewport is one full-width pane (`zsh · acisneros`) whose content sits at 48px padding on desktop, a two-column grid on large screens: identity and commands left, a 25rem `neofetch` block right (hidden below lg). Featured projects use a 12-column split, 7 for the lead tile and 5 for a stacked pair, 20px gutters. List panes (experience, certificates, all projects) use internal grids such as 13rem date column + content, or 10rem thumbnail + content + arrow. Project detail pairs a reading column with a 20rem sticky sidebar of panes. On mobile everything collapses to one column; the prompt drops the `user@host` part and keeps `~$`; the nav becomes a horizontally scrolling second row under the header. Sections carry `scroll-margin-top` for the 56px sticky header.

## Elevation & Depth

The system is flat. Depth is tonal: ground, pane (one step up) and raised (two steps up), each edged with a 1px hairline. Hover in list panes raises the row to the raised tone rather than lifting it. The sticky header is the one translucent surface: ground at 80–95% opacity with a backdrop blur so content passes beneath it. The reveal motion uses a 2px blur that resolves to sharp as output arrives; it is a transition, not a resting effect.

### Named Rules
**The No-Glow Rule.** No box-shadow, text-shadow, glow or gradient on any surface; amber is light enough on graphite without bloom.

**The Tonal Step Rule.** To separate a surface, step one tone up and draw a hairline. Never add a shadow to do it.

## Shapes

Corners are barely softened: panes, commands, flags, thumbnails and nav items share a 4px radius; focus outlines use 2px; the generated dialog layer uses 6px. Status markers are small circles (6–8px) in amber, sage or comment grey; about-page highlight bullets are 10×4px comment-grey bars. Panes have a titled top rule: a mono label followed by a 1px line that runs to the edge, the tmux idiom that replaces window chrome. Screenshots sit inside a pane with a host-name rule (`parkioperu.com`) above them, cropped from the top.

## Components

### Buttons (commands)
Commands, not buttons: the label is the invocation.
- **Shape:** gently squared (4px), 1px hairline border, 10px × 16px padding, mono 0.875rem, 8px icon gap with a 16px line icon.
- **Primary:** amber fill and border, amber-ink text; hover drops the fill to 90%.
- **Outlined:** transparent, bone text, hairline border; hover turns border to amber at 60% and text to amber. 200ms color transition on the expo-out curve.
- **Focus:** 2px amber outline, 3px offset (global).
- **Text link:** mono amber with a trailing arrow, underline on hover, for "see all" and "verify".

### Chips (flags)
- **Style:** hairline border, 4px radius, 2px × 8px, mono 0.75rem in ash. Used for stack items, category (`--ai`), kind.
- **State:** the `production` kind tints border (amber at 50%) and text amber. Filter flags on the projects index are larger (6px × 12px, 0.875rem) with a tabular count; active is amber-filled with amber-ink text and the count at 70% opacity; inactive hovers to an amber border.

### Cards / Containers (panes)
- **Corner Style:** 4px.
- **Background:** pane graphite; rows hover to pane raised.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px hairline; list panes divide rows with hairlines.
- **Internal Padding:** 16px, 20px or 24px by density; hero pane 20px → 32px → 48px.
- **Pane title:** mono 0.75rem ash label, 8px × 16px, bottom hairline, rule extending to the right edge.

### Project tile
A pane whose top is a cover (real screenshot framed by a host-name rule, or a typed terminal cover for interface-less projects), then title, flags with year and a corner arrow, summary, and stack flags. Hover turns the border amber at 50% and nudges the arrow up-right 2px in amber (300ms expo-out). The lead tile uses a 3:2 cover and lists three sage-bulleted highlights; secondary tiles use 16:7.

### Navigation
Sticky 56px header in mono 0.875rem: `guest@acisneros` brand (user in sage, `@` in comment), path-style links (`~/`, `~/proyectos`, `~/sobre-mi`) in ash, active link on pane-raised in amber, a bordered ES/EN segmented switch, and a `⌘K` trigger. On mobile the links move to a scrolling row below.

### Session (signature)
Each section's heading is a prompt: sage user, comment `:`, amber path, comment `$`, bone command. On first visit per route (and only when motion is allowed) the command types at 28–66ms per character with an amber block cursor, then `[data-reveal]` output fades up 6px from a 2px blur, staggered 55ms per item (capped at 14), on the expo-out curve. Click, Enter or Esc completes every session at once. Content is always in the server HTML; reduced motion and repeat visits show the final state.

### Terminal cover
A miniature pane for projects without a UI: title rule with `zsh`, mono lines with amber `$` prompts, sage OK lines and ash muted lines. Types once on entering view and replays on hover; static under reduced motion.

### Command palette
Opened with `/`, Ctrl/⌘+K or the header trigger. Mono list of shell actions (`cd ~/proyectos`, `lang en`, CV, copy email) and projects with amber chevrons, on the pane surface.

## Do's and Don'ts

### Do:
- **Do** open every new section with a `Session` prompt whose command describes the output honestly (`ls`, `cat`, `git log`).
- **Do** write actions as commands (`./cv --download`, `cd proyectos`) and filters as flags (`--ai`).
- **Do** keep one amber-filled command per session block; everything else outlined or as amber text links.
- **Do** separate surfaces with a tonal step plus a 1px hairline.
- **Do** title panes with the mono label-and-rule, and frame screenshots with a host-name rule.
- **Do** set machine output in JetBrains Mono and reading copy in Schibsted Grotesk, with tabular figures for every number.
- **Do** keep content present in server HTML and gate motion behind the session flag and `prefers-reduced-motion`.

### Don't:
- **Don't** add glow, text-shadow, box-shadow or gradients to any surface.
- **Don't** draw red/yellow/green window-chrome dots; panes use the titled rule.
- **Don't** introduce a second accent hue or green-on-black neon; sage stays a status color.
- **Don't** use comment grey for anything that must be read as primary content, or below its measured contrast on pane-raised.
- **Don't** replay session typing on every visit or block reading behind it; it is once per route per session and always skippable.
