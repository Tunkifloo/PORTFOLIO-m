import type { L } from "@/lib/i18n/config"

export const profile = {
  name: "Adrián Cisneros",
  fullName: "Adrián Nicolás Cisneros Bartra",
  handle: "acisneros",
  title: {
    es: "Desarrollador Full Stack",
    en: "Full Stack Developer",
  } satisfies L,
  tagline: {
    es: "con formación en Arquitectura de Software",
    en: "with Software Architecture training",
  } satisfies L,
  current: {
    es: "Freelance · Disponible para nuevas oportunidades",
    en: "Freelance · Open to new opportunities",
  } satisfies L,
  location: { es: "Trujillo, Perú", en: "Trujillo, Peru" } satisfies L,
  bio: {
    es: [
      "Desarrollador Full Stack, egresado de Ingeniería de Computación y Sistemas (UPAO) y con especialización en Arquitectura de Software (TECSUP). Trabajo principalmente con Java y Spring Boot, Python y TypeScript (Angular, React).",
      "He desarrollado productos y sistemas a medida: un SaaS para cocheras, módulos de ERP, facturación electrónica y automatizaciones de WhatsApp con agentes de IA.",
      "Ahora trabajo como freelance y busco un equipo al que sumarme. Mi tesis fue SynapseOps, una plataforma MLOps low-code que evaluamos con 62 estudiantes; el artículo está en revisión en IEEE Transactions on Education.",
    ],
    en: [
      "Full Stack developer. I completed Computer and Systems Engineering at UPAO and a specialization in Software Architecture at TECSUP. I work mainly with Java and Spring Boot, Python and TypeScript (Angular, React).",
      "I have built products and custom systems: a parking SaaS, ERP modules, e-invoicing, and WhatsApp automations with AI agents.",
      "I currently freelance and I am looking for a team to join. My thesis was SynapseOps, a low-code MLOps platform we evaluated with 62 students; the article is under review at IEEE Transactions on Education.",
    ],
  } satisfies L<string[]>,
  photo: { avatar: "/profile/avatar.webp", portrait: "/profile/portrait.webp" },
  email: "nicolocisneros@gmail.com",
  links: {
    github: "https://github.com/Tunkifloo",
    linkedin: "https://www.linkedin.com/in/adrian-n-cisneros-bartra-045b96255",
    instagram: "https://www.instagram.com/acisneros.tsx",
    site: "https://acisneros-portfolio.vercel.app",
  },
  cv: { es: "/cv/CV-Adrian-Cisneros-ES.pdf", en: "/cv/CV-Adrian-Cisneros-EN.pdf" } satisfies L,
  languages: {
    es: ["Español: nativo", "Inglés: B2 (intermedio alto)"],
    en: ["Spanish: native", "English: B2 (upper intermediate)"],
  } satisfies L<string[]>,
}

/** Stack agrupado igual que en el CV. Pocas líneas a propósito. */
export const skills: { group: L; items: string[] }[] = [
  { group: { es: "Lenguajes", en: "Languages" }, items: ["Java", "Python", "TypeScript", "SQL"] },
  { group: { es: "Frameworks", en: "Frameworks" }, items: ["Spring Boot", "FastAPI", "Angular", "React", "Next.js", "Astro"] },
  { group: { es: "Datos e infraestructura", en: "Data and infrastructure" }, items: ["PostgreSQL", "MySQL", "Docker", "AWS", "Git"] },
  { group: { es: "IA y automatización", en: "AI and automation" }, items: ["LangChain", "LangGraph", "OpenCV", "YOLOv8", "WhatsApp API"] },
  { group: { es: "También he trabajado con", en: "Also worked with" }, items: ["C#", ".NET", "ASP.NET"] },
  { group: { es: "Prácticas", en: "Practices" }, items: ["REST APIs", "Hexagonal", "DDD", "Testing", "Scrum"] },
]

/** Formación, la más reciente primero. */
export const education: {
  id: string
  school: string
  short: string
  logo?: string
  /** El logo ya trae su fondo: se muestra a sangre, sin la placa clara. */
  logoFill?: boolean
  degree: L
  period: { start: string; end?: string }
  note: L
}[] = [
  {
    id: "upao",
    school: "Universidad Privada Antenor Orrego (UPAO)",
    short: "UPAO",
    logo: "/education/upao.webp",
    logoFill: true,
    degree: { es: "Ingeniería de Computación y Sistemas", en: "Computer and Systems Engineering" },
    period: { start: "2021-04", end: "2026-12" },
    note: { es: "Egresado · tesis sustentada y aprobada", en: "Program completed · thesis defended and approved" },
  },
  {
    id: "tecsup",
    school: "TECSUP",
    short: "TECSUP",
    logo: "/certs/tecsup-logo.png",
    degree: { es: "Programa de Especialización en Arquitectura de Software", en: "Software Architecture Specialization Program" },
    period: { start: "2025-08", end: "2025-12" },
    note: { es: "180 horas · nota 19/20", en: "180 hours · grade 19/20" },
  },
]
