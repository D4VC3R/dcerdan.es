import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { contrastRatio } from '@/styles/contrast'
import { DARK_BLOCK, LIGHT_BLOCK, readColorTokens, type ColorTokens } from '@/styles/tokens'

// Se lee del disco porque Vitest no procesa CSS: un import devolvería una cadena vacía.
const SOURCE = readFileSync(resolve(process.cwd(), 'src/styles/theme.css'), 'utf8')

const DARK = readColorTokens(SOURCE, DARK_BLOCK)
const LIGHT_OVERRIDES = readColorTokens(SOURCE, LIGHT_BLOCK)
const LIGHT = { ...DARK, ...LIGHT_OVERRIDES }

const THEMES = [
  { name: 'oscuro', tokens: DARK },
  { name: 'claro', tokens: LIGHT },
] as const

interface Combination {
  readonly front: string
  readonly back: string
  readonly min: number
  readonly use: string
}

const BACKGROUNDS = [
  { token: '--color-bg', where: 'el fondo' },
  { token: '--color-surface', where: 'una tarjeta' },
  { token: '--color-raised', where: 'una tarjeta elevada' },
] as const

/** Los tonos de texto: 4.5:1 sobre el fondo y sobre las tarjetas. */
const TEXT_TOKENS = [
  { token: '--color-text', use: 'el texto principal' },
  { token: '--color-text-muted', use: 'el texto secundario' },
  { token: '--color-accent-text', use: 'un enlace' },
  { token: '--color-success-text', use: 'un estado correcto' },
  { token: '--color-warning-text', use: 'un aviso' },
  { token: '--color-danger-text', use: 'un error' },
] as const

/** Los rellenos: lo que importa es el texto que va encima, también 4.5:1. */
const FILLED = ['accent', 'success', 'warning', 'danger'] as const

const COMBINATIONS: readonly Combination[] = [
  ...TEXT_TOKENS.flatMap(({ token, use }) =>
    BACKGROUNDS.map(({ token: back, where }) => ({
      front: token,
      back,
      min: 4.5,
      use: `${use} sobre ${where}`,
    })),
  ),

  ...FILLED.map((name) => ({
    front: `--color-on-${name}`,
    back: `--color-${name}`,
    min: 4.5,
    use: `el texto encima del relleno ${name}`,
  })),

  // 3:1 es el mínimo de WCAG 1.4.11 para lo que delimita un componente: el
  // borde de una tarjeta y el anillo de foco.
  ...BACKGROUNDS.flatMap(({ token: back, where }) => [
    { front: '--color-border', back, min: 3, use: `el borde pixel sobre ${where}` },
    { front: '--color-accent', back, min: 3, use: `el anillo de foco sobre ${where}` },
  ]),

  {
    front: '--color-text',
    back: '--color-sunken',
    min: 4.5,
    use: 'el nombre de una casilla hundida',
  },
  {
    front: '--color-text-muted',
    back: '--color-sunken',
    min: 4.5,
    use: 'el texto secundario en un hueco hundido',
  },
  {
    front: '--color-accent',
    back: '--color-sunken',
    min: 3,
    use: 'el borde de la casilla seleccionada',
  },
  {
    front: '--color-text',
    back: '--color-border-muted',
    min: 4.5,
    use: 'la barra del marco de navegador',
  },
  {
    front: '--color-on-accent',
    back: '--color-accent-hover',
    min: 4.5,
    use: 'el botón primario al pasar el ratón',
  },
  {
    front: '--color-on-ink',
    back: '--color-ink',
    min: 4.5,
    use: 'el botón oscuro de la franja amarilla',
  },
  { front: '--color-phosphor', back: '--color-screen', min: 4.5, use: 'la salida de la terminal' },
  {
    front: '--color-phosphor-bright',
    back: '--color-screen',
    min: 4.5,
    use: 'los comandos de la terminal',
  },
]

const valueOf = (tokens: ColorTokens, token: string): string => {
  const value = tokens[token]
  if (!value) throw new Error(`El token ${token} no está definido en theme.css`)
  return value
}

describe('tokens de theme.css', () => {
  it('el tema claro no inventa nombres que el oscuro no tenga', () => {
    // Una errata como --color-acent-text pasaría desapercibida: la utilidad
    // seguiría usando el valor del tema oscuro y el color no cambiaría.
    const unknown = Object.keys(LIGHT_OVERRIDES).filter((token) => !(token in DARK))

    expect(unknown).toEqual([])
  })
})

describe.each(THEMES)('paleta del tema $name', ({ tokens }) => {
  it.each(COMBINATIONS)('$use cumple $min:1', ({ front, back, min }) => {
    const ratio = contrastRatio(valueOf(tokens, front), valueOf(tokens, back))
    expect(ratio).toBeGreaterThanOrEqual(min)
  })
})
