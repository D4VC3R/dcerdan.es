import PixelPaths from '@/components/ui/PixelPaths'
import { useTypewriter } from '@/features/avatar/useTypewriter'
import { pixelsToPaths } from '@/lib/pixels'

/** Cola del bocadillo, apuntando al avatar. */
const TAIL_PATHS = pixelsToPaths(['ssssss', 'bssssb', '.bssb.', '..bb..'], {
  s: 'var(--color-surface)',
  b: 'var(--color-border)',
})

interface SpeechBubbleProps {
  readonly text: string
  readonly animated: boolean
  readonly onDismiss: () => void
}

/** El texto se anuncia desde la región aria-live del proveedor, no desde aquí. */
const SpeechBubble = ({ text, animated, onDismiss }: SpeechBubbleProps) => {
  const visible = useTypewriter(text, animated)

  return (
    <div className="relative mr-2 mb-4 w-56 sm:w-64">
      <div
        onClick={onDismiss}
        aria-hidden="true"
        className="cursor-pointer bg-surface p-4 text-sm leading-relaxed text-text pixel-border"
      >
        {visible}
      </div>

      <svg
        viewBox="0 0 6 4"
        width={24}
        height={16}
        aria-hidden="true"
        focusable="false"
        shapeRendering="crispEdges"
        className="absolute right-6 -bottom-4"
      >
        <PixelPaths paths={TAIL_PATHS} />
      </svg>
    </div>
  )
}

export default SpeechBubble
