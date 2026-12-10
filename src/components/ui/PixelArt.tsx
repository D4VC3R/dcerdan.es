import { useMemo } from 'react'
import PixelPaths from '@/components/ui/PixelPaths'
import { pixelsToPaths, type PixelMap, type PixelPalette } from '@/lib/pixels'

interface PixelArtProps {
  readonly map: PixelMap
  readonly palette: PixelPalette
  /** Ancho en píxeles de pantalla; el alto sale de la proporción del mapa. */
  readonly size: number
  readonly className?: string
}

/** Un mapa de píxeles como imagen decorativa. */
const PixelArt = ({ map, palette, size, className }: PixelArtProps) => {
  const paths = useMemo(() => pixelsToPaths(map, palette), [map, palette])
  const columns = map[0]?.length ?? 0
  const rows = map.length

  return (
    <svg
      viewBox={`0 0 ${columns} ${rows}`}
      width={size}
      height={columns ? (size * rows) / columns : 0}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      data-pixel-art
      className={className}
    >
      <PixelPaths paths={paths} />
    </svg>
  )
}

export default PixelArt
