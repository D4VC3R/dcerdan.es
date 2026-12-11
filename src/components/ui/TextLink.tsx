import type { ReactNode } from 'react'
import BaseLink from '@/components/ui/BaseLink'
import Icon from '@/components/ui/Icon'

interface TextLinkProps {
  readonly to: string
  readonly children: ReactNode
  /** forward lleva la flecha detrás; back, la flecha hacia atrás delante. */
  readonly direction?: 'forward' | 'back'
  readonly external?: boolean
}

/** Enlace de texto con flecha, para "ver más", "volver" o salir a otra web. */
const TextLink = ({ to, children, direction = 'forward', external = false }: TextLinkProps) => {
  const trailingIcon = external ? 'external' : 'arrow-right'

  return (
    <BaseLink
      to={to}
      external={external}
      className="inline-flex items-center gap-3 self-start font-semibold text-accent-text hover:text-text"
    >
      {direction === 'back' ? (
        <Icon name="arrow-left" className="shrink-0 -translate-y-px" />
      ) : null}
      <span>{children}</span>
      {direction === 'forward' ? (
        <Icon name={trailingIcon} className="shrink-0 -translate-y-px" />
      ) : null}
    </BaseLink>
  )
}

export default TextLink
