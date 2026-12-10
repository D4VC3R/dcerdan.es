import type { PixelPath } from '@/lib/pixels'

interface PixelPathsProps {
  readonly paths: readonly PixelPath[]
}

/** Pinta los trazos de un mapa de píxeles, uno por color. Va dentro de un <svg>. */
const PixelPaths = ({ paths }: PixelPathsProps) => {
  return (
    <>
      {paths.map((path) => (
        <path key={path.color} d={path.d} fill={path.color} />
      ))}
    </>
  )
}

export default PixelPaths
