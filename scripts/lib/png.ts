import { deflateSync } from 'node:zlib'
import type { PixelMap } from '../../src/lib/pixels.ts'
import { parseHex } from '../../src/styles/contrast.ts'

// Codificador PNG mínimo, sin dependencias: comprime con el zlib de Node y usa filtro 0.

export type Rgba = readonly [number, number, number, number]

/** Como PixelPalette, pero con el color ya resuelto a RGBA. */
export type RgbaPalette = Readonly<Record<string, Rgba>>

export const hexToRgba = (hex: string): Rgba => {
  const { r, g, b } = parseHex(hex)
  return [r, g, b, 255]
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  }
  return c
})

const crc32 = (buffer: Buffer): number => {
  let crc = -1
  for (const byte of buffer) {
    crc = (CRC_TABLE[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8)
  }
  return (crc ^ -1) >>> 0
}

const chunk = (type: string, data: Buffer): Buffer => {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)

  const payload = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(payload))

  return Buffer.concat([length, payload, crc])
}

const encodePng = (width: number, height: number, rgba: Buffer): Buffer => {
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header[8] = 8 // 8 bits por canal
  header[9] = 6 // color verdadero con alfa
  header[10] = 0 // compresión deflate
  header[11] = 0 // filtrado estándar
  header[12] = 0 // sin entrelazado

  const stride = width * 4
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0 // filtro "ninguno"
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

export interface Canvas {
  readonly fillRect: (x: number, y: number, width: number, height: number, color: Rgba) => void
  /** Pinta un mapa de caracteres ampliado, un píxel del mapa por bloque de `scale`. */
  readonly drawMap: (
    map: PixelMap,
    palette: RgbaPalette,
    x: number,
    y: number,
    scale: number,
  ) => void
  readonly toPng: () => Buffer
}

/** Lienzo RGBA sencillo, con las operaciones justas para dibujar píxeles. */
export const createCanvas = (width: number, height: number): Canvas => {
  const data = Buffer.alloc(width * height * 4)

  const setPixel = (x: number, y: number, [r, g, b, a]: Rgba): void => {
    if (x < 0 || y < 0 || x >= width || y >= height) return
    const at = (y * width + x) * 4
    data[at] = r
    data[at + 1] = g
    data[at + 2] = b
    data[at + 3] = a
  }

  const fillRect: Canvas['fillRect'] = (x, y, w, h, color) => {
    for (let dy = 0; dy < h; dy += 1) {
      for (let dx = 0; dx < w; dx += 1) {
        setPixel(x + dx, y + dy, color)
      }
    }
  }

  const drawMap: Canvas['drawMap'] = (map, palette, x, y, scale) => {
    map.forEach((row, mapY) => {
      for (let mapX = 0; mapX < row.length; mapX += 1) {
        const color = palette[row.charAt(mapX)]
        if (color) fillRect(x + mapX * scale, y + mapY * scale, scale, scale, color)
      }
    })
  }

  return { fillRect, drawMap, toPng: () => encodePng(width, height, data) }
}
