export const locales = ["es", "en"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "es"

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value)
}

/** Texto en los dos idiomas. Todo el contenido visible pasa por aquí para evitar el Spanglish. */
export type L<T = string> = Record<Locale, T>

export function t<T>(value: L<T>, locale: Locale): T {
  return value[locale]
}
