import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { AVATAR_PALETTE, AVATAR_SIZE, AVATAR_STILL_MAP } from '../src/features/avatar/pixelMap.ts'
import { pixelsToPaths, type PixelMap, type PixelPalette } from '../src/lib/pixels.ts'
import { DARK_BLOCK, readColorTokens } from '../src/styles/tokens.ts'
import { GLYPH_HEIGHT, GLYPH_WIDTH, GLYPHS } from './lib/pixel-font.ts'
import { createCanvas, hexToRgba, type Canvas, type Rgba, type RgbaPalette } from './lib/png.ts'
import { buildSkyline, SKYLINE_COLORS, SKYLINE_HEIGHT } from './lib/skyline.ts'

// Genera el favicon, la imagen de Open Graph y el horizonte del pie desde los mapas y theme.css.
// Se ejecuta a mano con `pnpm images` cuando cambian el avatar, el horizonte o la paleta.

const root = process.cwd()
const output = (path: string): string => resolve(root, 'public', path)

// Colores del tema oscuro: el claro no se usa en las imágenes.
const tokens = readColorTokens(
  readFileSync(resolve(root, 'src/styles/theme.css'), 'utf8'),
  DARK_BLOCK,
)

const hexOf = (token: string): string => {
  const hex = tokens[token]
  if (!hex) throw new Error(`El token ${token} no está en theme.css`)
  return hex
}

const colorOf = (token: string): Rgba => hexToRgba(hexOf(token))

/** Cambia cada var(--color-x) de una paleta por su valor en theme.css. */
const resolvePalette = (palette: PixelPalette): PixelPalette =>
  Object.fromEntries(
    Object.entries(palette).map(([key, value]) => {
      const token = /^var\((--color-[\w-]+)\)$/.exec(value)?.[1]
      if (!token) throw new Error(`El color "${value}" no es una variable de theme.css`)
      return [key, hexOf(token)]
    }),
  )

const toRgba = (palette: PixelPalette): RgbaPalette =>
  Object.fromEntries(Object.entries(palette).map(([key, hex]) => [key, hexToRgba(hex)]))

const avatarHex = resolvePalette(AVATAR_PALETTE)
const avatarPalette = toRgba(avatarHex)
const skylinePalette = toRgba(SKYLINE_COLORS)

const BG = colorOf('--color-bg')
const BORDER = colorOf('--color-border')
const TEXT = colorOf('--color-text')
const ACCENT = colorOf('--color-accent')
const DOT = colorOf('--color-dot')
const NIGHT = colorOf('--color-night')

const drawText = (
  canvas: Canvas,
  text: string,
  x: number,
  y: number,
  scale: number,
  color: Rgba,
): void => {
  for (let index = 0; index < text.length; index += 1) {
    const character = text.charAt(index)
    const glyph = GLYPHS[character]
    if (!glyph) throw new Error(`La tipografía no tiene el carácter "${character}"`)
    canvas.drawMap(glyph, { '#': color }, x + index * (GLYPH_WIDTH + 1) * scale, y, scale)
  }
}

// Imagen de Open Graph: la portada de la web en pequeño, con el horizonte debajo.

const OG_WIDTH = 1200
const OG_HEIGHT = 630
const FRAME = 16
const INNER_WIDTH = OG_WIDTH - FRAME * 2

const og = createCanvas(OG_WIDTH, OG_HEIGHT)
og.fillRect(0, 0, OG_WIDTH, OG_HEIGHT, BORDER)
og.fillRect(FRAME, FRAME, INNER_WIDTH, OG_HEIGHT - FRAME * 2, BG)

// Rejilla de puntos de la web: un cuadrado de 4x4 cada 24px.
for (let y = FRAME; y < OG_HEIGHT - FRAME; y += 24) {
  for (let x = FRAME; x < OG_WIDTH - FRAME; x += 24) {
    og.fillRect(x, y, 4, 4, DOT)
  }
}

