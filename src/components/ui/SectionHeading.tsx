import type { ReactNode } from 'react'
import Icon from '@/components/ui/Icon'

type Tone = 'default' | 'warning'

interface SectionHeadingProps {
  readonly children: ReactNode
  readonly id?: string
  readonly level?: 2 | 3
  /** Fondo sobre el que va: sobre la franja amarilla, todo en tinta. */
  readonly tone?: Tone
}

const LOOKS: Record<Tone, { text: string; mark: string; rule: string; ruleRest: string }> = {
  default: {
    text: 'text-text',
    mark: 'text-accent',
    rule: 'bg-accent',
    ruleRest: 'bg-border-muted',
  },
  warning: {
    text: 'text-on-warning',
    mark: 'text-on-warning',
    rule: 'bg-on-warning',
    ruleRest: 'bg-warning-bevel-dark',
  },
}

/** Título de sección con el marcador delante y una regla de píxeles debajo. */
const SectionHeading = ({ children, id, level = 2, tone = 'default' }: SectionHeadingProps) => {
  const Element = level === 2 ? 'h2' : 'h3'
  const look = LOOKS[tone]

  return (
    <div className="flex flex-col gap-4">
      <Element
        id={id}
        className={`flex items-center gap-3 font-pixel text-sm leading-relaxed uppercase sm:gap-4 sm:text-xl ${look.text}`}
      >
        <Icon name="marker" className={`shrink-0 ${look.mark}`} />
        <span className="min-w-0 wrap-break-word">{children}</span>
      </Element>
      <div aria-hidden="true" className="flex gap-1">
        <span className={`block h-1 w-16 ${look.rule}`} />
        <span className={`block h-1 grow ${look.ruleRest}`} />
      </div>
    </div>
  )
}

export default SectionHeading
