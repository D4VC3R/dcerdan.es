import type { RefObject } from 'react'
import PixelPaths from '@/components/ui/PixelPaths'
import { CENTERED, type Point } from '@/features/avatar/gaze'
import {
  AVATAR_MAP,
  AVATAR_PALETTE,
  AVATAR_SIZE,
  EYES,
  MOUTH_OPEN,
  PUPIL_ORIGINS,
  PUPIL_SIZE,
} from '@/features/avatar/pixelMap'
import type { AvatarState } from '@/features/avatar/useAvatarState'
import { pixelsToPaths } from '@/lib/pixels'

const BASE_PATHS = pixelsToPaths(AVATAR_MAP, AVATAR_PALETTE)

const Z_PATHS = pixelsToPaths(['#####', '...#.', '..#..', '.#...', '#####'], {
  '#': 'var(--color-text)',
})

interface AvatarFaceProps {
  readonly state: AvatarState
  readonly gaze: Point
  readonly svgRef?: RefObject<SVGSVGElement | null>
  readonly className?: string
}

const AvatarFace = ({ state, gaze, svgRef, className }: AvatarFaceProps) => {
  const eyesClosed = state === 'blink' || state === 'sleeping'
  const mouthOpen =
    state === 'talking' || state === 'surprised' || state === 'greeting' || state === 'confused'

  // Con los ojos muy abiertos por la sorpresa, la mirada se queda quieta.
  const offset = state === 'surprised' ? CENTERED : gaze

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${AVATAR_SIZE} ${AVATAR_SIZE}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      data-pixel-art
      data-state={state}
      className={className}
    >
      <PixelPaths paths={BASE_PATHS} />

      {eyesClosed
        ? EYES.map((eye) => (
            <g key={`parpado-${eye.x}`}>
              <rect
                x={eye.x}
                y={eye.y}
                width={eye.width}
                height={eye.height}
                fill="var(--color-avatar-lens)"
              />
              <rect
                x={eye.x}
                y={eye.y + Math.floor(eye.height / 2)}
                width={eye.width}
                height={1}
                fill="var(--color-avatar-skin-shadow)"
              />
            </g>
          ))
        : PUPIL_ORIGINS.map((pupil) => (
            <rect
              key={`pupila-${pupil.x}`}
              x={pupil.x + offset.x}
              y={pupil.y + offset.y}
              width={PUPIL_SIZE}
              height={PUPIL_SIZE}
              fill="var(--color-avatar-pupil)"
            />
          ))}

      {mouthOpen ? (
        <rect
          x={MOUTH_OPEN.x}
          y={MOUTH_OPEN.y}
          width={MOUTH_OPEN.width}
          height={MOUTH_OPEN.height}
          fill="var(--color-avatar-mouth)"
          className={state === 'talking' ? 'avatar-mouth-talking' : undefined}
        />
      ) : null}

      {state === 'sleeping' ? (
        <g className="avatar-z" transform="translate(25 1)">
          <PixelPaths paths={Z_PATHS} />
        </g>
      ) : null}
    </svg>
  )
}

export default AvatarFace
