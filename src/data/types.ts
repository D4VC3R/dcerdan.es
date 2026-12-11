import type { SpriteName } from '@/art/sprites'
import type { Locale } from '@/i18n/locales'

/** Un texto en todos los idiomas. Si falta uno, no compila. */
export type LocalizedText = Readonly<Record<Locale, string>>

/** Una lista de párrafos o de puntos, en todos los idiomas. */
export type LocalizedList = Readonly<Record<Locale, readonly string[]>>

export type StackLevel = 'solid' | 'using' | 'learning' | 'tools'

export interface StackItem {
  readonly id: string
  /** Nombre propio de la tecnología: no se traduce. */
  readonly name: string
  readonly level: StackLevel
  /** Una línea sobre dónde la ha usado de verdad. */
  readonly note: LocalizedText
  /** De una a tres letras para su casilla del inventario, en lugar del logo. */
  readonly monogram: string
}

interface ProjectSectionBase {
  readonly id: string
  readonly title: LocalizedText
}

/** Apartado de párrafos. */
export interface TextSection extends ProjectSectionBase {
  readonly kind: 'text'
  readonly body: LocalizedList
}

export interface Decision {
  readonly id: string
  readonly title: LocalizedText
  readonly body: LocalizedText
}

/** Apartado de decisiones técnicas, cada una con su título. */
export interface DecisionsSection extends ProjectSectionBase {
  readonly kind: 'decisions'
  readonly items: readonly Decision[]
}

/** Un apartado del caso de estudio. kind dice qué forma tiene. */
export type ProjectSection = TextSection | DecisionsSection

/** Tecnologías de una parte del proyecto, para la ficha técnica. */
export interface StackGroup {
  readonly id: 'backend' | 'frontend' | 'infra'
  readonly items: readonly string[]
}

/** Una captura de la galería de un proyecto, a 16:10. */
export interface Screenshot {
  readonly src: string
  /** Miniatura de 320x200 para el botón que la elige: así no se descargan todas las capturas. */
  readonly thumb: string
  /** Nombre corto para el botón, como "Portada". */
  readonly label: LocalizedText
  readonly alt: LocalizedText
}

export interface Project {
  readonly slug: string
  /** Nombre propio: no se traduce. */
  readonly name: string
  readonly year: number
  /** Qué tipo de proyecto es, como "Proyecto final de FP". */
  readonly kind: LocalizedText
  /** Nota sobre 10, si el proyecto se calificó. */
  readonly grade?: number
  /** La primera es la que se ve al cargar. Sin ninguna, la tarjeta enseña un hueco pendiente. */
  readonly screenshots?: readonly Screenshot[]
  readonly summary: LocalizedText
  readonly tags: readonly string[]
  readonly featured: boolean
  /** Sin URL, no se muestra el botón. */
  readonly demoUrl?: string
  readonly codeUrl?: string
  readonly stackGroups: readonly StackGroup[]
  readonly sections: readonly ProjectSection[]
}

/** Mes en formato YYYY-MM. El nombre del mes lo pone Intl según el idioma. */
export type YearMonth = `${number}-${number}`

export interface ExperienceItem {
  readonly id: string
  readonly company: string
  readonly role: LocalizedText
  readonly from: YearMonth
  /** Sin fecha de fin significa que sigue en activo. */
  readonly to?: YearMonth
  readonly summary: LocalizedText
  readonly highlights: LocalizedList
  readonly stack: readonly string[]
  readonly illustration: SpriteName
}

/** done: ya recorrido. latest: el último paso dado. next: lo que viene. */
export type MilestoneStatus = 'done' | 'latest' | 'next'

/** Un hito del mapa de trayectoria. */
export interface Milestone {
  readonly id: string
  readonly illustration: SpriteName
  readonly status: MilestoneStatus
  /** Cuándo, tal como se lee: "2012–2014", "7 años", "Siguiente". */
  readonly when: LocalizedText
  readonly title: LocalizedText
  readonly detail: LocalizedText
}

export interface EducationItem {
  readonly id: string
  readonly title: LocalizedText
  readonly school: string
  readonly from: number
  readonly to: number
  readonly note?: LocalizedText
}

export interface LanguageItem {
  readonly id: string
  readonly name: LocalizedText
  readonly level: LocalizedText
}

export interface ContactLink {
  readonly id: string
  /** Nombre del servicio, que no se traduce. */
  readonly label: string
  readonly url: string
  readonly external: boolean
}

export interface Profile {
  readonly name: string
  readonly location: LocalizedText
  readonly headline: LocalizedText
  /** Una o dos frases para la portada: qué hace y qué hay en la web. */
  readonly pitch: LocalizedText
  /** Debajo del pitch: por dónde empezar a mirar la web. */
  readonly siteGuide: LocalizedText
  readonly intro: LocalizedList
  /** Dónde y cómo busca trabajo, una línea por dato. */
  readonly lookingFor: LocalizedList
  readonly availability: LocalizedText
  readonly links: readonly ContactLink[]
  /** Sin correo definido, la web no pinta el enlace. */
  readonly email?: string
  /** Sin PDF, no hay botón de descarga. */
  readonly cv?: Readonly<Record<Locale, string>>
  /** Repositorio público de esta web. Sin valor, el pie no lo enlaza. */
  readonly siteRepoUrl?: string
}

export type AchievementId =
  'tourist' | 'polyglot' | 'reader' | 'theme' | 'sound' | 'insistent' | 'konami' | 'contact'

export interface Achievement {
  readonly id: AchievementId
  readonly title: LocalizedText
  /** Qué hay que hacer para conseguirlo. */
  readonly hint: LocalizedText
  /** Huevo de pascua: la pista no se enseña hasta conseguirlo. */
  readonly secret?: boolean
}

export type DialogTrigger =
  'welcome' | 'idle' | 'section' | 'project' | 'stack' | 'contact' | 'easter-egg'

export interface Dialog {
  readonly id: string
  readonly trigger: DialogTrigger
  /** Id del proyecto, la tecnología o la sección a la que corresponde. */
  readonly targetId?: string
  /** Probabilidad relativa dentro de su categoría. Sin valor, cuenta como 1. */
  readonly weight?: number
  readonly text: LocalizedText
}
