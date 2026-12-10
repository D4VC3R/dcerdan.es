import { describe, expect, it } from 'vitest'
import { fill, formatPeriod, formatYearRange, type PeriodTemplates } from '@/i18n/format'

describe('fill', () => {
  it('sustituye los huecos por sus valores', () => {
    expect(fill('{from} – {to} de {year}', { from: 'marzo', to: 'septiembre', year: 2026 })).toBe(
      'marzo – septiembre de 2026',
    )
  })

  it('deja el hueco tal cual si no le pasan valor, para que se vea el fallo', () => {
    expect(fill('{from} – {to}', { from: 'marzo' })).toBe('marzo – {to}')
  })

  it('devuelve la plantilla intacta si no tiene huecos', () => {
    expect(fill('Proyectos', {})).toBe('Proyectos')
  })
})

const ES: PeriodTemplates = {
  sameYear: '{from} – {to} de {year}',
  range: '{from} de {fromYear} – {to} de {toYear}',
  open: '{from} de {fromYear} – actualidad',
}

const EN: PeriodTemplates = {
  sameYear: '{from} – {to} {year}',
  range: '{from} {fromYear} – {to} {toYear}',
  open: '{from} {fromYear} – present',
}

describe('formatPeriod', () => {
  it('no repite el año cuando empieza y acaba en el mismo', () => {
    expect(formatPeriod('2026-03', '2026-09', 'es', ES)).toBe('marzo – septiembre de 2026')
    expect(formatPeriod('2026-03', '2026-09', 'en', EN)).toBe('March – September 2026')
  })

  it('pone los dos años cuando el periodo los cruza', () => {
    expect(formatPeriod('2024-09', '2026-06', 'es', ES)).toBe('septiembre de 2024 – junio de 2026')
    expect(formatPeriod('2024-09', '2026-06', 'en', EN)).toBe('September 2024 – June 2026')
  })

  it('deja el periodo abierto si no hay fecha de fin', () => {
    expect(formatPeriod('2026-03', undefined, 'es', ES)).toBe('marzo de 2026 – actualidad')
    expect(formatPeriod('2026-03', undefined, 'en', EN)).toBe('March 2026 – present')
  })

  it('usa el nombre del mes de cada idioma', () => {
    expect(formatPeriod('2025-01', '2025-01', 'es', ES)).toBe('enero – enero de 2025')
    expect(formatPeriod('2025-01', '2025-01', 'en', EN)).toBe('January – January 2025')
  })

  it('avisa si la fecha no tiene la forma esperada', () => {
    // @ts-expect-error se comprueba la defensa en tiempo de ejecución
    expect(() => formatPeriod('marzo 2026', undefined, 'es', ES)).toThrow(/mal formada/)
  })
})

describe('formatYearRange', () => {
  it('une los dos años con la plantilla', () => {
    expect(formatYearRange(2024, 2026, '{from} – {to}')).toBe('2024 – 2026')
  })

  it('deja un solo año cuando empieza y acaba en el mismo', () => {
    expect(formatYearRange(2023, 2023, '{from} – {to}')).toBe('2023')
  })
})
