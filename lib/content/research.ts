import type { L } from "@/lib/i18n/config"

/**
 * Investigación: tesis y artículo derivado. Las cifras salen de la tesis (N = 62) y del manuscrito.
 * El artículo está en revisión: no se publica el PDF ni se dice "publicado" hasta que lo acepten.
 */
export type Person = { name: string; orcid: string; role: L }

const adrian: Person = { name: "Adrián Nicolás Cisneros Bartra", orcid: "0009-0004-0800-8055", role: { es: "Autor", en: "Author" } }
const alfredo: Person = { name: "Alfredo Rogger Guzmán Moscol", orcid: "0009-0000-6136-5829", role: { es: "Autor", en: "Author" } }
const walter: Person = { name: "Walter Manuel Cueva Chávez", orcid: "0000-0001-9660-6354", role: { es: "Asesor de tesis", en: "Thesis advisor" } }

export const research = {
  /** ORCID tomados del informe de tesis y verificados en orcid.org. */
  people: [adrian, alfredo, walter],
  projectSlug: "synapseops",
  title: {
    es: "¿Aceptan los estudiantes una plataforma MLOps low-code?",
    en: "Do students accept a low-code MLOps platform?",
  } satisfies L,
  summary: {
    es: "Para mi tesis en la UPAO, 62 estudiantes compararon el trabajo con cuadernos de código y con SynapseOps, la plataforma que desarrollé con Alfredo Guzmán. Medimos utilidad percibida, facilidad de uso, intención de uso y carga mental.",
    en: "For my thesis at UPAO, 62 students compared working in code notebooks with SynapseOps, the platform I built with Alfredo Guzmán. We measured perceived usefulness, ease of use, intention to use and mental workload.",
  } satisfies L,
  outputs: [
    {
      id: "thesis",
      type: { es: "tesis", en: "thesis" },
      title: {
        es: "Aceptación tecnológica de una plataforma low-code MLOps en estudiantes de Sistemas e Inteligencia Artificial, UPAO-2026",
        en: "Technology acceptance of a low-code MLOps platform among Systems and Artificial Intelligence students, UPAO-2026",
      },
      authors: [alfredo, adrian],
      status: { es: "Sustentada y aprobada", en: "Defended and approved" },
      done: true,
      detail: { es: "UPAO, Trujillo · 22 dic 2026", en: "UPAO, Trujillo · Dec 22, 2026 · in Spanish" },
    },
    {
      id: "article",
      type: { es: "artículo", en: "article" },
      title: {
        es: "Acceptance and Perceived Workload of a Low-Code MLOps Platform Among Undergraduate Computing Students: A Pretest–Posttest Study",
        en: "Acceptance and Perceived Workload of a Low-Code MLOps Platform Among Undergraduate Computing Students: A Pretest–Posttest Study",
      },
      authors: [adrian, alfredo],
      status: { es: "En revisión", en: "Under review" },
      done: false,
      detail: { es: "Enviado a IEEE Transactions on Education · en inglés", en: "Submitted to IEEE Transactions on Education" },
    },
  ] satisfies { id: string; type: L; title: L; authors: Person[]; status: L; done: boolean; detail: L }[],
  contributions: [
    {
      title: { es: "Tecnológica", en: "Technological" },
      body: {
        es: "SynapseOps permite practicar el ciclo MLOps completo en un equipo de laboratorio, sin clúster ni licencias. El código es público.",
        en: "SynapseOps lets students practice the full MLOps lifecycle on a lab computer, with no cluster or licenses. The code is public.",
      },
    },
    {
      title: { es: "Científica", en: "Scientific" },
      body: {
        es: "Las plataformas MLOps se suelen evaluar con métricas técnicas. Este estudio aporta datos de los mismos estudiantes antes y después de usar una, y muestra también en quiénes no hubo cambio.",
        en: "MLOps platforms are usually evaluated with technical metrics. This study adds data from the same students before and after using one, and also shows for whom nothing changed.",
      },
    },
  ] satisfies { title: L; body: L }[],
  method: {
    es: [
      ["Participantes", "62 estudiantes de la línea de IA de la UPAO, en dos cohortes de 31"],
      ["Diseño", "Un solo grupo, con medición antes y después"],
      ["Comparación", "Cuaderno de código en Colab y luego SynapseOps, con el mismo modelo y los mismos datos"],
      ["Aceptación", "Cuestionario de 15 ítems adaptado del modelo TAM"],
      ["Carga mental", "Escala Raw NASA-TLX, en la segunda cohorte"],
    ],
    en: [
      ["Participants", "62 students from UPAO's AI track, in two cohorts of 31"],
      ["Design", "Single group, measured before and after"],
      ["Comparison", "A Colab code notebook, then SynapseOps, with the same model and data"],
      ["Acceptance", "15-item questionnaire adapted from the TAM model"],
      ["Workload", "Raw NASA-TLX scale, in the second cohort"],
    ],
  } satisfies L<[string, string][]>,
  /** Validez de contenido (V de Aiken, cinco jueces) y consistencia interna. Tablas 4, 8, 10 y 35 de la tesis. */
  validity: {
    intro: {
      es: "Cinco jueces expertos, docentes de la carrera, calificaron los dos instrumentos en relevancia, representatividad y claridad. El acuerdo se midió con la V de Aiken, con 0.70 como mínimo aceptable, y todas las valoraciones lo superaron. La confiabilidad se estimó después con las respuestas de los estudiantes.",
      en: "Five expert judges, all faculty in the program, rated both instruments on relevance, representativeness and clarity. Agreement was measured with Aiken's V, with 0.70 as the minimum, and every rating exceeded it. Reliability was then estimated from the students' answers.",
    },
    instruments: [
      {
        name: { es: "Aceptación tecnológica", en: "Technology acceptance" },
        detail: { es: "Cuestionario TAM-MLOps · N = 62", en: "TAM-MLOps questionnaire · N = 62" },
        rows: [
          { label: { es: "Validez de contenido, V de Aiken", en: "Content validity, Aiken's V" }, value: "0.733 – 0.933" },
          { label: { es: "Valoraciones de los jueces sobre 0.70", en: "Judge ratings above 0.70" }, value: "45/45" },
          { label: { es: "Alfa de Cronbach, antes y después", en: "Cronbach's alpha, before and after" }, value: "0.929 · 0.781" },
          { label: { es: "Omega de McDonald, antes y después", en: "McDonald's omega, before and after" }, value: "0.931 · 0.787" },
        ],
      },
      {
        name: { es: "Carga mental de trabajo", en: "Mental workload" },
        detail: { es: "Raw NASA-TLX adaptado · n = 31", en: "Adapted Raw NASA-TLX · n = 31" },
        rows: [
          { label: { es: "Validez de contenido, V de Aiken", en: "Content validity, Aiken's V" }, value: "0.733 – 1.000" },
          { label: { es: "Valoraciones de los jueces sobre 0.70", en: "Judge ratings above 0.70" }, value: "18/18" },
          { label: { es: "Alfa de Cronbach, antes y después", en: "Cronbach's alpha, before and after" }, value: "0.947 · 0.946" },
        ],
      },
    ],
    note: {
      es: "Alfa y omega de la aceptación global (11 ítems). Después de usar la plataforma, el alfa de sus tres dimensiones bajó a entre 0.63 y 0.68, porque casi todos respondieron cerca del máximo.",
      en: "Alpha and omega are for overall acceptance (11 items). After using the platform, alpha for its three dimensions dropped to between 0.63 and 0.68, because most answers were close to the maximum.",
    },
  } satisfies { intro: L; instruments: { name: L; detail: L; rows: { label: L; value: string }[] }[]; note: L },
  /** Medias antes (cuaderno) y después (plataforma). */
  results: [
    {
      id: "acceptance",
      title: { es: "Aceptación tecnológica", en: "Technology acceptance" },
      scale: { es: "escala de 1 a 5, más es mejor · N = 62", en: "1 to 5 scale, higher is better · N = 62" },
      min: 1,
      max: 5,
      digits: 2,
      rows: [
        { label: { es: "Utilidad percibida", en: "Perceived usefulness" }, before: 3.376, after: 4.522 },
        { label: { es: "Facilidad de uso percibida", en: "Perceived ease of use" }, before: 3.387, after: 4.472 },
        { label: { es: "Actitud e intención de uso", en: "Attitude and intention to use" }, before: 3.54, after: 4.391 },
        { label: { es: "Aceptación global", en: "Overall acceptance" }, before: 3.44, after: 4.456 },
      ],
    },
    {
      id: "workload",
      title: { es: "Carga mental de trabajo", en: "Mental workload" },
      scale: { es: "escala de 0 a 100, menos es mejor · n = 31", en: "0 to 100 scale, lower is better · n = 31" },
      min: 0,
      max: 100,
      digits: 1,
      rows: [{ label: { es: "NASA-TLX global", en: "Overall NASA-TLX" }, before: 63.76, after: 19.84 }],
    },
  ] satisfies { id: string; title: L; scale: L; min: number; max: number; digits: number; rows: { label: L; before: number; after: number }[] }[],
  resultsNote: {
    es: "Todas las diferencias fueron significativas (p < 0.001).",
    en: "All differences were significant (p < 0.001).",
  } satisfies L,
  limits: {
    es: [
      "Los 24 estudiantes que ya valoraban alto el cuaderno no cambiaron de forma significativa.",
      "No hubo grupo de control y la plataforma siempre se usó en segundo lugar, así que el cambio no se puede atribuir solo a ella.",
      "Se midió una sola sesión en una universidad, con respuestas de los propios estudiantes. No mide cuánto aprendieron.",
      "Los autores de la plataforma también dirigimos el estudio.",
    ],
    en: [
      "The 24 students who already rated the notebook highly showed no significant change.",
      "There was no control group and the platform always came second, so the change cannot be attributed to it alone.",
      "It covers a single session at one university and relies on self-reported answers. It does not measure learning.",
      "We built the platform and also ran the study.",
    ],
  } satisfies L<string[]>,
}
