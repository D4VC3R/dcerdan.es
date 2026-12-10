import type { PixelMap, PixelPalette } from '@/lib/pixels'

export const SPRITE_SIZE = 16

/**
 * Los colores salen de theme.css y no cambian con el tema, como los del avatar.
 * K tinta · W claro · G gris · D acero · B azul · b celeste · Y oro · R rojo · N verde
 */
export const SPRITE_PALETTE: PixelPalette = {
  K: 'var(--color-art-ink)',
  W: 'var(--color-art-light)',
  G: 'var(--color-art-gray)',
  D: 'var(--color-art-steel)',
  B: 'var(--color-art-blue)',
  b: 'var(--color-art-sky)',
  Y: 'var(--color-art-gold)',
  R: 'var(--color-art-red)',
  N: 'var(--color-art-green)',
}

const truck: PixelMap = [
  '................',
  '................',
  'KKKKKKKKKK......',
  'KWWWWWWWWK......',
  'KWBBBBBBWKKKKK..',
  'KWWWWWWWWKbbbKK.',
  'KWBBBBBBWKbbbKRK',
  'KWWWWWWWWKKKKKRK',
  'KWWWWWWWWKRRRRRK',
  'KKKKKKKKKKRRRRRK',
  'KDDDDDDDDDDDDDDK',
  '.KKKK.....KKKK..',
  'KGGGGK...KGGGGK.',
  'KGKKGK...KGKKGK.',
  '.KKKK.....KKKK..',
  '................',
]

const clapper: PixelMap = [
  '................',
  '.KKKKKKKKKKKKKK.',
  '.KWWKKWWKKWWKKK.',
  '.KKWWKKWWKKWWKK.',
  '.KKKKKKKKKKKKKK.',
  '.KKKKKKKKKKKKKK.',
  '.KGGGGGGGGGGGGK.',
  '.KGWWWWWGWWWWGK.',
  '.KGGGGGGGGGGGGK.',
  '.KGWWWGWWWWWWGK.',
  '.KGGGGGGGGGGGGK.',
  '.KGWWWWWWWGWWGK.',
  '.KGGGGGGGGGGGGK.',
  '.KKKKKKKKKKKKKK.',
  '................',
  '................',
]

const cap: PixelMap = [
  '................',
  '................',
  '.......KK.......',
  '.....KKBBKK.....',
  '...KKBBBBBBKK...',
  '.KKBBBBBBBBBBKK.',
  'KBBBBBBBBBBBBBBK',
  '.KKBBBBBBBBBBKKY',
  '...KKBBBBBBKK.Y.',
  '....KbbbbbbK..Y.',
  '....KbbbbbbK.YY.',
  '....KbbbbbbK.YY.',
  '.....KKKKKK.....',
  '................',
  '................',
  '................',
]

const cartridge: PixelMap = [
  '................',
  '..KKKKKKKKKKKK..',
  '..KGGGGGGGGGGK..',
  '..KGKKKKKKKKGK..',
  '..KGKBBBBBBKGK..',
  '..KGKBWWWWBKGK..',
  '..KGKBBBBBBKGK..',
  '..KGKKKKKKKKGK..',
  '..KGGGGGGGGGGK..',
  '..KGDGDGDGDGGK..',
  '..KGGGGGGGGGGK..',
  '..KKGGGGGGGGKK..',
  '...KKYYYYYYKK...',
  '....KKKKKKKK....',
  '................',
  '................',
]

const envelope: PixelMap = [
  '................',
  '................',
  '................',
  '.KKKKKKKKKKKKKK.',
  '.KWKWWWWWWWWKWK.',
  '.KWWKWWWWWWKWWK.',
  '.KWWWKWWWWKWWWK.',
  '.KWWWWKWWKWWWWK.',
  '.KWWWWWKKWWWWWK.',
  '.KWWWWWWWWWWWWK.',
  '.KWWWWWWWWWWWWK.',
  '.KWWWWWWWWWWWWK.',
  '.KKKKKKKKKKKKKK.',
  '................',
  '................',
  '................',
]

const monitor: PixelMap = [
  '................',
  '.KKKKKKKKKKKKKK.',
  '.KGGGGGGGGGGGGK.',
  '.KGKKKKKKKKKKGK.',
  '.KGKNNKKKKKKKGK.',
  '.KGKKKNNKKKKKGK.',
  '.KGKNNKKNNNKKGK.',
  '.KGKKKKKKKKKKGK.',
  '.KGKKKKKKKKKKGK.',
  '.KGGGGGGGGGGNGK.',
  '.KKKKKKKKKKKKKK.',
  '......KGGK......',
  '....KKGGGGKK....',
  '....KKKKKKKK....',
  '................',
  '................',
]

const laptop: PixelMap = [
  '................',
  '................',
  '..KKKKKKKKKKKK..',
  '..KGGGGGGGGGGK..',
  '..KGBBBBBBBBGK..',
  '..KGBWWBBBBBGK..',
  '..KGBBBWWWBBGK..',
  '..KGBWWBBBBBGK..',
  '..KGBBBBBBBBGK..',
  '..KGGGGGGGGGGK..',
  '.KKKKKKKKKKKKKK.',
  'KGGGGGGGGGGGGGGK',
  'KDDDDDDDDDDDDDDK',
  '.KKKKKKKKKKKKKK.',
  '................',
  '................',
]

const trophy: PixelMap = [
  '................',
  '..KKKKKKKKKKKK..',
  'KKKYWYYYYYYYYKKK',
  'KYKYWYYYYYYYYKYK',
  'KYKYWYYYYYYYYKYK',
  'KKKYYYYYYYYYYKKK',
  '..KYYYYYYYYYYK..',
  '...KYYYYYYYYK...',
  '....KKYYYYKK....',
  '......KYYK......',
  '......KYYK......',
  '....KKYYYYKK....',
  '...KDDDDDDDDK...',
  '...KDDDDDDDDK...',
  '...KKKKKKKKKK...',
  '................',
]

const flag: PixelMap = [
  '................',
  '.....G..........',
  '.....GKKKKKKK...',
  '.....GKYYYYYYK..',
  '.....GKYYYYYYYK.',
  '.....GKYYYYYYK..',
  '.....GKKKKKKK...',
  '.....G..........',
  '.....G..........',
  '.....G..........',
  '.....G..........',
  '.....G..........',
  '....GGG.........',
  '...GGGGG........',
  '................',
  '................',
]

const question: PixelMap = [
  '................',
  '.....KKKKKK.....',
  '....KYYYYYYK....',
  '...KYYKKKKYYK...',
  '...KYYK..KYYK...',
  '....KK...KYYK...',
  '........KYYK....',
  '.......KYYK.....',
  '......KYYK......',
  '......KYYK......',
  '.......KK.......',
  '................',
  '.......KK.......',
  '......KYYK......',
  '......KYYK......',
  '.......KK.......',
]

export const SPRITES = {
  truck,
  clapper,
  cap,
  cartridge,
  envelope,
  monitor,
  laptop,
  trophy,
  flag,
  question,
} as const

export type SpriteName = keyof typeof SPRITES
