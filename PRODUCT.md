# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: recruiters and tech leads evaluating Adrián Cisneros for a full stack role, locally (Peru) and for remote international teams. They skim fast, open one or two projects and decide whether to download the CV or reach out.
- Secondary: companies looking for a freelance developer to build a system, SaaS, landing page or AI/WhatsApp automation. Success is a message asking for a quote.

## Product Purpose

Personal portfolio of Adrián Cisneros, Full Stack developer with Software Architecture training. It turns the CV into evidence: real projects, verifiable certifications and a clear path to contact or download the CV. Success means interviews first and freelance leads second.

## Positioning

A full stack developer with an architecture foundation who ships complete products to production (Parkio, a SaaS sold by CorAll) and applies real AI (multi-agent systems with LangChain, computer vision with YOLOv8 and custom ML). The title is "Full Stack Developer", never "Backend" alone and never "Software Architect".

## Operating Context

- Visitors arrive from LinkedIn, GitHub or a CV link, often on mobile.
- The same content exists in the CV (`cv/`, not versioned) and must stay consistent with it.
- Bilingual: Spanish and English, each fully translated, with no mixed-language copy.

## Capabilities and Constraints

- Next.js 15 App Router, React 19, Tailwind 3, shadcn/ui, deployed on Vercel.
- Routes per locale (`/es`, `/en`); content lives in `lib/content/` as the single source of truth.
- Pages: home, about (experience, education, certifications), projects list with filters, project detail.
- CV download per locale, published without the phone number.
- The terminal command-loading animation is a confirmed signature element and must be kept or improved.

## Brand Commitments

- Terminal / developer identity, dark interface (the owner chose to keep dark only for now).
- Name: Adrián Cisneros. Handle: acisneros / Tunkifloo.
- Voice: direct and plain, no inflated claims; same tone as the CV.

## Evidence on Hand

- Parkio: live site https://www.parkioperu.com, brand SVGs and screenshots in `public/project/parkio/`.
- MOVICAR: public repo, 47/47 tests and 14/14 scenarios per its README; screenshot pending.
- SynapseOps: public repo, two YouTube videos, platform logs (44/45 training runs, 39/39 deployments passing health check). Team of two with Alfredo Guzmán. Load-test latency is not used: the capstone report shows two conflicting runs.
- Research (`lib/content/research.ts`): thesis defended and approved on 2026-12-22 (N = 62) and an article under review at IEEE Transactions on Education. Never say "published" or host the PDF until it is accepted; results describe a change, not causation.
- Face recognition: 85-92% test accuracy, 25+ endpoints, 95% coverage (confirmed by the owner).
- Certifications with PDFs in `public/certs/` and public validator URLs.
- Must not fabricate: availability percentages, speed-ups, team sizes beyond the confirmed 5 at Plenamente, client logos or testimonials. Old metrics (99.9%, 60%, 40%, MVP 25% early, 92% IoT accuracy, 1000+ readings/min) were removed on purpose.
- Stock images from the web are being replaced; photos of identifiable third parties (for example the Plenamente landing) are not reused.

## Product Principles

1. Evidence over adjectives: every claim links to a repo, a site, a validator or stays out.
2. Fast path to action: CV download and contact are never more than one step away.
3. The terminal is the signature, not a gate: animation adds character but never blocks content or hurts SEO.
4. One language at a time, fully translated.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` (terminal animations show their final state instantly), keyboard access with visible focus, WCAG AA contrast on the dark theme.
