import type { L } from "@/lib/i18n/config"

/**
 * Servicios, como subcomandos de `acisneros --help`.
 * `proof` apunta a un proyecto del portafolio (slug) o a un sitio que lo respalda; sin prueba pública, se omite.
 */
export type Service = {
  cmd: L
  title: L
  description: L
  /** Qué se entrega, en concreto. */
  includes: L<string[]>
  stack: string[]
  proof?: { slug: string } | { href: string; label: string }
}

export const services: Service[] = [
  {
    cmd: { es: "saas", en: "saas" },
    title: { es: "Productos SaaS", en: "SaaS products" },
    description: {
      es: "Plataformas multi-cliente con planes, roles, paneles y app móvil, listas para vender como suscripción.",
      en: "Multi-tenant platforms with plans, roles, dashboards and a mobile app, ready to sell as a subscription.",
    },
    includes: {
      es: ["Modelo multi-cliente con planes y suscripciones", "Registro, roles y permisos por organización", "Panel de administración con métricas del negocio", "Integración con pasarelas de pago", "App web o móvil para tus usuarios", "Despliegue, monitoreo y escalado"],
      en: ["Multi-tenant model with plans and subscriptions", "Sign-up, roles and permissions per organization", "Admin panel with business metrics", "Payment gateway integration", "Web or mobile app for your users", "Deployment, monitoring and scaling"],
    },
    stack: ["Java", "Spring Boot", "PostgreSQL", "Angular", "React Native"],
    proof: { slug: "parkio" },
  },
  {
    cmd: { es: "erp-crm", en: "erp-crm" },
    title: { es: "ERP, CRM y gestión organizacional", en: "ERP, CRM and business management" },
    description: {
      es: "Módulos de inventario, ventas, proyectos, RR. HH. y portal de clientes, con permisos por rol y auditoría.",
      en: "Inventory, sales, projects, HR and client portal modules, with role permissions and audit logs.",
    },
    includes: {
      es: ["Módulos a medida: inventario, compras, ventas, finanzas, RR. HH. o proyectos", "CRM: clientes, oportunidades, cotizaciones y seguimiento", "Reportes y dashboards para decidir", "Roles, permisos y auditoría de cambios", "Integración con facturación electrónica y otros sistemas", "Migración de datos desde Excel o tu sistema anterior"],
      en: ["Custom modules: inventory, purchasing, sales, finance, HR or projects", "CRM: customers, opportunities, quotes and follow-ups", "Reports and dashboards to make decisions", "Roles, permissions and change audit", "Integration with e-invoicing and other systems", "Data migration from spreadsheets or your old system"],
    },
    stack: ["TypeScript", "React", "PostgreSQL", "Redis"],
  },
  {
    cmd: { es: "web", en: "web" },
    title: { es: "Sistemas web a medida", en: "Custom web systems" },
    description: {
      es: "Aplicaciones para tus procesos internos o tus clientes, con backend en Java o TypeScript y base de datos bien diseñada.",
      en: "Applications for your internal processes or your customers, with a Java or TypeScript backend and a well-designed database.",
    },
    includes: {
      es: ["Levantamiento de requerimientos y diseño de la solución", "Backend y API seguros y documentados", "Interfaz web responsive y accesible", "Autenticación, roles y permisos", "Integraciones con servicios externos", "Pruebas, despliegue y documentación"],
      en: ["Requirements gathering and solution design", "Secure, documented backend and API", "Responsive, accessible web interface", "Authentication, roles and permissions", "Integrations with external services", "Testing, deployment and documentation"],
    },
    stack: ["Java", "Spring Boot", "TypeScript", "Angular", "React"],
    proof: { slug: "therapeutic-management" },
  },
  {
    cmd: { es: "ia", en: "ai" },
    title: { es: "Automatizaciones con IA y agentes", en: "AI automations and agents" },
    description: {
      es: "Agentes que atienden por WhatsApp, agendan citas y responden consultas, y campañas o envíos masivos automatizados.",
      en: "Agents that answer on WhatsApp, book appointments and handle questions, plus automated campaigns and bulk messaging.",
    },
    includes: {
      es: ["Chatbots y agentes para WhatsApp, web o redes sociales", "Atención, agendamiento y cotizaciones automatizadas", "Campañas y mensajes masivos segmentados", "Conexión con tu CRM, ERP o base de datos", "Flujos de automatización entre tus herramientas", "Supervisión humana y métricas de conversación"],
      en: ["Chatbots and agents for WhatsApp, web or social media", "Automated support, booking and quotes", "Segmented campaigns and bulk messaging", "Connection to your CRM, ERP or database", "Automation flows between your tools", "Human oversight and conversation metrics"],
    },
    stack: ["Python", "LangChain", "LangGraph", "WhatsApp API"],
    proof: { slug: "movicar" },
  },
  {
    cmd: { es: "facturacion", en: "einvoicing" },
    title: { es: "Facturación electrónica e integraciones", en: "E-invoicing and integrations" },
    description: {
      es: "Comprobantes, notas de crédito y guías de remisión con SUNAT, y conexión con WhatsApp y APIs de terceros.",
      en: "Invoices, credit notes and dispatch guides with SUNAT (Peru), and connections to WhatsApp and third-party APIs.",
    },
    includes: {
      es: ["Facturas, boletas y notas de crédito y débito electrónicas", "Guías de remisión electrónicas", "Conexión con SUNAT u OSE y monitoreo de estados", "Integración con tu ERP, punto de venta o tienda online", "Integraciones con WhatsApp, pasarelas de pago y APIs de terceros"],
      en: ["Electronic invoices, receipts, and credit and debit notes", "Electronic dispatch guides", "Connection to SUNAT or an OSE, with status monitoring", "Integration with your ERP, point of sale or online store", "Integrations with WhatsApp, payment gateways and third-party APIs"],
    },
    stack: ["TypeScript", "PostgreSQL", "SUNAT"],
  },
  {
    cmd: { es: "movil", en: "mobile" },
    title: { es: "Aplicaciones móviles", en: "Mobile apps" },
    description: {
      es: "Apps para Android e iOS con React Native, conectadas a tu sistema y pensadas para el trabajo en campo.",
      en: "Android and iOS apps with React Native, connected to your system and built for work in the field.",
    },
    includes: {
      es: ["Apps Android e iOS desde un solo código", "Diseño de interfaz pensado para el uso diario", "Notificaciones push, cámara, GPS y modo sin conexión", "Conexión con tu sistema o API", "Publicación en Play Store y App Store", "Mantenimiento y actualizaciones"],
      en: ["Android and iOS apps from a single codebase", "Interface design built for daily use", "Push notifications, camera, GPS and offline mode", "Connection to your system or API", "Publishing to Google Play and the App Store", "Maintenance and updates"],
    },
    stack: ["React Native", "Expo", "TypeScript"],
    proof: { slug: "face-recognition-ml" },
  },
  {
    cmd: { es: "landing", en: "landing" },
    title: { es: "Landing pages y sitios web", en: "Landing pages and websites" },
    description: {
      es: "Sitios rápidos, bilingües si hace falta y listos para posicionar, con Astro o Next.js.",
      en: "Fast websites, bilingual when needed and SEO-ready, built with Astro or Next.js.",
    },
    includes: {
      es: ["Diseño a medida alineado con tu marca", "Sitio responsive, rápido y bilingüe si lo necesitas", "SEO técnico y analítica", "Formularios, WhatsApp y captación de clientes", "Dominio, hosting y correo corporativo", "Panel para editar contenido si lo requieres"],
      en: ["Custom design aligned with your brand", "Responsive, fast and bilingual if you need it", "Technical SEO and analytics", "Forms, WhatsApp and lead capture", "Domain, hosting and business email", "Content editing panel if you need one"],
    },
    stack: ["Astro", "Next.js", "Tailwind CSS"],
    proof: { href: "https://www.parkioperu.com", label: "parkioperu.com" },
  },
  {
    cmd: { es: "marca", en: "brand" },
    title: { es: "Branding e identidad digital", en: "Branding and digital identity" },
    description: {
      es: "Logo, paleta y lineamientos para que tu marca se vea igual en la web, en redes y en el producto.",
      en: "Logo, palette and guidelines so your brand looks the same on the web, on social media and in the product.",
    },
    includes: {
      es: ["Logo y sus variantes", "Paleta de colores y tipografías", "Manual de marca", "Plantillas para redes sociales y documentos", "Aplicación en web, app y piezas digitales"],
      en: ["Logo and its variants", "Color palette and typefaces", "Brand guidelines", "Templates for social media and documents", "Applied to web, app and digital assets"],
    },
    stack: ["Figma", "SVG"],
  },
  {
    cmd: { es: "cloud", en: "cloud" },
    title: { es: "Despliegue, nube y DevOps", en: "Deployment, cloud and DevOps" },
    description: {
      es: "Docker, CI/CD e infraestructura en AWS o Cloudflare para que tu sistema corra estable y se actualice sin miedo.",
      en: "Docker, CI/CD and AWS or Cloudflare infrastructure so your system runs reliably and ships updates safely.",
    },
    includes: {
      es: ["Contenedores con Docker", "Pipelines de integración y despliegue continuo", "Infraestructura como código", "Nube en AWS, Cloudflare u otro proveedor", "Respaldos, monitoreo y alertas", "Dominios, certificados SSL y seguridad básica"],
      en: ["Docker containers", "Continuous integration and deployment pipelines", "Infrastructure as code", "Cloud on AWS, Cloudflare or another provider", "Backups, monitoring and alerts", "Domains, SSL certificates and baseline security"],
    },
    stack: ["Docker", "GitHub Actions", "Terraform", "AWS", "Cloudflare"],
    proof: { slug: "ong-management" },
  },
  {
    cmd: { es: "arquitectura", en: "architecture" },
    title: { es: "Arquitectura y modernización", en: "Architecture and modernization" },
    description: {
      es: "Diseño o revisión de la arquitectura de tu sistema y migración de monolitos a servicios cuando de verdad conviene.",
      en: "Design or review of your system's architecture, and migrating monoliths to services when it actually pays off.",
    },
    includes: {
      es: ["Auditoría técnica de tu sistema actual", "Propuesta de arquitectura con diagramas y decisiones justificadas", "Plan de migración y modernización por etapas", "Mejoras de rendimiento, escalabilidad y seguridad", "Revisiones de código y mentoría al equipo"],
      en: ["Technical audit of your current system", "Architecture proposal with diagrams and justified decisions", "Step-by-step migration and modernization plan", "Performance, scalability and security improvements", "Code reviews and team mentoring"],
    },
    stack: ["Hexagonal", "DDD", "Microservices", "Kafka"],
    proof: { slug: "university-enrollment-msvc" },
  },
]
