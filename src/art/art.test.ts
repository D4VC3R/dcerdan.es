import { describe, expect, it } from 'vitest'
import { ICON_PALETTE, ICON_SIZE, ICONS } from '@/art/icons'
import { SPRITE_PALETTE, SPRITE_SIZE, SPRITES } from '@/art/sprites'
import { pixelsToPaths, type PixelMap, type PixelPalette } from '@/lib/pixels'

// Los mapas se escriben a mano: una fila mal contada desplaza el dibujo sin que se note al leerlo.
const SETS = [
  { name: 'icono', maps: ICONS, palette: ICON_PALETTE, size: ICON_SIZE },
  { name: 'ilustración', maps: SPRITES, palette: SPRITE_PALETTE, size: SPRITE_SIZE },
] as const

const entries = (maps: Readonly<Record<string, PixelMap>>, palette: PixelPalette, size: number) =>
  Object.entries(maps).map(([key, map]) => ({ key, map, palette, size }))

describe.each(SETS)('cada $name', ({ maps, palette, size }) => {
  const all = entries(maps, palette, size)

  it.each(all)('$key es un cuadrado del tamaño declarado', ({ map, size: expected }) => {
    expect(map).toHaveLength(expected)
    expect(map.filter((row) => row.length !== expected)).toEqual([])
  })

  it.each(all)('$key solo usa caracteres de su paleta', ({ map, palette: colors }) => {
    expect(() => pixelsToPaths(map, colors)).not.toThrow()
  })
})
