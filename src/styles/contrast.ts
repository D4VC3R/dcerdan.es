/** Contraste según WCAG 2.1, para auditar la paleta desde los tests. */

export interface Rgb {
  readonly r: number
  readonly g: number
  readonly b: number
}

const HEX_PATTERN = /^#([0-9a-f]{6})$/i

export const parseHex = (hex: string): Rgb => {
  const match = HEX_PATTERN.exec(hex.trim())
  const digits = match?.[1]
  if (!digits) {
    throw new Error(`Color hexadecimal no válido: "${hex}". Se espera el formato #rrggbb.`)
  }

  const value = Number.parseInt(digits, 16)
  return {
    r: (value >> 16) & 0xff,
    g: (value >> 8) & 0xff,
    b: value & 0xff,
  }
}

/** Linealiza un canal sRGB de 0-255 al espacio en el que la luz es aditiva. */
const linearize = (channel: number): number => {
  const ratio = channel / 255
  return ratio <= 0.04045 ? ratio / 12.92 : ((ratio + 0.055) / 1.055) ** 2.4
}

export const relativeLuminance = ({ r, g, b }: Rgb): number =>
  0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)

/** Cociente de contraste entre dos colores, de 1 (iguales) a 21 (negro sobre blanco). */
export const contrastRatio = (colorA: string, colorB: string): number => {
  const luminanceA = relativeLuminance(parseHex(colorA))
  const luminanceB = relativeLuminance(parseHex(colorB))
  const lighter = Math.max(luminanceA, luminanceB)
  const darker = Math.min(luminanceA, luminanceB)

  return (lighter + 0.05) / (darker + 0.05)
}
