import { renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import LocaleProvider from '@/i18n/LocaleProvider'
import type { Locale } from '@/i18n/locales'
import { useT } from '@/i18n/useT'

const inLocale =
  (locale: Locale) =>
  ({ children }: { children: ReactNode }) => (
    <LocaleProvider locale={locale}>{children}</LocaleProvider>
  )

describe('useT', () => {
  it('devuelve el texto del idioma activo', () => {
    const { result } = renderHook(() => useT(), { wrapper: inLocale('en') })

    expect(result.current('nav.projects')).toBe('Projects')
  })

  it('rellena los huecos de la plantilla con los valores', () => {
    const { result } = renderHook(() => useT(), { wrapper: inLocale('es') })

    expect(result.current('period.years', { from: 2024, to: 2026 })).toBe('2024 – 2026')
  })
})
