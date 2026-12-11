import type { GazeConfig } from '@/features/avatar/gaze'
import type { PixelMap, PixelPalette, PixelRegion } from '@/lib/pixels'

export const AVATAR_SIZE = 32

/**
 * Un carácter por píxel; el punto es transparente y las pupilas se pintan aparte.
 * Pelo: h oscuro · H mechón · f laterales rapados. Cara: s piel · d sombra · z barba · y borde de la barba.
 * Gafas de pasta arriba y metal abajo: g carey · G veta del carey · w metal · l cristal · r reflejo.
 * e ojo (cristal donde se mueve la pupila) · o labios · k pendiente · t/u camisa · c cuello mao · n botón
 */
export const AVATAR_MAP: PixelMap = [
  '.........hh...hhh..hhh..........',
  '.......hhHhh.hHhhhhHhhhh........',
  '......hhHhhhhHhhhhHhhhhHhh......',
  '.....hhHhhhhHhhhhHhhhhHhhhh.....',
  '....hhHhhhhHhhhhHhhhhHhhhhHh....',
  '....fhhhhhHhhhhHhhhhHhhhhHhf....',
  '....fhhhhHhhhhHhhhhHhhhhHhhf....',
  '....ffshhhhhhhhhhhhhhhhhhsff....',
  '....ffssssssshhhhhssssssssff....',
  '....fsshhhhhhsssssshhhhhhssf....',
  '....fssssssssssssssssssssssf....',
  '....fgggGggGgggssgggGggGgggf....',
  '...sggllllllrrwwwwllllllrrggs...',
  '...sdwleeeeeerwsswleeeeeerwds...',
  '...sdwleeeeeelwsswleeeeeelwds...',
  '...sdwleeeeeelwsswleeeeeelwds...',
  '...sdwleeeeeelwsswleeeeeelwds...',
  '...sdwllllllllwsswllllllllwds...',
  '...ssswwwwwwwwsssswwwwwwwwsks...',
  '.....yssssssssssdsssssssssy.....',
  '.....zysssssssdssdsssssssyz.....',
  '.....zzysssszzzzzzzzssssyzz.....',
  '.....zzzyssszoooooozsssyzzz.....',
  '.....zzzzyzzzzzzzzzzzzyzzzz.....',
  '......zzzzzzzzzzzzzzzzzzzz......',
  '........zzzzzzzzzzzzzzzz........',
  '..........zzzzzzzzzzzz..........',
  '............dddddddd............',
  '........ttttccsssscctttt........',
  '.....tttttttcccsscccttttttt.....',
  '...ttttttttttttcctttttttttttt...',
  '.ttttttttttttttuntttttttttttttt.',
]

/** Los colores salen de theme.css, así que el avatar sigue al tema. */
export const AVATAR_PALETTE: PixelPalette = {
  h: 'var(--color-avatar-hair)',
  H: 'var(--color-avatar-hair-light)',
  f: 'var(--color-avatar-hair-fade)',
  s: 'var(--color-avatar-skin)',
  d: 'var(--color-avatar-skin-shadow)',
  z: 'var(--color-avatar-beard)',
  y: 'var(--color-avatar-beard-edge)',
  g: 'var(--color-avatar-frame)',
  G: 'var(--color-avatar-frame-light)',
  w: 'var(--color-avatar-glasses-rim)',
  l: 'var(--color-avatar-lens)',
  r: 'var(--color-avatar-lens-glare)',
  e: 'var(--color-avatar-lens)',
  p: 'var(--color-avatar-pupil)',
  o: 'var(--color-avatar-lips)',
  k: 'var(--color-avatar-earring)',
  t: 'var(--color-avatar-shirt)',
  u: 'var(--color-avatar-shirt-shadow)',
  c: 'var(--color-avatar-collar)',
  n: 'var(--color-avatar-button)',
}

/** Hueco de cada ojo detrás del cristal, tal como lo deja el mapa. */
export const EYES: readonly PixelRegion[] = [
  { x: 7, y: 13, width: 6, height: 4 },
  { x: 19, y: 13, width: 6, height: 4 },
]

/** Pupila de 2x2 en un ojo de 6x4: se mueve 2 píxeles en horizontal y 1 en vertical. */
export const PUPIL_SIZE = 2

export const PUPIL_ORIGINS: readonly PixelRegion[] = EYES.map((eye) => ({
  x: eye.x + (eye.width - PUPIL_SIZE) / 2,
  y: eye.y + (eye.height - PUPIL_SIZE) / 2,
  width: PUPIL_SIZE,
  height: PUPIL_SIZE,
}))

export const GAZE_LIMITS = { maxX: 2, maxY: 1 } as const

const eyesLeft = Math.min(...EYES.map((eye) => eye.x))
const eyesRight = Math.max(...EYES.map((eye) => eye.x + eye.width))
const eyesTop = Math.min(...EYES.map((eye) => eye.y))
const eyesBottom = Math.max(...EYES.map((eye) => eye.y + eye.height))

/**
 * La mirada se mide desde entre los ojos y satura a 8 píxeles del mapa: con el
 * puntero sobre la boca o la barbilla, las pupilas ya bajan del todo.
 */
export const GAZE: GazeConfig = {
  limits: GAZE_LIMITS,
  anchor: { x: (eyesLeft + eyesRight) / 2, y: (eyesTop + eyesBottom) / 2 },
  saturation: 8,
  size: AVATAR_SIZE,
}

/** Al abrirse, la boca sube hasta el bigote. */
export const MOUTH_CLOSED: PixelRegion = { x: 13, y: 22, width: 6, height: 1 }
export const MOUTH_OPEN: PixelRegion = { x: 13, y: 21, width: 6, height: 2 }

const isInside = (x: number, y: number, region: PixelRegion): boolean =>
  x >= region.x && x < region.x + region.width && y >= region.y && y < region.y + region.height

/**
 * El avatar quieto, con las pupilas en el centro. Lo usan las imágenes que no se
 * animan (favicon, icono de Apple y Open Graph): sin ellas, la cara sale con los ojos vacíos.
 */
export const AVATAR_STILL_MAP: PixelMap = AVATAR_MAP.map((row, y) =>
  Array.from({ length: row.length }, (_, x) =>
    PUPIL_ORIGINS.some((pupil) => isInside(x, y, pupil)) ? 'p' : row.charAt(x),
  ).join(''),
)
