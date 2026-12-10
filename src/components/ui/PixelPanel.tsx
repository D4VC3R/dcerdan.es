import type { FocusEventHandler, MouseEventHandler, ReactNode } from 'react'

type Tone = 'surface' | 'raised'

interface PixelPanelProps {
  readonly children: ReactNode
  readonly as?: 'div' | 'article' | 'section' | 'aside' | 'li'
  /** raised: con relieve y sombra dura, para lo que se puede tocar o destaca. */
  readonly tone?: Tone
  /** Título incrustado en el borde de arriba, como una pestaña. */
  readonly tab?: ReactNode
  /** Sube 4px al pasar el ratón o al tener el foco dentro. */
  readonly lift?: boolean
  /** Id del encabezado que da nombre al panel. */
  readonly labelledBy?: string
  readonly onMouseEnter?: MouseEventHandler
  readonly onFocus?: FocusEventHandler
  /** Solo para la maquetación interna: flex, grid, gap. */
  readonly className?: string
}

const LOOKS: Record<Tone, string> = {
  surface: 'pixel-border bg-surface',
  raised: 'pixel-border pixel-bevel pixel-shadow-lg bg-raised',
}

const PixelPanel = ({
  as: Element = 'div',
  tone = 'surface',
  tab,
  lift = false,
  labelledBy,
  onMouseEnter,
  onFocus,
  className = '',
  children,
}: PixelPanelProps) => {
  const classes = [
    LOOKS[tone],
    'p-6',
    tab ? 'relative pt-10' : '',
    lift ? 'pixel-lift' : '',
    className,
  ].join(' ')

  return (
    <Element
      aria-labelledby={labelledBy}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
      className={classes}
    >
      {tab ? (
        <div className="absolute -top-3.5 left-5 bg-bg px-3 py-1 font-pixel text-2xs text-accent-text uppercase pixel-border">
          {tab}
        </div>
      ) : null}
      {children}
    </Element>
  )
}

export default PixelPanel
