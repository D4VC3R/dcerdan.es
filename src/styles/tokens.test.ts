import { describe, expect, it } from 'vitest'
import { readColorTokens } from '@/styles/tokens'

const CSS = `
@theme static {
  --color-bg: #14161b;
  --font-pixel: 'Press Start 2P', monospace;
  --color-text: #E6E8EA;
}

:root[data-theme='light'] {
  --color-bg: #ccd0d8;
}
`

describe('readColorTokens', () => {
  it('lee solo los colores del bloque pedido', () => {
    expect(readColorTokens(CSS, '@theme static')).toEqual({
      '--color-bg': '#14161b',
      '--color-text': '#E6E8EA',
    })
    expect(readColorTokens(CSS, ":root[data-theme='light']")).toEqual({
      '--color-bg': '#ccd0d8',
    })
  })

  it('avisa si el bloque no existe', () => {
    expect(() => readColorTokens(CSS, ':root.otro')).toThrow(/No se encuentra el bloque/)
  })
})
