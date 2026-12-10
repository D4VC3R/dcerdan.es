import type { ReactNode } from 'react'
import type { IconName } from '@/art/icons'
import BaseLink from '@/components/ui/BaseLink'
import Icon from '@/components/ui/Icon'

type Variant = 'primary' | 'secondary'
type Tone = 'default' | 'warning'

interface ActionLinkProps {
  readonly to: string
  readonly children: ReactNode
  readonly variant?: Variant
  /** Fondo sobre el que va el botón: sobre la franja amarilla cambian los colores. */
  readonly tone?: Tone
  readonly icon?: IconName
  readonly external?: boolean
  readonly download?: boolean
  readonly onClick?: () => void
}

const BASE =
  'pixel-border pixel-bevel pixel-shadow pixel-press inline-flex items-center justify-center gap-3 px-5 py-3.5 font-semibold'

const LOOKS: Record<Variant, Record<Tone, string>> = {
  primary: {
    default: 'bevel-accent bg-accent text-on-accent hover:bg-accent-hover',
    warning:
      'bevel-ink pixel-edge-ink pixel-drop-warning-bevel-dark bg-ink text-on-ink hover:bg-ink-bevel-light',
  },
  secondary: {
    default: 'bg-raised text-text hover:text-accent-text',
    warning:
      'bevel-warning pixel-edge-ink pixel-drop-warning-bevel-dark bg-warning text-on-warning hover:bg-warning-bevel-light',
  },
}

/** Enlace con aspecto de botón pixel, con relieve y sombra dura. */
const ActionLink = ({
  to,
  children,
  variant = 'secondary',
  tone = 'default',
  icon,
  external = false,
  download = false,
  onClick,
}: ActionLinkProps) => {
  return (
    <BaseLink
      to={to}
      external={external}
      download={download}
      onClick={onClick}
      className={`${BASE} ${LOOKS[variant][tone]}`}
    >
      <span>{children}</span>
      {icon ? <Icon name={icon} className="shrink-0" /> : null}
    </BaseLink>
  )
}

export default ActionLink
