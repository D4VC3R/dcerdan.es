import { describe, expect, it } from 'vitest'
import { pickLocale } from '@/i18n/locales'

describe('pickLocale', () => {
  it('reconoce el idioma aunque venga con región', () => {
    expect(pickLocale(['es-ES'])).toBe('es')
    expect(pickLocale(['en-GB'])).toBe('en')
  })

  it('se queda con el primero que esté traducido', () => {
    expect(pickLocale(['de-DE', 'fr', 'en-US', 'es'])).toBe('en')
  })

  it('cae al español si no hay ninguno traducido', () => {
    expect(pickLocale(['de', 'fr'])).toBe('es')
    expect(pickLocale([])).toBe('es')
  })

  it('no distingue mayúsculas', () => {
    expect(pickLocale(['EN-US'])).toBe('en')
  })
})
