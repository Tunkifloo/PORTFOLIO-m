import type { Locale } from "./config"
import type { Period, ProjectCategory, ProjectKind } from "@/lib/content/types"

const es = {
  meta: {
    title: "Adrián Cisneros · Desarrollador Full Stack",
    description:
      "Desarrollador Full Stack con formación en Arquitectura de Software. Java, Spring Boot, Python y TypeScript. Disponible para nuevas oportunidades. Trujillo, Perú.",
    projects: "Proyectos",
    about: "Sobre mí",
    services: "Servicios",
    research: "Investigación",
  },
  nav: { home: "inicio", services: "servicios", projects: "proyectos", research: "investigación", about: "sobre-mí", menu: "Menú", close: "Cerrar menú", palette: "Comandos" },
  lang: { label: "Idioma", switchTo: "English" },
  hero: {
    downloadCv: "./cv --descargar",
    seeProjects: "cd proyectos",
    contact: "mail adrian",
    now: "ahora",
    stack: "stack",
    skip: "Saltar animación",
  },
  home: {
    featured: "ls ~/proyectos --destacados",
    allProjects: "ver todos los proyectos",
    research: "cat ~/investigación/README.md",
    researchMore: "ver método, resultados y límites",
    experience: "git log --experiencia",
    fullHistory: "historia completa",
    stack: "cat stack.yml",
    certs: "ls certificaciones/",
    contact: "contacto",
    contactLead: "¿Qué quieres construir? Contáctame.",
    services: "acisneros --help",
    servicesUsage: "Uso: acisneros <servicio>. Esto es lo que podemos construir juntos.",
    servicesProof: "ver caso",
    servicesCta: "acisneros contacto",
    servicesAll: "ver servicios en detalle",
    ideaLabel: "Cuéntame tu idea",
    ideaHint: "Escribe tu idea y presiona Enter: se abre tu correo con el mensaje listo.",
    ideaSend: "enviar",
    ideaSubject: "Proyecto desde tu portafolio",
    ideaFallback: { question: "¿No se abrió tu correo?", gmail: "abrir en Gmail", copy: "copiar mensaje", copied: "copiado" },
    ideaPhrases: [
      "¿cuál es tu idea?",
      "¿qué quieres construir?",
      "un SaaS para tu negocio…",
      "automatizar tu WhatsApp con IA…",
      "una app móvil para tu equipo…",
      "un ERP a la medida…",
      "la landing de tu marca…",
    ],
  },
  projects: {
    command: "ls -l",
    lead: "Productos en producción, trabajos freelance y proyectos universitarios y personales. Cada uno con su código o su sitio.",
    all: "--todos",
    empty: "No hay proyectos con ese filtro.",
    back: "cd ..",
    overview: "README.md",
    highlights: "Lo principal",
    architecture: "Arquitectura",
    stack: "Stack",
    links: "Enlaces",
    facts: "Cifras verificables",
    videos: "Videos",
    play: "ver video",
    openYoutube: "abrir en YouTube",
    screens: "Capturas",
    research: "Investigación",
    researchLink: "ver el estudio con 62 estudiantes",
    role: "Mi rol",
    next: "Siguiente",
    prev: "Anterior",
    open: "abrir",
  },
  research: {
    command: "cat README.md",
    seeSoftware: "ver SynapseOps",
    before: "cuaderno",
    after: "SynapseOps",
    resultsCommand: "cat resultados.csv",
    resultsTitle: "Qué encontramos",
    limitsTitle: "Lo que este estudio no demuestra",
    methodCommand: "cat metodo.yml",
    methodTitle: "Cómo lo medimos",
    validityTitle: "Validez y confiabilidad de los instrumentos",
    peopleTitle: "Autores y asesor",
    contributionCommand: "cat contribucion.md",
    contributionTitle: "Qué aporta",
  },
  services: {
    command: "man acisneros",
    lead: "Diseño y construyo software completo para negocios: desde la marca y la landing hasta el sistema, la app y las automatizaciones con IA. Cada servicio con un caso real detrás cuando existe.",
    includes: "Incluye",
    stack: "Stack",
    proof: "ver caso",
    process: "cat proceso.md",
    processTitle: "Cómo trabajamos",
    steps: [
      ["Conversación", "Me cuentas el problema y el resultado que buscas. Defino el alcance contigo."],
      ["Propuesta", "Te envío arquitectura, tiempos y costo por etapas, sin letra chica."],
      ["Entregas cortas", "Construyo por partes que puedes probar, con revisiones frecuentes."],
      ["Despliegue y soporte", "Lo pongo en producción, documentado, y acompaño los primeros ajustes."],
    ] as [string, string][],
    cta: "¿Tienes una idea? Escríbela aquí:",
  },
  about: {
    command: "cat sobre-mi.md",
    experience: "git log --experiencia",
    education: "cat educacion.txt",
    certs: "ls certificaciones/",
    languages: "Idiomas",
    verify: "verificar",
    pdf: "ver PDF",
    openExternal: "abrir externo",
    close: "Cerrar",
    pdfMobile: "abrir PDF completo",
    hours: "horas",
    grade: "nota",
    credential: "credencial",
    photoAlt: "Foto de Adrián Cisneros",
  },
  kind: { production: "producción", freelance: "freelance", academic: "universitario", personal: "personal" } satisfies Record<ProjectKind, string>,
  category: { ai: "ia", web: "web", mobile: "móvil", cloud: "cloud" } satisfies Record<ProjectCategory, string>,
  present: "actualidad",
  months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  footer: { built: "Hecho con Next.js. Contenido en español e inglés.", copy: "copiar correo", copied: "copiado" },
  palette: {
    placeholder: "Escribe un comando o busca…",
    empty: "Sin resultados.",
    go: "Ir a",
    lang: "Cambiar a inglés",
    cv: "Descargar CV",
    email: "Copiar correo",
  },
  notFound: { title: "comando no encontrado", body: "Esa ruta no existe.", back: "volver al inicio" },
}

