import type { PixelMap } from '../../src/lib/pixels.ts'

// Horizonte de Alicante: el Benacantil con el castillo, la ciudad, palmeras,
// el mosaico de la Explanada y el mar. El punto deja ver el cielo.

export const SKYLINE_HEIGHT = 40

/** Colores fijos del dibujo; el cielo lo pone el script con --color-night. */
export const SKYLINE_COLORS: Readonly<Record<string, string>> = {
  '*': '#3a4456',
  '+': '#9aa4b2',
  M: '#c9d1dc',
  m: '#a7b1bf',
  f: '#1b2029',
  h: '#262e3b',
  c: '#4a5570',
  y: '#e8c33c',
  b: '#2f3747',
  B: '#353e50',
  d: '#414c61',
  g: '#3f7a4a',
  t: '#6a5644',
  r: '#8a4a44',
  k: '#cdbfa9',
  s: '#15223a',
  v: '#2a4a73',
  R: '#8e9aab',
}

const MOON: PixelMap = ['..MMM..', '.MMMmM.', 'MMmMMMM', 'MMMMMmM', 'MmMMMMM', '.MMMMM.', '..MMM..']

const PALM: PixelMap = [
  '.gg...gg.',
  'gggg.gggg',
  'g..ggg..g',
  '...gtg...',
  '....t....',
  '....t....',
  '...t.....',
  '...t.....',
  '...t.....',
  '....t....',
  '....t....',
  '....t....',
]

/** Generador pseudoaleatorio con semilla: el mismo dibujo en cada ejecución. */
const mulberry32 = (seed: number): (() => number) => {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let a = state
    a = Math.imul(a ^ (a >>> 15), 1 | a)
    a = (a + Math.imul(a ^ (a >>> 7), 61 | a)) ^ a
    return ((a ^ (a >>> 14)) >>> 0) / 4294967296
  }
}

export const buildSkyline = (width: number): PixelMap => {
  const height = SKYLINE_HEIGHT
  const grid = Array.from({ length: height }, () => Array<string>(width).fill('.'))
  const random = mulberry32(11)

  const set = (x: number, y: number, color: string): void => {
    const row = grid[y]
    if (row && x >= 0 && x < width) row[x] = color
  }

  const stamp = (map: PixelMap, left: number, top: number): void => {
    map.forEach((row, dy) => {
      for (let dx = 0; dx < row.length; dx += 1) {
        const color = row.charAt(dx)
        if (color !== '.') set(left + dx, top + dy, color)
      }
    })
  }

  // Estrellas y luna.
  for (let star = 0; star < width / 5; star += 1) {
    const x = Math.floor(random() * width)
    const y = Math.floor(random() * 15)
    set(x, y, random() < 0.25 ? '+' : '*')
  }
  const moonX = Math.round(width * 0.8)
  stamp(MOON, moonX, 3)

  // Sierra al fondo.
  for (let x = 0; x < width; x += 1) {
    const top = Math.round(22 - 3 * Math.sin(x / 14) - 2 * Math.sin(x / 6 + 1))
    for (let y = top; y < 34; y += 1) set(x, y, 'f')
  }

  // Benacantil y castillo de Santa Bárbara.
  const castleX = Math.round(width * 0.3)
  for (let x = castleX - 40; x <= castleX + 36; x += 1) {
    const distance = Math.abs(x - castleX)
    const top = distance <= 7 ? 13 : 13 + Math.floor((distance - 7) * 0.62)
    for (let y = top; y < 34; y += 1) set(x, y, 'h')
  }
  for (let x = castleX - 9; x <= castleX + 9; x += 1) {
    for (let y = 9; y <= 13; y += 1) set(x, y, 'c')
    if ((x - castleX) % 2 === 0) set(x, 8, 'c')
  }
  for (let x = castleX - 3; x <= castleX + 3; x += 1) {
    for (let y = 4; y <= 8; y += 1) set(x, y, 'c')
    if (Math.abs(x - castleX) % 2 === 1) set(x, 3, 'c')
  }
  for (let x = castleX + 10; x <= castleX + 15; x += 1) {
    for (let y = 11; y <= 13; y += 1) set(x, y, 'c')
    if ((x - castleX) % 2 === 0) set(x, 10, 'c')
  }
  set(castleX, 6, 'y')
  set(castleX - 6, 11, 'y')
  set(castleX + 5, 11, 'y')

  // Edificios, más bajos al pie del monte, con ventanas encendidas y apagadas.
  let left = 0
  let index = 0
  while (left < width) {
    const buildingWidth = 4 + Math.floor(random() * 6)
    const nearHill = Math.abs(left + buildingWidth / 2 - castleX) < 26
    const buildingHeight = nearHill ? 3 + Math.floor(random() * 3) : 6 + Math.floor(random() * 7)
    const top = 32 - buildingHeight
    const color = index % 2 ? 'b' : 'B'

    for (let x = left; x < left + buildingWidth; x += 1) {
      for (let y = top; y < 32; y += 1) set(x, y, color)
    }
    for (let y = top + 1; y < 31; y += 2) {
      for (let x = left + 1; x < left + buildingWidth - 1; x += 2) {
        const roll = random()
        if (roll < 0.18) set(x, y, 'y')
        else if (roll < 0.45) set(x, y, 'd')
      }
    }

    left += buildingWidth + (random() < 0.35 ? 1 : 0)
    index += 1
  }

  // Palmeras del paseo.
  for (let x = 5; x < width - 8; x += 21) stamp(PALM, x, 20)

  // Mosaico de la Explanada, mar y reflejo de la luna.
  for (let x = 0; x < width; x += 1) {
    set(x, 32, x % 8 < 4 ? 'r' : 'k')
    set(x, 33, (x + 2) % 8 < 4 ? 'r' : 'k')
    for (let y = 34; y < height; y += 1) set(x, y, 's')
    if (x % 16 < 3) set(x, 35, 'v')
    if ((x + 8) % 16 < 3) set(x, 37, 'v')
    if ((x + 4) % 16 < 3) set(x, 39, 'v')
  }
  for (let y = 34; y < height; y += 1) {
    const half = Math.max(0, 3 - Math.floor((y - 34) / 2))
    for (let x = moonX + 3 - half; x <= moonX + 3 + half; x += 1) {
      if ((x + y) % 2 === 0) set(x, y, 'R')
    }
  }

  return grid.map((row) => row.join(''))
}
