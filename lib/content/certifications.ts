import type { Certification } from "./types"

export const certifications: Certification[] = [
  {
    id: "software-architecture-tecsup",
    title: { es: "Especialización en Arquitectura de Software", en: "Software Architecture Specialization" },
    issuer: { es: "TECSUP", en: "TECSUP" },
    date: { es: "Ago – Dic 2025", en: "Aug – Dec 2025" },
    hours: 180,
    grade: "19/20",
    credentialId: "COD/CPE/25/253",
    verifyUrl: "https://academico-cloud.tecsup.edu.pe/pcc/",
    pdfPath: "/certs/Certificación-ARQ-SOFT.pdf",
    logoPath: "/certs/tecsup-logo.png",
    topics: {
      es: ["Patrones y estilos arquitectónicos", "Sistemas distribuidos", "Seguridad"],
      en: ["Architectural patterns and styles", "Distributed systems", "Security"],
    },
  },
  {
    id: "pmbok-7",
    title: { es: "Especialización en Gestión de Proyectos (PMBOK 7.ª ed.)", en: "Project Management Specialization (PMBOK 7th ed.)" },
    issuer: { es: "Colegio de Ingenieros del Perú y Netcram Consultores", en: "Peruvian College of Engineers and Netcram Consultores" },
    date: { es: "Dic 2025", en: "Dec 2025" },
    hours: 120,
    grade: "19/20",
    credentialId: "GPB25NV-12N72",
    verifyUrl: "https://netcram.com/certificados/?search=74438480",
    pdfPath: "/certs/Certificación-GestiónProyectos.pdf",
    logoPath: "/certs/cip-logo.png",
    topics: {
      es: ["Ciclo de vida del proyecto", "Planificación", "KPIs", "Liderazgo"],
      en: ["Project life cycle", "Planning", "KPIs", "Leadership"],
    },
  },
  {
    id: "agile-methodologies",
    title: { es: "Especialización en Metodologías Ágiles", en: "Agile Methodologies Specialization" },
    issuer: { es: "Colegio de Ingenieros del Perú y Stratton IED", en: "Peruvian College of Engineers and Stratton IED" },
    date: { es: "Dic 2025", en: "Dec 2025" },
    hours: 120,
    grade: "18/20",
    credentialId: "MAG25NV-09S5",
    verifyUrl: "https://iedstratton.com/validador/?search=74438480",
    pdfPath: "/certs/Certificación-MetodologíasÁgiles.pdf",
    logoPath: "/certs/cip-logo.png",
    topics: {
      es: ["Scrum", "Kanban", "Design Thinking", "Lean Startup"],
      en: ["Scrum", "Kanban", "Design Thinking", "Lean Startup"],
    },
  },
]
