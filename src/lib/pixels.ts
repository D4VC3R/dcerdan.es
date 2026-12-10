/**
 * Convierte un mapa de caracteres en un trazo SVG por color, uniendo los píxeles seguidos de cada fila.
 * El punto y el espacio son transparentes; el resto de caracteres son claves de la paleta.
 */

export interface PixelRegion {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
}

/** Todos los píxeles de un color, en un solo atributo `d` de <path>. */
export interface PixelPath {
  readonly color: string
  readonly d: string
}

export type PixelMap = readonly string[]
export type PixelPalette = Readonly<Record<string, string>>

const isTransparent = (char: string | undefined): boolean =>
  char === undefined || char === '.' || char === ' '

/** Rectángulo de una fila de alto: se coloca en la esquina, avanza, baja uno y vuelve. */
const runToPath = (x: number, y: number, width: number): string =>
  `M${x} ${y}h${width}v1h-${width}z`

export const pixelsToPaths = (map: PixelMap, palette: PixelPalette): readonly PixelPath[] => {
  const runsByColor = new Map<string, string[]>()

  map.forEach((row, y) => {
    let runKey: string | null = null
    let runStart = 0

    // Se recorre una posición más allá del final para cerrar la última racha.
    for (let x = 0; x <= row.length; x += 1) {
      const char = row[x]
      const key = isTransparent(char) ? null : (char ?? null)
      if (key === runKey) continue

      if (runKey !== null) {
        const color = palette[runKey]
        if (!color) {
          throw new Error(`El carácter "${runKey}" no está en la paleta del mapa de píxeles`)
        }
        const runs = runsByColor.get(color) ?? []
        runs.push(runToPath(runStart, y, x - runStart))
        runsByColor.set(color, runs)
      }

      runKey = key
      runStart = x
    }
  })

  return [...runsByColor].map(([color, runs]) => ({ color, d: runs.join('') }))
}
