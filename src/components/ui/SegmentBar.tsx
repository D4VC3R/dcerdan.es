interface SegmentBarProps {
  /** Progreso de 0 a 1. */
  readonly value: number
  readonly label: string
  readonly segments?: number
}

/** Barra de progreso por bloques, como la de experiencia de un juego. */
const SegmentBar = ({ value, label, segments = 40 }: SegmentBarProps) => {
  const clamped = Math.min(1, Math.max(0, value))
  const filled = Math.round(clamped * segments)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 100)}
      className="flex grow gap-1"
    >
      {Array.from({ length: segments }, (_, index) => (
        <span
          key={index}
          data-filled={index < filled}
          className={`block h-3 grow ${index < filled ? 'bg-success' : 'bg-sunken'}`}
        />
      ))}
    </div>
  )
}

export default SegmentBar
