import type { ReactNode } from 'react'
import Icon from '@/components/ui/Icon'

interface DialogBoxProps {
  readonly title: string
  readonly children: ReactNode
  readonly level?: 3 | 4
  /** Enseña el triángulo de "sigue" de los diálogos de RPG. */
  readonly next?: boolean
}

/** Caja de diálogo de RPG: borde claro por fuera y una línea fina por dentro. */
const DialogBox = ({ title, children, level = 3, next = false }: DialogBoxProps) => {
  const Heading = level === 3 ? 'h3' : 'h4'

  return (
    <div className="relative bg-bg p-6 pixel-border outline-4 -outline-offset-8 outline-border pixel-edge-text sm:px-7">
      <Heading className="font-pixel text-xs leading-relaxed text-warning-text">{title}</Heading>
      <div className="mt-3 max-w-prose text-text">{children}</div>
      {next ? <Icon name="next" className="absolute right-5 bottom-4 text-accent-text" /> : null}
    </div>
  )
}

export default DialogBox
