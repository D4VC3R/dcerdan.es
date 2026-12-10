import { describe, expect, it } from 'vitest'
import { readingProgress, sectionAtLine } from '@/lib/progress'

const VIEWPORT = 1000

describe('readingProgress', () => {
  it('da 0 cuando el elemento empieza en el borde de arriba de la ventana', () => {
    expect(readingProgress({ top: 0, height: 3000 }, VIEWPORT)).toBe(0)
  })

  it('da 0,5 a mitad de recorrido', () => {
    expect(readingProgress({ top: -1000, height: 3000 }, VIEWPORT)).toBe(0.5)
  })

  it('da 1 cuando el final del elemento llega al borde de abajo', () => {
    expect(readingProgress({ top: -2000, height: 3000 }, VIEWPORT)).toBe(1)
  })

  it('se queda entre 0 y 1 antes de llegar y después de pasar', () => {
    expect(readingProgress({ top: 400, height: 3000 }, VIEWPORT)).toBe(0)
    expect(readingProgress({ top: -2600, height: 3000 }, VIEWPORT)).toBe(1)
  })

  it('da 1 si el elemento cabe entero en la ventana', () => {
    expect(readingProgress({ top: 200, height: 600 }, VIEWPORT)).toBe(1)
  })
})

describe('sectionAtLine', () => {
  const LINE = 400

  it('marca el último apartado cuyo principio ha pasado la línea', () => {
    const sections = [
      { id: 'uno', top: -900 },
      { id: 'dos', top: 120 },
      { id: 'tres', top: 700 },
    ]
    expect(sectionAtLine(sections, LINE)).toBe('dos')
  })

  it('entre dos apartados se queda con el de arriba', () => {
    const sections = [
      { id: 'uno', top: -300 },
      { id: 'dos', top: 460 },
    ]
    expect(sectionAtLine(sections, LINE)).toBe('uno')
  })

  it('no marca ninguno si el primero aún no ha llegado a la línea', () => {
    expect(sectionAtLine([{ id: 'uno', top: 650 }], LINE)).toBeNull()
  })
})