const SKYLINE_SCALE = 4
const skylineTop = OG_HEIGHT - FRAME - SKYLINE_HEIGHT * SKYLINE_SCALE
og.fillRect(FRAME, skylineTop, INNER_WIDTH, SKYLINE_HEIGHT * SKYLINE_SCALE, NIGHT)
og.drawMap(
  buildSkyline(INNER_WIDTH / SKYLINE_SCALE),
  skylinePalette,
  FRAME,
  skylineTop,
  SKYLINE_SCALE,
)

// El avatar, centrado en alto en el hueco que queda sobre el horizonte. Es el
// mapa quieto: el normal deja los ojos vacíos porque las pupilas se pintan aparte.
const AVATAR_SCALE = 9
const avatarSize = AVATAR_SIZE * AVATAR_SCALE
const avatarTop = FRAME + (skylineTop - FRAME - avatarSize) / 2
og.drawMap(AVATAR_STILL_MAP, avatarPalette, 88, avatarTop, AVATAR_SCALE)

const TEXT_X = 456
const NAME_SCALE = 8
const ROLE_SCALE = 4
const NAME_LINE = GLYPH_HEIGHT * NAME_SCALE + 12
const ROLE_GAP = 36

// El bloque de texto (nombre en dos líneas y profesión) va centrado en alto con el avatar.
const textHeight = NAME_LINE * 2 + ROLE_GAP + GLYPH_HEIGHT * ROLE_SCALE
const textTop = Math.round(avatarTop + (avatarSize - textHeight) / 2)

// El nombre lleva la sombra de un píxel de glifo, como los títulos de la web.
const drawShadowedText = (text: string, y: number): void => {
  drawText(og, text, TEXT_X + NAME_SCALE, y + NAME_SCALE, NAME_SCALE, ACCENT)
  drawText(og, text, TEXT_X, y, NAME_SCALE, TEXT)
}

drawShadowedText('DAVID', textTop)
drawShadowedText('CERDÁN', textTop + NAME_LINE)
drawText(og, 'DESARROLLADOR WEB', TEXT_X, textTop + NAME_LINE * 2 + ROLE_GAP, ROLE_SCALE, ACCENT)

writeFileSync(output('og.png'), og.toPng())

// Iconos: solo la cabeza, del pelo a la barba y de oreja a oreja, con las pupilas puestas.

// Una columna vacía a la izquierda compensa el pendiente de la derecha.
const CROP = { x: 2, y: 0, size: 27 }
const head: PixelMap = AVATAR_STILL_MAP.slice(CROP.y, CROP.y + CROP.size).map((row) =>
  row.slice(CROP.x, CROP.x + CROP.size),
)

const favicon = createCanvas(32, 32)
favicon.drawMap(head, avatarPalette, 2, 2, 1)
writeFileSync(output('favicon.png'), favicon.toPng())

const touch = createCanvas(180, 180)
touch.fillRect(0, 0, 180, 180, BG)
touch.drawMap(head, avatarPalette, 9, 9, 6)
writeFileSync(output('apple-touch-icon.png'), touch.toPng())

// El SVG se ve nítido a cualquier tamaño; el PNG queda de respaldo.
const faviconPaths = pixelsToPaths(head, avatarHex)
  .map((path) => `  <path d="${path.d}" fill="${path.color}"/>`)
  .join('\n')

writeFileSync(
  output('favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CROP.size} ${CROP.size}" shape-rendering="crispEdges">\n${faviconPaths}\n</svg>\n`,
)

// Horizonte del pie. 480 de ancho: a 4x cubre 1920px, y la web lo recorta centrado en el castillo.

const SKYLINE_WIDTH = 480

const skyline = createCanvas(SKYLINE_WIDTH, SKYLINE_HEIGHT)
skyline.fillRect(0, 0, SKYLINE_WIDTH, SKYLINE_HEIGHT, NIGHT)
skyline.drawMap(buildSkyline(SKYLINE_WIDTH), skylinePalette, 0, 0, 1)

mkdirSync(output('art'), { recursive: true })
writeFileSync(output('art/skyline.png'), skyline.toPng())

console.log('Generados: og.png, favicon.png, favicon.svg, apple-touch-icon.png y art/skyline.png')