type Dict = typeof es

const en: Dict = {
  meta: {
    title: "Adrián Cisneros · Full Stack Developer",
    description:
      "Full Stack developer with Software Architecture training. Java, Spring Boot, Python and TypeScript. Open to new opportunities. Trujillo, Peru.",
    projects: "Projects",
    about: "About",
    services: "Services",
    research: "Research",
  },
  nav: { home: "home", services: "services", projects: "projects", research: "research", about: "about", menu: "Menu", close: "Close menu", palette: "Commands" },
  lang: { label: "Language", switchTo: "Español" },
  hero: {
    downloadCv: "./cv --download",
    seeProjects: "cd projects",
    contact: "mail adrian",
    now: "now",
    stack: "stack",
    skip: "Skip animation",
  },
  home: {
    featured: "ls ~/projects --featured",
    allProjects: "see all projects",
    research: "cat ~/research/README.md",
    researchMore: "see method, results and limits",
    experience: "git log --experience",
    fullHistory: "full history",
    stack: "cat stack.yml",
    certs: "ls certifications/",
    contact: "contact",
    contactLead: "What do you want to build? Get in touch.",
    services: "acisneros --help",
    servicesUsage: "Usage: acisneros <service>. This is what we can build together.",
    servicesProof: "see case",
    servicesCta: "acisneros contact",
    servicesAll: "see services in detail",
    ideaLabel: "Tell me your idea",
    ideaHint: "Type your idea and press Enter: your email opens with the message ready.",
    ideaSend: "send",
    ideaSubject: "Project from your portfolio",
    ideaFallback: { question: "Email didn't open?", gmail: "open in Gmail", copy: "copy message", copied: "copied" },
    ideaPhrases: [
      "what's your idea?",
      "what do you want to build?",
      "a SaaS for your business…",
      "automate your WhatsApp with AI…",
      "a mobile app for your team…",
      "a custom ERP…",
      "your brand's landing page…",
    ],
  },
  projects: {
    command: "ls -l",
    lead: "Products in production, freelance work, and university and personal projects. Each one with its code or its site.",
    all: "--all",
    empty: "No projects match that filter.",
    back: "cd ..",
    overview: "README.md",
    highlights: "Highlights",
    architecture: "Architecture",
    stack: "Stack",
    links: "Links",
    facts: "Verifiable figures",
    videos: "Videos",
    play: "play video",
    openYoutube: "open on YouTube",
    screens: "Screenshots",
    research: "Research",
    researchLink: "see the study with 62 students",
    role: "My role",
    next: "Next",
    prev: "Previous",
    open: "open",
  },
  research: {
    command: "cat README.md",
    seeSoftware: "see SynapseOps",
    before: "notebook",
    after: "SynapseOps",
    resultsCommand: "cat results.csv",
    resultsTitle: "What we found",
    limitsTitle: "What this study does not show",
    methodCommand: "cat method.yml",
    methodTitle: "How we measured it",
    validityTitle: "Validity and reliability of the instruments",
    peopleTitle: "Authors and advisor",
    contributionCommand: "cat contribution.md",
    contributionTitle: "What it contributes",
  },
  services: {
    command: "man acisneros",
    lead: "I design and build complete software for businesses: from the brand and landing page to the system, the app and AI automations. Each service backed by a real case when one exists.",
    includes: "Includes",
    stack: "Stack",
    proof: "see case",
    process: "cat process.md",
    processTitle: "How we work",
    steps: [
      ["Conversation", "You tell me the problem and the result you're after. We define the scope together."],
      ["Proposal", "I send you the architecture, timeline and cost by stage, with no fine print."],
      ["Short deliveries", "I build in pieces you can test, with frequent reviews."],
      ["Deploy and support", "I put it in production, documented, and stay for the first adjustments."],
    ] as [string, string][],
    cta: "Got an idea? Write it here:",
  },
  about: {
    command: "cat about.md",
    experience: "git log --experience",
    education: "cat education.txt",
    certs: "ls certifications/",
    languages: "Languages",
    verify: "verify",
    pdf: "view PDF",
    openExternal: "open external",
    close: "Close",
    pdfMobile: "open full PDF",
    hours: "hours",
    grade: "grade",
    credential: "credential",
    photoAlt: "Photo of Adrián Cisneros",
  },
  kind: { production: "production", freelance: "freelance", academic: "university", personal: "personal" },
  category: { ai: "ai", web: "web", mobile: "mobile", cloud: "cloud" },
  present: "present",
  months: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"],
  footer: { built: "Built with Next.js. Content in Spanish and English.", copy: "copy email", copied: "copied" },
  palette: {
    placeholder: "Type a command or search…",
    empty: "No results.",
    go: "Go to",
    lang: "Switch to Spanish",
    cv: "Download CV",
    email: "Copy email",
  },
  notFound: { title: "command not found", body: "That route doesn't exist.", back: "back home" },
}

const dictionaries: Record<Locale, Dict> = { es, en }

export function getDictionary(locale: Locale): Dict {
  return dictionaries[locale]
}

export type Dictionary = Dict

/** "ago 2024 – ene 2025", "sep 2026 – actualidad", "2026" */
export function formatPeriod(period: Period, locale: Locale) {
  const d = dictionaries[locale]
  const fmt = (v: string) => {
    const [y, m] = v.split("-")
    return m ? `${d.months[Number(m) - 1]} ${y}` : y
  }
  const start = fmt(period.start)
  if (!period.end) return `${start} – ${d.present}`
  const end = fmt(period.end)
  return start === end ? start : `${start} – ${end}`
}

export function periodYear(period: Period) {
  return period.start.slice(0, 4)
}

/** Ruta con idioma: href("/projects", "en") → "/en/projects" */
export function href(path: string, locale: Locale) {
  return `/${locale}${path === "/" ? "" : path}`
}
