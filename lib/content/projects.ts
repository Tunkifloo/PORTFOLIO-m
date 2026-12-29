import type { Project } from "./types"

/**
 * Fuente única de proyectos. Orden: del más reciente al más antiguo.
 * Las portadas tipo "terminal" son ilustrativas: muestran comandos del propio proyecto
 * y solo cifras que están en el CV o en el repositorio.
 */
export const projects: Project[] = [
  {
    slug: "parkio",
    featured: 1,
    kind: "production",
    category: "web",
    period: { start: "2026-10", end: "2026-11" },
    title: { es: "Parkio: SaaS para cocheras", en: "Parkio: parking lot SaaS" },
    summary: {
      es: "SaaS que registra ingresos por placa, calcula el cobro y muestra la caja en vivo. Lo comercializa CorAll.",
      en: "SaaS that logs entries by plate, calculates the fee and shows cash in real time. Sold by CorAll.",
    },
    role: {
      es: "Diseño y desarrollo completo: backend, app móvil, paneles web y landing.",
      en: "End-to-end design and development: backend, mobile app, web dashboards and landing page.",
    },
    overview: {
      es: [
        "Parkio administra el ingreso, la permanencia, la salida y el cobro de vehículos en cocheras. Cada cliente es una organización independiente con sus cocheras, usuarios, tarifas y reportes, y varios operadores trabajan a la vez desde distintos celulares sobre los mismos tickets.",
        "El backend es un monolito modular en Java 21 y Spring Boot con arquitectura hexagonal y DDD; las reglas de la arquitectura se verifican con ArchUnit. PostgreSQL separa los datos de cada organización con Row-Level Security, y Redis con WebSocket STOMP mantiene sincronizados a los operadores.",
        "Hay cuatro clientes sobre la misma API: la app móvil de operadores (React Native con Expo), el dashboard del negocio y el panel del proveedor SaaS (Angular), y la landing pública en Astro.",
      ],
      en: [
        "Parkio manages vehicle entry, stay, exit and payment at parking lots. Each customer is an independent organization with its own lots, users, rates and reports, and several operators work on the same tickets at once from different phones.",
        "The backend is a modular monolith in Java 21 and Spring Boot with hexagonal architecture and DDD; architecture rules are enforced with ArchUnit. PostgreSQL isolates each organization's data with Row-Level Security, and Redis with STOMP WebSockets keeps operators in sync.",
        "Four clients share the same API: the operator mobile app (React Native with Expo), the business dashboard and the SaaS provider panel (Angular), and the public landing page in Astro.",
      ],
    },
    highlights: {
      es: [
        "Multi-tenant con Row-Level Security en PostgreSQL",
        "Arquitectura hexagonal verificada con ArchUnit",
        "Sincronización en vivo entre operadores con WebSocket",
        "Pruebas de integración con Testcontainers y E2E móviles con Maestro",
        "Imágenes Docker sin root y JRE recortado con jlink",
      ],
      en: [
        "Multi-tenant with PostgreSQL Row-Level Security",
        "Hexagonal architecture enforced with ArchUnit",
        "Live sync between operators over WebSocket",
        "Integration tests with Testcontainers and mobile E2E with Maestro",
        "Rootless Docker images with a jlink-trimmed JRE",
      ],
    },
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "Angular", "React Native", "Astro", "Docker"],
    links: [{ label: { es: "Ver Parkio", en: "Visit Parkio" }, href: "https://www.parkioperu.com", kind: "site" }],
    cover: { type: "image", src: "/project/parkio/landing.webp", alt: { es: "Landing de Parkio con el panel de vehículos estacionados y el ticket móvil", en: "Parkio landing page with the parked vehicles panel and mobile ticket" } },
    logo: "/project/parkio/parkio-mark.svg",
    architecture: {
      nodes: [
        { id: "mobile", label: { es: "App móvil", en: "Mobile app" }, group: "client" },
        { id: "web", label: "Angular x2", group: "client" },
        { id: "api", label: "Spring Boot API", group: "service" },
        { id: "pg", label: "PostgreSQL (RLS)", group: "data" },
        { id: "redis", label: "Redis + STOMP", group: "data" },
        { id: "r2", label: "Cloudflare R2", group: "external" },
      ],
      edges: [["mobile", "api"], ["web", "api"], ["api", "pg"], ["api", "redis"], ["api", "r2"]],
    },
  },
  {
    slug: "movicar",
    kind: "academic",
    category: "ai",
    period: { start: "2026-10", end: "2026-11" },
    title: { es: "MOVICAR: asistente multiagente", en: "MOVICAR: multi-agent assistant" },
    summary: {
      es: "Asistente que cotiza reparaciones y agenda citas por chat para un taller mecánico, con LangChain y LangGraph.",
      en: "Chat assistant that quotes repairs and books appointments for a car repair shop, built with LangChain and LangGraph.",
    },
    role: {
      es: "Proyecto del curso Automatización Inteligente de Procesos (UPAO). Diseño de los agentes, backend e interfaz.",
      en: "Intelligent Process Automation course project (UPAO). Agent design, backend and interface.",
    },
    overview: {
      es: [
        "El taller recibe sus solicitudes por WhatsApp y teléfono, y una sola persona las atiende y anota cada cita en tres lugares. El asistente conversa con el cliente, pide solo los datos que faltan, cotiza con el tarifario real y propone turnos con el técnico adecuado.",
        "Un agente orquestador delega en un agente cotizador y otro de agenda. La regla de diseño es que la IA decide qué hacer y cuándo, pero el código garantiza cómo: ningún agente escribe en la base de datos, todas las escrituras pasan por una capa determinista que valida y aplica las reglas del negocio.",
        "El proyecto empezó como un flujo en n8n de 61 nodos, pasó a un patrón supervisor de 19 nodos y terminó replicado fuera de n8n con LangChain, LangGraph y Gemini, con interfaz propia y Docker Compose.",
      ],
      en: [
        "The shop gets requests over WhatsApp and phone, and a single person handles them and writes each appointment down in three places. The assistant talks to the customer, asks only for missing data, quotes with the real price list and proposes slots with the right technician.",
        "An orchestrator agent delegates to a quoting agent and a scheduling agent. The design rule is that AI decides what to do and when, while code guarantees how: no agent writes to the database, every write goes through a deterministic layer that validates and applies business rules.",
        "It started as a 61-node n8n flow, moved to a 19-node supervisor pattern, and ended up rebuilt outside n8n with LangChain, LangGraph and Gemini, with its own interface and Docker Compose.",
      ],
    },
    highlights: {
      es: [
        "Patrón supervisor: orquestador, cotizador y agenda",
        "Reglas del negocio en código, no en el prompt",
        "Derivación al jefe de taller en casos de riesgo",
        "Memoria por sesión con el checkpointer de LangGraph",
        "47 pruebas automatizadas y 14 escenarios",
      ],
      en: [
        "Supervisor pattern: orchestrator, quoting and scheduling",
        "Business rules in code, not in the prompt",
        "Escalation to the shop manager for risky cases",
        "Per-session memory with the LangGraph checkpointer",
        "47 automated tests and 14 scenarios",
      ],
    },
    stack: ["Python", "LangChain", "LangGraph", "Gemini", "FastAPI", "React", "PostgreSQL", "Docker Compose"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Tunkifloo/multi-agents-MOVICAR", kind: "repo" }],
    cover: { type: "image", src: "/project/movicar/chat.webp", alt: { es: "Interfaz de chat de MOVICAR cotizando una reparación", en: "MOVICAR chat interface quoting a repair" } },
    facts: [
      { label: { es: "Pruebas", en: "Tests" }, value: "47/47" },
      { label: { es: "Escenarios", en: "Scenarios" }, value: "14/14" },
      { label: { es: "Nodos n8n (v1 → v2)", en: "n8n nodes (v1 → v2)" }, value: "61 → 19" },
    ],
    architecture: {
      nodes: [
        { id: "ui", label: { es: "Chat en React", en: "React chat" }, group: "client" },
        { id: "api", label: "FastAPI (SSE)", group: "service" },
        { id: "orq", label: { es: "Orquestador", en: "Orchestrator" }, group: "service" },
        { id: "agents", label: { es: "Cotizador · Agenda", en: "Quoting · Scheduling" }, group: "service" },
        { id: "core", label: { es: "Capa determinista", en: "Deterministic layer" }, group: "service" },
        { id: "pg", label: "PostgreSQL", group: "data" },
        { id: "llm", label: "Gemini", group: "external" },
      ],
      edges: [["ui", "api"], ["api", "orq"], ["orq", "agents"], ["agents", "core"], ["core", "pg"], ["orq", "llm"]],
    },
  },
  {
    slug: "synapseops",
    featured: 2,
    kind: "academic",
    category: "ai",
    period: { start: "2026-04", end: "2026-08" },
    title: { es: "SynapseOps: plataforma MLOps low-code", en: "SynapseOps: low-code MLOps platform" },
    summary: {
      es: "Plataforma web para entrenar, desplegar y monitorear modelos de visión por computador desde un lienzo, sin configurar infraestructura. Es el software de mi tesis.",
      en: "Web platform to train, deploy and monitor computer vision models from a canvas, with no infrastructure setup. It is the software behind my thesis.",
    },
    role: {
      es: "Jefe de proyecto y arquitecto principal, en un equipo de dos con Alfredo Guzmán. Definimos y desarrollamos la plataforma con la asesoría del Ms. Walter Cueva.",
      en: "Project manager and lead architect in a team of two with Alfredo Guzmán. We designed and built the platform, advised by Walter Cueva, MSc.",
    },
    overview: {
      es: [
        "En los cursos de machine learning se suele llegar hasta evaluar el modelo. Ponerlo a funcionar exige contenedores, mensajería, registro de versiones y monitoreo, que muchos estudiantes no han usado. SynapseOps reúne esas piezas detrás de un lienzo: el estudiante conecta nodos de ingesta, preprocesamiento, división de datos, hiperparámetros, entrenamiento y despliegue, y ejecuta el flujo.",
        "El orquestador, en Spring Boot con WebFlux, recibe el flujo y envía el trabajo por Kafka a un motor de entrenamiento en Python con TensorFlow y PyTorch. Cada modelo queda versionado en MLflow. Al desplegar, el orquestador genera el Dockerfile, construye la imagen y levanta un servicio de inferencia propio para ese modelo.",
        "Todo corre en una sola máquina: nueve servicios que se levantan con Docker Compose, pensados para los equipos de 8 GB de RAM de un laboratorio universitario. El código está en el repositorio público.",
      ],
      en: [
        "Machine learning courses often stop at model evaluation. Running the model takes containers, messaging, version tracking and monitoring, which many students have never used. SynapseOps puts those pieces behind a canvas: the student connects nodes for ingestion, preprocessing, data split, hyperparameters, training and deployment, then runs the pipeline.",
        "The orchestrator, built with Spring Boot and WebFlux, receives the pipeline and sends the job over Kafka to a Python training engine with TensorFlow and PyTorch. Every model is versioned in MLflow. On deployment, the orchestrator generates the Dockerfile, builds the image and starts an inference service for that model.",
        "Everything runs on a single machine: nine services started with Docker Compose, sized for the 8 GB RAM computers of a university lab. The code is in the public repository.",
      ],
    },
    highlights: {
      es: [
        "Ciclo MLOps completo desde un lienzo, sin escribir infraestructura",
        "Nueve servicios con un solo comando, en equipos de 8 GB de RAM",
        "Cada modelo se despliega como una API propia, con verificación de salud",
        "Detección de deriva de datos con PSI y Evidently",
        "Mapas Score-CAM que muestran en qué se fija el modelo",
        "Búsqueda automática de hiperparámetros con Optuna",
      ],
      en: [
        "Full MLOps lifecycle from a canvas, with no infrastructure code",
        "Nine services with a single command, on 8 GB RAM computers",
        "Each model is deployed as its own API, with a health check",
        "Data drift detection with PSI and Evidently",
        "Score-CAM maps that show what the model looks at",
        "Automatic hyperparameter search with Optuna",
      ],
    },
    stack: ["Java 21", "Spring Boot", "Python", "FastAPI", "React", "Kafka", "MLflow", "TensorFlow", "PyTorch", "PostgreSQL", "Docker Compose", "Prometheus", "Grafana"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Synapse-Ops/SynapseOps-platform", kind: "repo" }],
    cover: { type: "image", src: "/project/synapseops/lienzo.webp", alt: { es: "Lienzo de SynapseOps con un pipeline de seis nodos conectados, de la ingesta al despliegue", en: "SynapseOps canvas with a pipeline of six connected nodes, from ingestion to deployment" } },
    logo: "/project/synapseops/logo.webp",
    videos: [
      { youtubeId: "dUMN1f0dl3c", title: { es: "SynapseOps en 1 minuto", en: "SynapseOps in 1 minute (in Spanish)" }, duration: "0:59", poster: "/project/synapseops/video-1min.webp" },
      { youtubeId: "HB-KxI1Ul3s", title: { es: "Presentación funcional, con Alfredo Guzmán", en: "Full walkthrough with Alfredo Guzmán (in Spanish)" }, duration: "5:06", poster: "/project/synapseops/video-funcional.webp" },
    ],
    shots: [
      {
        src: "/project/synapseops/entrenamiento.webp",
        width: 1600,
        height: 900,
        alt: { es: "Pipeline en ejecución, con el registro de cada época en la consola", en: "Pipeline running, with each epoch logged in the console" },
        caption: { es: "El entrenamiento en vivo: cada nodo cambia de estado y la consola muestra cada época.", en: "Live training: each node changes state and the console logs every epoch." },
      },
      {
        src: "/project/synapseops/prediccion.webp",
        width: 1600,
        height: 900,
        alt: { es: "Ventana para probar un modelo desplegado con tres dígitos escritos a mano", en: "Window for testing a deployed model with three handwritten digits" },
        caption: { es: "El modelo ya desplegado reconoce dígitos escritos a mano.", en: "The deployed model recognizes handwritten digits." },
      },
    ],
    facts: [
      { label: { es: "Entrenamientos completados*", en: "Training runs completed*" }, value: "44/45" },
      { label: { es: "Despliegues que pasaron la verificación*", en: "Deployments that passed the check*" }, value: "39/39" },
      { label: { es: "Servicios en Docker Compose", en: "Docker Compose services" }, value: "9" },
    ],
    factsNote: {
      es: "* Registros de la plataforma durante el estudio con estudiantes.",
      en: "* Platform logs from the study with students.",
    },
    architecture: {
      nodes: [
        { id: "ui", label: { es: "Lienzo en React", en: "React canvas" }, group: "client" },
        { id: "orq", label: { es: "Orquestador (Spring)", en: "Orchestrator (Spring)" }, group: "service" },
        { id: "ml", label: { es: "Motor ML (Python)", en: "ML engine (Python)" }, group: "service" },
        { id: "model", label: { es: "Servicio del modelo", en: "Model service" }, group: "service" },
        { id: "pg", label: "PostgreSQL", group: "data" },
        { id: "kafka", label: "Kafka", group: "data" },
        { id: "mlflow", label: "MLflow", group: "data" },
        { id: "obs", label: "Prometheus + Grafana", group: "external" },
      ],
      edges: [["ui", "orq"], ["orq", "pg"], ["orq", "kafka"], ["kafka", "ml"], ["ml", "mlflow"], ["model", "obs"]],
    },
  },
  {
    slug: "face-recognition-ml",
    kind: "academic",
    category: "ai",
    period: { start: "2025-06", end: "2025-11" },
    title: { es: "Reconocimiento facial con Machine Learning", en: "Machine Learning face recognition" },
    summary: {
      es: "Algoritmos Eigenfaces y LBP implementados desde cero, una API de reconocimiento y alertas, y una app móvil que la consume.",
      en: "Eigenfaces and LBP implemented from scratch, a recognition and alerts API, and a mobile app that uses it.",
    },
    role: { es: "Desarrollo de los algoritmos, la API y la app móvil.", en: "Built the algorithms, the API and the mobile app." },
    overview: {
      es: [
        "El sistema no usa modelos preentrenados: implementa Eigenfaces (PCA) y Local Binary Patterns, y una fusión de ambos que combina sus resultados. En las pruebas alcanzó entre 85 y 92 % de exactitud según las condiciones de luz.",
        "La API en FastAPI expone más de 25 endpoints para registrar personas, reconocer en tiempo real, reentrenar el modelo al registrar a alguien y generar alertas. Tiene 95 % de cobertura de pruebas.",
        "La app móvil en React Native con Expo captura con la cámara, consume la API y guarda datos sin conexión con AsyncStorage.",
      ],
      en: [
        "The system uses no pretrained models: it implements Eigenfaces (PCA) and Local Binary Patterns, plus a fusion that combines both. In testing it reached 85 to 92% accuracy depending on lighting.",
        "The FastAPI service exposes 25+ endpoints to register people, recognize in real time, retrain the model on registration and raise alerts. It has 95% test coverage.",
        "The React Native app built with Expo captures with the camera, calls the API and stores data offline with AsyncStorage.",
      ],
    },
    highlights: {
      es: ["Eigenfaces, LBP y fusión híbrida desde cero", "Más de 25 endpoints", "95 % de cobertura de pruebas", "App móvil con modo sin conexión"],
      en: ["Eigenfaces, LBP and hybrid fusion from scratch", "25+ endpoints", "95% test coverage", "Mobile app with offline mode"],
    },
    stack: ["Python", "FastAPI", "OpenCV", "scikit-learn", "MySQL", "React Native", "Expo"],
    links: [
      { label: { es: "API", en: "API" }, href: "https://github.com/Tunkifloo/FR-ML-API", kind: "repo" },
      { label: { es: "App móvil", en: "Mobile app" }, href: "https://github.com/Tunkifloo/FR-ML-FRONT", kind: "repo" },
    ],
    cover: {
      type: "terminal",
      title: "fr-ml-api",
      lines: [
        { prompt: true, text: "pytest --cov=app" },
        { text: "TOTAL coverage ............ 95%", tone: "ok" },
        { prompt: true, text: "python -m app.train --algorithm hybrid" },
        { text: "eigenfaces ✓  lbp ✓  fusion ✓", tone: "ok" },
      ],
    },
    facts: [
      { label: { es: "Exactitud en pruebas", en: "Test accuracy" }, value: "85-92%" },
      { label: { es: "Endpoints", en: "Endpoints" }, value: "25+" },
      { label: { es: "Cobertura", en: "Coverage" }, value: "95%" },
    ],
    architecture: {
      nodes: [
        { id: "app", label: "App Expo", group: "client" },
        { id: "api", label: "FastAPI", group: "service" },
        { id: "ml", label: "Eigenfaces · LBP", group: "service" },
        { id: "db", label: "MySQL", group: "data" },
      ],
      edges: [["app", "api"], ["api", "ml"], ["api", "db"]],
    },
  },
  {
    slug: "alpr-system",
    kind: "academic",
    category: "ai",
    period: { start: "2025-06", end: "2025-07" },
    title: { es: "CARID: reconocimiento de placas", en: "CARID: license plate recognition" },
    summary: {
      es: "Detector YOLOv8 entrenado para placas peruanas, combinado con OCR, con interfaz web para imágenes, videos y transmisiones en vivo.",
      en: "YOLOv8 detector trained for Peruvian plates, combined with OCR, with a web interface for images, videos and live streams.",
    },
    role: { es: "Proyecto en equipo: entrenamiento del detector e interfaz web.", en: "Team project: detector training and web interface." },
    overview: {
      es: [
        "CARID detecta la placa con un modelo YOLOv8 ajustado a placas peruanas y luego la lee combinando EasyOCR y PaddleOCR, con preprocesamiento de imagen para distintas condiciones de luz.",
        "La interfaz en React y TypeScript permite analizar una imagen, un video o una transmisión en vivo.",
      ],
      en: [
        "CARID detects the plate with a YOLOv8 model tuned for Peruvian plates and then reads it by combining EasyOCR and PaddleOCR, with image preprocessing for different lighting.",
        "The React and TypeScript interface analyzes an image, a video or a live stream.",
      ],
    },
    highlights: {
      es: ["YOLOv8 ajustado a placas peruanas", "Dos motores OCR combinados", "Imagen, video y transmisión en vivo"],
      en: ["YOLOv8 tuned for Peruvian plates", "Two OCR engines combined", "Image, video and live stream"],
    },
    stack: ["Python", "YOLOv8", "OpenCV", "EasyOCR", "PaddleOCR", "React", "TypeScript"],
    links: [
      { label: { es: "Backend", en: "Backend" }, href: "https://github.com/GRUPO-PERCEPCION/CARID_PROJECT", kind: "repo" },
      { label: { es: "Frontend", en: "Frontend" }, href: "https://github.com/GRUPO-PERCEPCION/carid-frontend", kind: "repo" },
    ],
    architecture: {
      nodes: [
        { id: "web", label: { es: "Web React", en: "React web" }, group: "client" },
        { id: "api", label: { es: "API Python", en: "Python API" }, group: "service" },
        { id: "yolo", label: "YOLOv8", group: "service" },
        { id: "ocr", label: "EasyOCR · PaddleOCR", group: "service" },
      ],
      edges: [["web", "api"], ["api", "yolo"], ["yolo", "ocr"]],
    },
    cover: {
      type: "terminal",
      title: "carid",
      lines: [
        { prompt: true, text: "python detect.py --source plate.jpg" },
        { text: "yolov8 · plate detected", tone: "ok" },
        { text: "ocr: easyocr + paddleocr", tone: "muted" },
        { text: "→ ABC-123", tone: "ok" },
      ],
    },
  },
  {
    slug: "ong-management",
    kind: "freelance",
    category: "cloud",
    period: { start: "2024-01", end: "2025-03" },
    title: { es: "Gestión de voluntarios para una ONG", en: "NGO volunteer management" },
    summary: {
      es: "API en Spring Boot para Make The Difference, con la infraestructura en AWS y Cloudflare definida con Terraform.",
      en: "Spring Boot API for Make The Difference, with AWS and Cloudflare infrastructure defined in Terraform.",
    },
    role: { es: "Desarrollador backend freelance.", en: "Freelance backend developer." },
    overview: {
      es: [
        "La API gestiona voluntarios con autenticación JWT y acceso por roles, notificaciones por correo y carga de archivos y fotos de perfil.",
        "La infraestructura está definida con Terraform: una instancia EC2 en AWS, Cloudflare R2 para archivos y Cloudflare D1 como base de datos. Un pipeline en Jenkins ejecuta las pruebas, construye la imagen Docker y despliega.",
      ],
      en: [
        "The API manages volunteers with JWT authentication and role-based access, email notifications, and file and profile photo uploads.",
        "Infrastructure is defined in Terraform: an AWS EC2 instance, Cloudflare R2 for files and Cloudflare D1 as the database. A Jenkins pipeline runs tests, builds the Docker image and deploys.",
      ],
    },
    highlights: {
      es: ["Infraestructura como código con Terraform", "AWS EC2, Cloudflare R2 y D1", "CI/CD en Jenkins", "JWT y roles"],
      en: ["Infrastructure as code with Terraform", "AWS EC2, Cloudflare R2 and D1", "CI/CD on Jenkins", "JWT and roles"],
    },
    stack: ["Spring Boot", "Terraform", "AWS", "Cloudflare", "Jenkins", "Docker"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Sauro-Dev/MTD-APP-BACK", kind: "repo" }],
    cover: {
      type: "terminal",
      title: "mtd-infra",
      lines: [
        { prompt: true, text: "terraform apply" },
        { text: "+ aws_instance.api", tone: "muted" },
        { text: "+ cloudflare_r2_bucket.files", tone: "muted" },
        { text: "Apply complete!", tone: "ok" },
      ],
    },
    architecture: {
      nodes: [
        { id: "ci", label: "Jenkins", group: "external" },
        { id: "api", label: "Spring Boot (EC2)", group: "service" },
        { id: "d1", label: "Cloudflare D1", group: "data" },
        { id: "r2", label: "Cloudflare R2", group: "data" },
      ],
      edges: [["ci", "api"], ["api", "d1"], ["api", "r2"]],
    },
  },
  {
    slug: "therapeutic-management",
    kind: "freelance",
    category: "web",
    period: { start: "2024-02", end: "2025-09" },
    title: { es: "Plenamente: sistema para un centro de terapias", en: "Plenamente: therapy center system" },
    summary: {
      es: "Inventario médico, horarios del personal y pacientes. Lideré un equipo de 5 desarrolladores.",
      en: "Medical inventory, staff schedules and patients. I led a team of 5 developers.",
    },
    role: { es: "Líder técnico y desarrollador full stack (freelance).", en: "Tech lead and full stack developer (freelance)." },
    overview: {
      es: [
        "El sistema gestiona el inventario médico con alertas de stock bajo, los horarios del personal terapéutico con recordatorios de citas y el registro de pacientes.",
        "Coordiné al equipo de 5 desarrolladores con Scrum. El backend está en Java con Spring MVC y Spring Data JPA, con API REST documentada en Swagger y acceso por roles, desplegado con Docker y Nginx como proxy inverso.",
      ],
      en: [
        "The system manages medical inventory with low-stock alerts, therapist schedules with appointment reminders, and patient records.",
        "I coordinated the 5-developer team with Scrum. The backend is Java with Spring MVC and Spring Data JPA, a Swagger-documented REST API and role-based access, deployed with Docker and Nginx as a reverse proxy.",
      ],
    },
    highlights: {
      es: ["Equipo de 5 con Scrum", "API REST con Swagger y roles", "Alertas de stock y recordatorios", "Docker y Nginx"],
      en: ["Team of 5 with Scrum", "REST API with Swagger and roles", "Stock alerts and reminders", "Docker and Nginx"],
    },
    stack: ["Java", "Spring MVC", "Spring Data JPA", "PostgreSQL", "Docker", "Nginx"],
    links: [
      { label: { es: "Landing page", en: "Landing page" }, href: "https://plenamente.netlify.app", kind: "site" },
      { label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Sauro-Dev/PLENA-APP-BACK", kind: "repo" },
    ],
    architecture: {
      nodes: [
        { id: "web", label: { es: "Cliente web", en: "Web client" }, group: "client" },
        { id: "nginx", label: "Nginx", group: "service" },
        { id: "api", label: "Spring MVC API", group: "service" },
        { id: "pg", label: "PostgreSQL", group: "data" },
      ],
      edges: [["web", "nginx"], ["nginx", "api"], ["api", "pg"]],
    },
    cover: {
      type: "terminal",
      title: "plena-app",
      lines: [
        { prompt: true, text: "docker compose up -d" },
        { text: "nginx · api · postgres", tone: "muted" },
        { prompt: true, text: "curl /api/inventory/alerts" },
        { text: "low stock alert sent", tone: "ok" },
      ],
    },
  },
  {
    slug: "university-enrollment-msvc",
    kind: "personal",
    category: "cloud",
    period: { start: "2025-12", end: "2025-12" },
    title: { es: "Matrícula universitaria con microservicios y CI/CD", en: "University enrollment with microservices and CI/CD" },
    summary: {
      es: "Migración de un monolito a seis microservicios con eventos, desplegados en AWS EC2 con GitHub Actions y runners propios.",
      en: "A monolith migrated to six event-driven microservices, deployed on AWS EC2 with GitHub Actions and self-hosted runners.",
    },
    role: { es: "Proyecto personal: arquitectura, servicios y pipeline.", en: "Personal project: architecture, services and pipeline." },
    overview: {
      es: [
        "El sistema se divide en seis servicios: autenticación, matrículas, auditoría, correo, gateway y Eureka. Se comunican por REST y por eventos: Kafka para la auditoría y RabbitMQ para el envío de correos.",
        "Cada servicio con datos tiene su propia base PostgreSQL. El despliegue corre en EC2 con runners propios de GitHub Actions, con aprobación manual antes de producción y análisis de SonarQube en el pipeline.",
      ],
      en: [
        "The system is split into six services: auth, enrollment, audit, email, gateway and Eureka. They talk over REST and events: Kafka for auditing and RabbitMQ for email delivery.",
        "Each data-owning service has its own PostgreSQL database. Deployment runs on EC2 with self-hosted GitHub Actions runners, a manual approval before production and SonarQube analysis in the pipeline.",
      ],
    },
    highlights: {
      es: ["Seis microservicios con Eureka y gateway", "Kafka y RabbitMQ", "Runners propios en AWS EC2", "SonarQube en el pipeline"],
      en: ["Six microservices with Eureka and a gateway", "Kafka and RabbitMQ", "Self-hosted runners on AWS EC2", "SonarQube in the pipeline"],
    },
    stack: ["Spring Cloud", "Kafka", "RabbitMQ", "PostgreSQL", "AWS EC2", "GitHub Actions", "React"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Tunkifloo/university-enrollment-cicd", kind: "repo" }],
    cover: {
      type: "terminal",
      title: "enrollment-msvc",
      lines: [
        { prompt: true, text: "docker compose ps" },
        { text: "gateway  eureka  auth", tone: "muted" },
        { text: "matriculas  audit  email", tone: "muted" },
        { text: "6 services healthy", tone: "ok" },
      ],
    },
    architecture: {
      nodes: [
        { id: "web", label: "React", group: "client" },
        { id: "gw", label: "Gateway", group: "service" },
        { id: "svc", label: { es: "Auth · Matrículas", en: "Auth · Enrollment" }, group: "service" },
        { id: "bus", label: "Kafka · RabbitMQ", group: "external" },
        { id: "evt", label: "Audit · Email", group: "service" },
        { id: "pg", label: "PostgreSQL x3", group: "data" },
      ],
      edges: [["web", "gw"], ["gw", "svc"], ["svc", "bus"], ["bus", "evt"], ["svc", "pg"]],
    },
  },
  {
    slug: "iot-attendance-system",
    kind: "personal",
    category: "web",
    period: { start: "2025-11", end: "2025-12" },
    title: { es: "API de asistencia y control de acceso IoT", en: "IoT attendance and access control API" },
    summary: {
      es: "API en Java 21 con arquitectura hexagonal que sincroniza huellas y tarjetas RFID desde dispositivos ESP32.",
      en: "Java 21 API with hexagonal architecture that syncs fingerprints and RFID cards from ESP32 devices.",
    },
    role: { es: "Proyecto personal: diseño y desarrollo de la API.", en: "Personal project: API design and development." },
    overview: {
      es: [
        "La API coordina el hardware de control de acceso con la gestión de asistencia. Los ESP32 envían los eventos de huella y RFID a través de Firebase Realtime Database, y la API los procesa y guarda en PostgreSQL.",
        "La lógica de asistencia infiere entradas y salidas, maneja turnos nocturnos que cruzan la medianoche y calcula tardanzas. El dominio está separado de la infraestructura con puertos y adaptadores.",
      ],
      en: [
        "The API bridges access control hardware and attendance management. ESP32 devices send fingerprint and RFID events through Firebase Realtime Database, and the API processes them and stores them in PostgreSQL.",
        "Attendance logic infers check-ins and check-outs, handles night shifts that cross midnight and calculates lateness. The domain is decoupled from infrastructure with ports and adapters.",
      ],
    },
    highlights: {
      es: ["Arquitectura hexagonal", "Huella y RFID desde ESP32", "Turnos nocturnos", "Registro de todos los accesos"],
      en: ["Hexagonal architecture", "Fingerprint and RFID from ESP32", "Night shifts", "Log of every access attempt"],
    },
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Firebase", "ESP32", "Docker"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Tunkifloo/attendance-access-control-api", kind: "repo" }],
    architecture: {
      nodes: [
        { id: "client", label: { es: "Cliente REST", en: "REST client" }, group: "client" },
        { id: "esp", label: "ESP32 · RFID · huella", group: "client" },
        { id: "api", label: "Spring Boot API", group: "service" },
        { id: "pg", label: "PostgreSQL", group: "data" },
        { id: "fb", label: "Firebase RTDB", group: "external" },
      ],
      edges: [["client", "api"], ["esp", "fb"], ["api", "fb"], ["api", "pg"]],
    },
    cover: {
      type: "terminal",
      title: "attendance-api",
      lines: [
        { prompt: true, text: "./mvnw spring-boot:run" },
        { text: "adapters: firebase · postgres", tone: "muted" },
        { text: "event rfid:card_scan → check-in", tone: "ok" },
      ],
    },
  },
  {
    slug: "therapeutic-demand-prediction",
    kind: "personal",
    category: "ai",
    period: { start: "2025-11", end: "2025-11" },
    title: { es: "Predicción de demanda de materiales terapéuticos", en: "Therapeutic materials demand forecasting" },
    summary: {
      es: "API en FastAPI que sirve un modelo Lasso para estimar la demanda mensual de materiales en centros de rehabilitación.",
      en: "FastAPI service that serves a Lasso model to estimate monthly material demand at rehabilitation centers.",
    },
    role: { es: "Proyecto personal: modelo y API.", en: "Personal project: model and API." },
    overview: {
      es: [
        "El modelo Lasso usa rezagos históricos, estacionalidad y volumen de sesiones para estimar la demanda de cada tipo de material. En el conjunto de prueba obtuvo un R² de 0.83.",
        "La API valida las entradas con Pydantic, registra cada predicción y corre en Docker.",
      ],
      en: [
        "The Lasso model uses historical lags, seasonality and session volume to estimate demand per material type. It scored an R² of 0.83 on the test set.",
        "The API validates input with Pydantic, logs every prediction and runs in Docker.",
      ],
    },
    highlights: {
      es: ["Regresión Lasso", "R² de 0.83 en prueba", "Validación con Pydantic", "Docker"],
      en: ["Lasso regression", "R² of 0.83 on test", "Pydantic validation", "Docker"],
    },
    stack: ["Python", "FastAPI", "scikit-learn", "Pandas", "Pydantic", "Docker"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Tunkifloo/therapeutic-materials-predictor-API", kind: "repo" }],
    architecture: {
      nodes: [
        { id: "client", label: { es: "Cliente REST", en: "REST client" }, group: "client" },
        { id: "api", label: "FastAPI", group: "service" },
        { id: "val", label: { es: "Validación Pydantic", en: "Pydantic validation" }, group: "service" },
        { id: "model", label: { es: "Modelo Lasso", en: "Lasso model" }, group: "data" },
      ],
      edges: [["client", "api"], ["api", "val"], ["api", "model"]],
    },
    cover: {
      type: "terminal",
      title: "demand-api",
      lines: [
        { prompt: true, text: "curl -X POST /predict" },
        { text: '{ "model": "lasso",', tone: "muted" },
        { text: '  "r2_test": 0.83 }', tone: "muted" },
        { text: "200 OK", tone: "ok" },
      ],
    },
  },
  {
    slug: "university-enrollment",
    kind: "personal",
    category: "web",
    period: { start: "2025-10", end: "2025-10" },
    title: { es: "Sistema de matrícula universitaria", en: "University enrollment system" },
    summary: {
      es: "Aplicación full stack en monorepo: Spring Boot, React 19 y PostgreSQL con migraciones en Flyway.",
      en: "Full stack monorepo app: Spring Boot, React 19 and PostgreSQL with Flyway migrations.",
    },
    role: { es: "Proyecto personal: backend y frontend.", en: "Personal project: backend and frontend." },
    overview: {
      es: [
        "El backend sigue una arquitectura por capas con DTOs mapeados con MapStruct y manejo centralizado de errores. El frontend en React 19 se organiza por funcionalidades y usa Zustand para el estado.",
        "Las migraciones de base de datos van en Flyway, y todo el sistema se levanta con Docker Compose.",
      ],
      en: [
        "The backend follows a layered architecture with DTOs mapped by MapStruct and centralized error handling. The React 19 frontend is organized by feature and uses Zustand for state.",
        "Database migrations run with Flyway, and the whole system starts with Docker Compose.",
      ],
    },
    highlights: {
      es: ["Arquitectura por capas", "Migraciones con Flyway", "MapStruct", "Docker Compose"],
      en: ["Layered architecture", "Flyway migrations", "MapStruct", "Docker Compose"],
    },
    stack: ["Spring Boot", "React", "TypeScript", "PostgreSQL", "Flyway", "Docker"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/Tunkifloo/university-enrollment-system", kind: "repo" }],
    architecture: {
      nodes: [
        { id: "spa", label: "React · Zustand", group: "client" },
        { id: "ctrl", label: "Controllers", group: "service" },
        { id: "svc", label: "Services", group: "service" },
        { id: "repo", label: "Repositories (JPA)", group: "service" },
        { id: "pg", label: "PostgreSQL · Flyway", group: "data" },
      ],
      edges: [["spa", "ctrl"], ["ctrl", "svc"], ["svc", "repo"], ["repo", "pg"]],
    },
    cover: {
      type: "terminal",
      title: "enrollment",
      lines: [
        { prompt: true, text: "./mvnw flyway:migrate" },
        { text: "Successfully applied migrations", tone: "ok" },
        { prompt: true, text: "docker compose up -d" },
      ],
    },
  },
  {
    slug: "iot-temperature",
    kind: "academic",
    category: "ai",
    period: { start: "2024-08", end: "2024-12" },
    title: { es: "Monitoreo y predicción de temperatura con IoT", en: "IoT temperature monitoring and forecasting" },
    summary: {
      es: "API que recibe lecturas de sensores conectados a ESP32 y modelos que predicen la tendencia de la temperatura.",
      en: "API that receives readings from ESP32-connected sensors and models that forecast temperature trends.",
    },
    role: { es: "Proyecto universitario: API, modelos y dashboard.", en: "University project: API, models and dashboard." },
    overview: {
      es: [
        "Los sensores DHT22 y DS18B20 conectados a microcontroladores ESP32 envían sus lecturas por WebSocket a una API en FastAPI.",
        "Con esos datos se entrenaron modelos de regresión lineal múltiple, regresión polinomial y ARIMA para predecir la tendencia de la temperatura. Un dashboard en tiempo real muestra las lecturas, lanza alertas por umbral y exporta el histórico.",
      ],
      en: [
        "DHT22 and DS18B20 sensors connected to ESP32 microcontrollers send readings over WebSocket to a FastAPI service.",
        "That data trained multiple linear regression, polynomial regression and ARIMA models to forecast temperature trends. A real-time dashboard shows readings, raises threshold alerts and exports history.",
      ],
    },
    highlights: {
      es: ["Lecturas en tiempo real por WebSocket", "Regresión y ARIMA", "Alertas por umbral"],
      en: ["Real-time readings over WebSocket", "Regression and ARIMA", "Threshold alerts"],
    },
    stack: ["Python", "FastAPI", "scikit-learn", "WebSocket", "ESP32", "MySQL"],
    links: [],
    architecture: {
      nodes: [
        { id: "esp", label: "ESP32 · DHT22 · DS18B20", group: "client" },
        { id: "dash", label: "Dashboard", group: "client" },
        { id: "api", label: "FastAPI (WebSocket)", group: "service" },
        { id: "ml", label: { es: "Regresión · ARIMA", en: "Regression · ARIMA" }, group: "service" },
        { id: "db", label: "MySQL", group: "data" },
      ],
      edges: [["esp", "api"], ["dash", "api"], ["api", "ml"], ["api", "db"]],
    },
    cover: {
      type: "terminal",
      title: "iot-monitor",
      lines: [
        { prompt: true, text: "esp32 → ws://api/readings" },
        { text: "DS18B20  24.6 °C", tone: "muted" },
        { text: "DHT22    61 % HR", tone: "muted" },
        { text: "trend: arima ↑", tone: "ok" },
      ],
    },
  },
  {
    slug: "loan-management",
    kind: "academic",
    category: "web",
    period: { start: "2024-10", end: "2024-12" },
    title: { es: "Sistema de gestión de préstamos", en: "Loan management system" },
    summary: {
      es: "Caso de estudio universitario: API en Spring Boot y frontend en Angular para solicitudes, aprobaciones y cronogramas de pago.",
      en: "University case study: Spring Boot API and Angular frontend for applications, approvals and payment schedules.",
    },
    role: { es: "Proyecto en equipo: backend.", en: "Team project: backend." },
    overview: {
      es: [
        "El sistema cubre el ciclo de un préstamo: solicitud, aprobación, cronograma de pagos y seguimiento del saldo, con autenticación JWT y roles para clientes, analistas y administradores.",
      ],
      en: [
        "The system covers a loan's life cycle: application, approval, payment schedule and balance tracking, with JWT authentication and roles for customers, analysts and admins.",
      ],
    },
    highlights: {
      es: ["Ciclo completo del préstamo", "Cronogramas e intereses", "JWT y roles"],
      en: ["Full loan life cycle", "Schedules and interest", "JWT and roles"],
    },
    stack: ["Spring Boot", "Angular", "PostgreSQL", "JWT"],
    links: [{ label: { es: "Repositorio", en: "Repository" }, href: "https://github.com/CASO-PRESTAMOS/back-prestamos", kind: "repo" }],
    architecture: {
      nodes: [
        { id: "web", label: "Angular", group: "client" },
        { id: "api", label: "Spring Boot (JWT)", group: "service" },
        { id: "pg", label: "PostgreSQL", group: "data" },
      ],
      edges: [["web", "api"], ["api", "pg"]],
    },
    cover: {
      type: "terminal",
      title: "loans-api",
      lines: [
        { prompt: true, text: "curl /api/loans/42/schedule" },
        { text: '{ "installments": [...] }', tone: "muted" },
        { text: "200 OK", tone: "ok" },
      ],
    },
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))

/** Slugs viejos que ahora apuntan a otro proyecto. */
export const projectRedirects: Record<string, string> = {
  "face-recognition-mobile": "face-recognition-ml",
}
