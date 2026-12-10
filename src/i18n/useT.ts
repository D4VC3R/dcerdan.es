import { useCallback } from 'react'
import { useLocale } from '@/i18n/context'
import { DICTIONARIES, type UiKey } from '@/i18n/dictionaries'
import { fill, type TemplateValues } from '@/i18n/format'

export type Translate = (key: UiKey, values?: TemplateValues) => string

/** Devuelve la función de traducción, con las claves tipadas y los huecos {nombre} rellenos. */
export const useT = (): Translate => {
  const locale = useLocale()

  return useCallback(
    (key: UiKey, values?: TemplateValues) => {
      const template = DICTIONARIES[locale][key]
      return values ? fill(template, values) : template
    },
    [locale],
  )
}
