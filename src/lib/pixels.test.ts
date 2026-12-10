import { describe, expect, it } from 'vitest'
import { pixelsToPaths } from '@/lib/pixels'

const PALETTE = { '#': 'black', o: 'white' }

describe('pixelsToPaths', () => {
  it('no devuelve nada para un mapa vacío o todo transparente', () => {
    expect(pixelsToPaths([], PALETTE)).toEqual([])
    expect(pixelsToPaths(['....', '    '], PALETTE)).toEqual([])
  })

  it('convierte un píxel suelto en un cuadrado de 1x1', () => {
    expect(pixelsToPaths(['.#.'], PALETTE)).toEqual([{ color: 'black', d: 'M1 0h1v1h-1z' }])
  })

  it('agrupa los píxeles contiguos del mismo color en un solo rectángulo', () => {
    expect(pixelsToPaths(['.###.'], PALETTE)).toEqual([{ color: 'black', d: 'M1 0h3v1h-3z' }])
  })

  it('corta la racha al cambiar de color', () => {
    expect(pixelsToPaths(['##oo'], PALETTE)).toEqual([
      { color: 'black', d: 'M0 0h2v1h-2z' },
      { color: 'white', d: 'M2 0h2v1h-2z' },
    ])
  })

  it('cierra la racha al terminar la fila', () => {
    expect(pixelsToPaths(['..##'], PALETTE)).toEqual([{ color: 'black', d: 'M2 0h2v1h-2z' }])
  })

  it('no une rachas de filas distintas, aunque vayan en el mismo trazo', () => {
    expect(pixelsToPaths(['##', '##'], PALETTE)).toEqual([
      { color: 'black', d: 'M0 0h2v1h-2zM0 1h2v1h-2z' },
    ])
  })

  it('da un solo trazo por color, en el orden en que aparece cada uno', () => {
    const paths = pixelsToPaths(['o#o', '#o#'], PALETTE)

    expect(paths.map((path) => path.color)).toEqual(['white', 'black'])
  })

  it('avisa si el mapa usa un carácter que no está en la paleta', () => {
    expect(() => pixelsToPaths(['.x.'], PALETTE)).toThrow(/no está en la paleta/)
  })
})
