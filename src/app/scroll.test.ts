import { describe, expect, it } from 'vitest'
import { shouldScrollToTop } from '@/app/scroll'

describe('shouldScrollToTop', () => {
  it('vuelve arriba al abrir otra página desde un enlace', () => {
    expect(shouldScrollToTop('/es/sobre-mi', '/es/proyectos', false)).toBe(true)
    expect(shouldScrollToTop('/es/proyectos', '/es/proyectos/kudos', false)).toBe(true)
    expect(shouldScrollToTop('/en/stack', '/en', false)).toBe(true)
  })

  it('también al ir a una dirección que no existe', () => {
    expect(shouldScrollToTop('/es/stack', '/es/no-existe', false)).toBe(true)
  })

  it('deja atrás y adelante al navegador', () => {
    expect(shouldScrollToTop('/es/sobre-mi', '/es/proyectos', true)).toBe(false)
  })

  it('no se mueve si la dirección no cambia', () => {
    expect(shouldScrollToTop('/es/proyectos/kudos', '/es/proyectos/kudos', false)).toBe(false)
  })

  it('al cambiar de idioma se queda donde estaba', () => {
    expect(shouldScrollToTop('/es/sobre-mi', '/en/about', false)).toBe(false)
    expect(shouldScrollToTop('/en/projects/kudos', '/es/proyectos/kudos', false)).toBe(false)
  })

  it('pero sí vuelve arriba si con el idioma cambia también la página', () => {
    expect(shouldScrollToTop('/es/sobre-mi', '/en/projects', false)).toBe(true)
    expect(shouldScrollToTop('/es/proyectos/kudos', '/en/projects/otro', false)).toBe(true)
  })
})
