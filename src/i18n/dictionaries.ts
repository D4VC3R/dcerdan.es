import type { Locale } from '@/i18n/locales'
import en from '@/i18n/ui.en'
import es, { type UiKey } from '@/i18n/ui.es'

export type Dictionary = Record<UiKey, string>

export const DICTIONARIES: Record<Locale, Dictionary> = { es, en }

export type { UiKey }
