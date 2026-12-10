import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useSound } from '@/features/sound/context'
import { useT } from '@/i18n/useT'

interface BaseLinkProps {
  readonly to: string
  /** Abre en una pestaña nueva y lo avisa a los lectores de pantalla. */
  readonly external?: boolean
  /** Descarga el archivo en lugar de abrirlo. Tiene prioridad sobre external. */
  readonly download?: boolean
  readonly className: string
  readonly onClick?: () => void
  readonly children: ReactNode
}

/** Enlace interno o externo, con el sonido al pasar por encima. Lo visten ActionLink y TextLink. */
const BaseLink = ({
  to,
  external = false,
  download = false,
  className,
  onClick,
  children,
}: BaseLinkProps) => {
  const t = useT()
  const { play } = useSound()

  const onMouseEnter = (): void => {
    play('hover')
  }

  if (download) {
    return (
      <a href={to} download onClick={onClick} onMouseEnter={onMouseEnter} className={className}>
        {children}
      </a>
    )
  }

  if (external) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        className={className}
      >
        {children}
        <span className="sr-only">{t('a11y.newTab')}</span>
      </a>
    )
  }

  return (
    <Link to={to} onClick={onClick} onMouseEnter={onMouseEnter} className={className}>
      {children}
    </Link>
  )
}

export default BaseLink
