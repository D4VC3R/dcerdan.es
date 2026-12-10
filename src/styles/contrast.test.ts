import { describe, expect, it } from 'vitest'
import { contrastRatio, parseHex, relativeLuminance } from '@/styles/contrast'

describe('parseHex', () => {
  it('descompone un color en sus tres canales', () => {
    expect(parseHex('#3c7fd4')).toEqual({ r: 0x3c, g: 0x7f, b: 0xd4 })
  })

  it('acepta mayúsculas y espacios sobrantes', () => {
    expect(parseHex('  #3C7FD4 ')).toEqual({ r: 0x3c, g: 0x7f, b: 0xd4 })
  })

  it('rechaza lo que no sea un hexadecimal de seis dígitos', () => {
    expect(() => parseHex('#fff')).toThrow(/no válido/)
    expect(() => parseHex('azul')).toThrow(/no válido/)
  })
})

describe('relativeLuminance', () => {
  it('vale 0 en negro y 1 en blanco', () => {
    expect(relativeLuminance(parseHex('#000000'))).toBe(0)
    expect(relativeLuminance(parseHex('#ffffff'))).toBeCloseTo(1, 10)
  })
})

describe('contrastRatio', () => {
  it('da 21 entre negro y blanco, que es el máximo posible', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5)
  })

  it('da 1 entre un color y sí mismo', () => {
    expect(contrastRatio('#3c7fd4', '#3c7fd4')).toBeCloseTo(1, 10)
  })

  it('no depende del orden de los argumentos', () => {
    expect(contrastRatio('#14161b', '#e6e8ea')).toBeCloseTo(contrastRatio('#e6e8ea', '#14161b'), 10)
  })

  it('sitúa #767676 sobre blanco justo en el límite de 4.5:1', () => {
    // Valor de referencia conocido: es el gris más oscuro que todavía aprueba
    // AA sobre fondo blanco. Si la fórmula se rompe, este caso lo delata.
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.54, 2)
  })
})
