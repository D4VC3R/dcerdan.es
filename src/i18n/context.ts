import { createContext, useContext } from 'react'
import type { Locale } from '@/i18n/locales'

export const LocaleContext = createContext<Locale | null>(null)

export const useLocale = (): Locale => {
  const locale = useContext(LocaleContext)
  if (!locale) {
    throw new Error('Falta LocaleProvider por encima de este componente')
  }
  return locale
}
