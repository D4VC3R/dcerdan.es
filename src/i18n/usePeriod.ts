import { useMemo } from 'react'
import type { YearMonth } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { formatPeriod, formatYearRange } from '@/i18n/format'
import { useT } from '@/i18n/useT'

interface PeriodFormatters {
  /** Meses y años, como "marzo – septiembre de 2026". */
  readonly months: (from: YearMonth, to?: YearMonth) => string
  /** Solo años, como "2024 – 2026". */
  readonly years: (from: number, to: number) => string
}

/** Formatea periodos cogiendo del diccionario el orden de las palabras. */
export const usePeriod = (): PeriodFormatters => {
  const locale = useLocale()
  const t = useT()

  return useMemo(
    () => ({
      months: (from, to) =>
        formatPeriod(from, to, locale, {
          sameYear: t('period.sameYear'),
          range: t('period.range'),
          open: t('period.open'),
        }),
      years: (from, to) => formatYearRange(from, to, t('period.years')),
    }),
    [locale, t],
  )
}
