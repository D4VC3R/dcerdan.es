import { useEffect, type ReactNode } from 'react'
import { LocaleContext } from '@/i18n/context'
import { rememberLocale, type Locale } from '@/i18n/locales'

interface LocaleProviderProps {
  readonly locale: Locale
  readonly children: ReactNode
}

const LocaleProvider = ({ locale, children }: LocaleProviderProps) => {
  // Refleja el idioma de la ruta en <html lang> y lo guarda para la próxima visita.
  useEffect(() => {
    document.documentElement.lang = locale
    rememberLocale(locale)
  }, [locale])

  return <LocaleContext value={locale}>{children}</LocaleContext>
}

export default LocaleProvider
