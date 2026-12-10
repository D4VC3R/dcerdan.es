import type { YearMonth } from '@/data/types'
import type { Locale } from '@/i18n/locales'

/** Valores para los huecos {nombre} de una plantilla. */
export type TemplateValues = Readonly<Record<string, string | number>>

/** Rellena los huecos {nombre} de una plantilla de traducción. */
export const fill = (template: string, values: TemplateValues): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key]
    return value === undefined ? match : String(value)
  })

export interface PeriodTemplates {
  /** Empieza y acaba el mismo año: {from} – {to} de {year} */
  readonly sameYear: string
  /** Años distintos: {from} de {fromYear} – {to} de {toYear} */
  readonly range: string
  /** Sin fecha de fin: {from} de {fromYear} – actualidad */
  readonly open: string
}

const parse = (value: YearMonth): { year: number; month: number } => {
  const [year, month] = value.split('-').map(Number)
  if (year === undefined || month === undefined || Number.isNaN(year) || Number.isNaN(month)) {
    throw new Error(`Fecha "${value}" mal formada. Se espera AAAA-MM.`)
  }
  return { year, month }
}

/** Nombre del mes en el idioma indicado, a través de Intl. */
const monthName = (month: number, locale: Locale): string =>
  new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2000, month - 1, 1)),
  )

export const formatPeriod = (
  from: YearMonth,
  to: YearMonth | undefined,
  locale: Locale,
  templates: PeriodTemplates,
): string => {
  const start = parse(from)
  const startMonth = monthName(start.month, locale)

  if (!to) {
    return fill(templates.open, { from: startMonth, fromYear: start.year })
  }

  const end = parse(to)
  const endMonth = monthName(end.month, locale)

  if (start.year === end.year) {
    return fill(templates.sameYear, { from: startMonth, to: endMonth, year: start.year })
  }

  return fill(templates.range, {
    from: startMonth,
    fromYear: start.year,
    to: endMonth,
    toYear: end.year,
  })
}

/** Rango de años con la plantilla {from} – {to}; un único año si coinciden. */
export const formatYearRange = (from: number, to: number, template: string): string =>
  from === to ? String(from) : fill(template, { from, to })
