import type { PixelMap, PixelPalette, PixelRegion } from '@/lib/pixels'

export const AVATAR_SIZE = 32

/**
 * Un carácter por píxel; el punto es transparente y las pupilas se pintan aparte.
 * h pelo · s piel · d sombra · z barba · g gafas · w varilla · e ojo · o boca · t/u camiseta
 */
export const AVATAR_MAP: PixelMap = [
  '................................',
  '................................',
  '.........hhhhhhhhhhhhhhh........',
  '......hhhhhhhhhhhhhhhhhhhh......',
  '.....hhhhhhhhhhhhhhhhhhhhhh.....',
  '....hhhhhhhhhhhhhhhhhhhhhhhh....',
  '....hhssshhhhhhhhhhhhhhhhhhh....',
  '....hhssssshhhhhhhhhhhhhhhhh....',
  '....hhsssssssssssssshhhhhhhh....',
  '....hhsssssssssssssssshhhhhh....',
  '....hhgggggggggggggggggggghh....',
  '....gggggggggggggggggggggggg....',
  '....hhgeeeeeeewssweeeeeeeghh....',
  '....hhgeeeeeeewssweeeeeeeghh....',
  '....hhgeeeeeeewssweeeeeeeghh....',
  '....hhgeeeeeeewssweeeeeeeghh....',
  '....hhgeeeeeeewssweeeeeeeghh....',
  '....hhwwwwwwwwwsswwwwwwwwwhh....',
  '....hhsssssssssssssssssssshh....',
  '....hhsssssssssddssssssssshh....',
  '....hhsssssssssddssssssssshh....',
  '....zzzzssssszzzzzzssssszzzz....',
  '....zzzzsssszzoooozzsssszzzz....',
  '....zzzzssszzzzzzzzzzssszzzz....',
  '....zzzzzzzzzzzzzzzzzzzzzzzz....',
  '......zzzzzzzzzzzzzzzzzzzz......',
  '........zzzzzzzzzzzzzzzz........',
  '..........zzzzzzzzzzzz..........',
  '..............ssss..............',
  '........ttttttsssstttttt........',
  '......ttttttttuuuutttttttt......',
  '....tttttttttttttttttttttttt....',
]

/** Los colores salen de theme.css, así que el avatar sigue al tema. */
export const AVATAR_PALETTE: PixelPalette = {
  h: 'var(--color-avatar-hair)',
  s: 'var(--color-avatar-skin)',
  d: 'var(--color-avatar-skin-shadow)',
  z: 'var(--color-avatar-stubble)',
  g: 'var(--color-avatar-glasses)',
  w: 'var(--color-avatar-glasses-rim)',
  e: 'var(--color-avatar-eye)',
  o: 'var(--color-avatar-mouth)',
  t: 'var(--color-avatar-shirt)',
  u: 'var(--color-avatar-shirt-shadow)',
}

/** Hueco blanco de cada ojo, tal como lo deja el mapa. */
export const EYES: readonly PixelRegion[] = [
  { x: 7, y: 12, width: 7, height: 5 },
  { x: 18, y: 12, width: 7, height: 5 },
]

/** Pupila de 3x3 en un ojo de 7x5: se mueve 2 píxeles en horizontal y 1 en vertical. */
export const PUPIL_SIZE = 3

export const PUPIL_ORIGINS: readonly PixelRegion[] = EYES.map((eye) => ({
  x: eye.x + (eye.width - PUPIL_SIZE) / 2,
  y: eye.y + (eye.height - PUPIL_SIZE) / 2,
  width: PUPIL_SIZE,
  height: PUPIL_SIZE,
}))

export const GAZE_LIMITS = { maxX: 2, maxY: 1 } as const

export const MOUTH_CLOSED: PixelRegion = { x: 14, y: 22, width: 4, height: 1 }
export const MOUTH_OPEN: PixelRegion = { x: 14, y: 21, width: 4, height: 3 }
