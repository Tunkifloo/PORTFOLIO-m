import type { Experience } from "./types"

/** Del más reciente al más antiguo. Mismo contenido que el CV. */
export const experience: Experience[] = [
  {
    id: "corall",
    role: { es: "Software Engineer", en: "Software Engineer" },
    company: "CorAll Development and Research SAC",
    companyUrl: "https://coralldar.com",
    employment: { es: "Tiempo completo", en: "Full-time" },
    location: { es: "Trujillo, Perú · Híbrido", en: "Trujillo, Peru · Hybrid" },
    period: { start: "2026-08", end: "2026-12" },
    summary: {
      es: "Desarrollé productos propios y sistemas a medida para clientes: SaaS, ERP, facturación electrónica, landing pages y automatizaciones con IA.",
      en: "Built in-house products and custom systems for clients: SaaS, ERP, e-invoicing, landing pages and AI automations.",
    },
    highlights: {
      es: [
        "Desarrollé Parkio, el SaaS de gestión de cocheras que comercializa CorAll: backend en Java y Spring Boot con arquitectura hexagonal, app móvil para operadores en React Native y paneles web en Angular.",
        "Participé en el ERP interno de la empresa (TypeScript, React y PostgreSQL), donde construí el flujo de solicitudes de activos digitales para Marketing y el manejo de sesiones de la intranet, el portal de clientes y la app móvil.",
        "Desarrollé el módulo de facturación electrónica de Maqinpro, distribuidor de maquinaria: envío de comprobantes a SUNAT, notas de crédito y guías de remisión.",
        "Automaticé la atención y las campañas de WhatsApp de distintos clientes: envíos masivos y mensajes a comunidades con la API de Wati, y sistemas multiagente en Python con LangChain que agendan citas, responden consultas y dan soporte.",
        "Desarrollé landing pages para clientes con Astro, entre ellas la de Parkio.",
      ],
      en: [
        "Built Parkio, the parking management SaaS that CorAll sells: Java and Spring Boot backend with hexagonal architecture, a React Native app for operators and Angular web dashboards.",
        "Contributed to the company's internal ERP (TypeScript, React, PostgreSQL), where I built the digital asset request workflow for Marketing and session handling for the intranet, client portal and mobile app.",
        "Built the e-invoicing module for Maqinpro, a machinery distributor: SUNAT document submission, credit notes and dispatch guides.",
        "Automated WhatsApp customer messaging and campaigns for several clients: bulk sends and community messages with the Wati API, and multi-agent systems in Python with LangChain that book appointments, answer questions and handle support.",
        "Built client landing pages with Astro, including Parkio's.",
      ],
    },
    stack: ["Java", "Spring Boot", "Angular", "React Native", "TypeScript", "PostgreSQL", "LangChain", "Astro"],
    links: [
      { label: { es: "Parkio", en: "Parkio" }, href: "https://www.parkioperu.com", kind: "site" },
      { label: { es: "CorAll", en: "CorAll" }, href: "https://coralldar.com", kind: "site" },
    ],
  },
  {
    id: "plenamente",
    role: { es: "Líder técnico y Desarrollador Full Stack", en: "Tech Lead and Full Stack Developer" },
    company: "SauroDev · Plenamente",
    employment: { es: "Freelance", en: "Freelance" },
    location: { es: "Trujillo, Perú", en: "Trujillo, Peru" },
    period: { start: "2024-02", end: "2025-09" },
    summary: {
      es: "Sistema de inventario médico, horarios del personal y pacientes para un centro de terapias.",
      en: "Medical inventory, staff scheduling and patient system for a therapy center.",
    },
    highlights: {
      es: [
        "Lideré un equipo de 5 desarrolladores con Scrum para construir el sistema de inventario médico, horarios del personal y pacientes del centro de terapias Plenamente.",
        "Desarrollé el backend en Java con Spring MVC y Spring Data JPA, con API REST documentada en Swagger y acceso por roles.",
        "Implementé alertas de stock bajo y recordatorios de citas, y desplegué la aplicación con Docker y Nginx.",
      ],
      en: [
        "Led a team of 5 developers with Scrum to build the Plenamente therapy center's system for medical inventory, staff schedules and patients.",
        "Built the backend in Java with Spring MVC and Spring Data JPA, with a Swagger-documented REST API and role-based access.",
        "Implemented low-stock alerts and appointment reminders, and deployed the application with Docker and Nginx.",
      ],
    },
    stack: ["Java", "Spring MVC", "Spring Data JPA", "PostgreSQL", "Docker", "Nginx"],
    links: [
      { label: { es: "Landing page", en: "Landing page" }, href: "https://plenamente.netlify.app", kind: "site" },
      { label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Sauro-Dev/PLENA-APP-BACK", kind: "repo" },
    ],
  },
  {
    id: "make-the-difference",
    role: { es: "Desarrollador Backend", en: "Backend Developer" },
    company: "ONG Make The Difference",
    employment: { es: "Freelance", en: "Freelance" },
    location: { es: "Trujillo, Perú · Remoto", en: "Trujillo, Peru · Remote" },
    period: { start: "2024-01", end: "2025-03" },
    summary: {
      es: "API para la gestión de voluntarios de la ONG, con la infraestructura definida como código.",
      en: "Volunteer management API for the NGO, with infrastructure defined as code.",
    },
    highlights: {
      es: [
        "Desarrollé la API de gestión de voluntarios en Spring Boot, con autenticación JWT, roles, notificaciones por correo y carga de archivos.",
        "Definí la infraestructura en AWS y Cloudflare con Terraform y armé el pipeline de integración y despliegue en Jenkins.",
      ],
      en: [
        "Built the volunteer management API in Spring Boot with JWT authentication, roles, email notifications and file uploads.",
        "Defined the AWS and Cloudflare infrastructure with Terraform and set up the CI/CD pipeline in Jenkins.",
      ],
    },
    stack: ["Spring Boot", "Terraform", "AWS", "Cloudflare", "Jenkins", "Docker"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Sauro-Dev/MTD-APP-BACK", kind: "repo" }],
  },
]
