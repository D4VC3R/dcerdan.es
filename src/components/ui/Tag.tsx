import type { ReactNode } from 'react'

type Tone = 'default' | 'highlight'

interface TagProps {
  readonly children: ReactNode
  /** highlight: en amarillo, para el dato que más interesa, como la nota. */
  readonly tone?: Tone
}

const LOOKS: Record<Tone, string> = {
  default: 'pixel-edge-border-muted bg-bg text-text-muted',
  highlight: 'pixel-edge-ink bg-warning text-on-warning',
}

const Tag = ({ children, tone = 'default' }: TagProps) => {
  return (
    <span className={`inline-block px-3 py-2 font-pixel text-2xs pixel-border ${LOOKS[tone]}`}>
      {children}
    </span>
  )
}

export default Tag
