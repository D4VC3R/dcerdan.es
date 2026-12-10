import { readStorage, writeStorage } from '@/lib/storage'

/** Añadir un idioma es incluirlo aquí y crear su diccionario. */
export const LOCALES = ['es', 'en'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'es'

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (LOCALES as readonly string[]).includes(value)

/** Código de idioma con región, como lo pide Open Graph. */
export const OG_LOCALES: Record<Locale, string> = {
  es: 'es_ES',
  en: 'en_GB',
}

/** Primer idioma de la lista que la web tenga traducido, o el de por defecto. */
export const pickLocale = (candidates: readonly string[]): Locale => {
  for (const candidate of candidates) {
    // 'es-ES' y 'en-GB' cuentan como español e inglés.
    const base = candidate.toLowerCase().split('-')[0]
    if (isLocale(base)) return base
  }
  return DEFAULT_LOCALE
}

export const rememberLocale = (locale: Locale): void => {
  writeStorage('locale', locale)
}

/** El idioma al que llevar a quien entra por la raíz. */
export const preferredLocale = (): Locale => {
  const stored = readStorage('locale')
  if (isLocale(stored)) return stored
  return pickLocale(navigator.languages)
}
