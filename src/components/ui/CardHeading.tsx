import type { ReactNode } from 'react'

type Size = 'default' | 'large'

interface CardHeadingProps {
  readonly children: ReactNode
  readonly id?: string
  readonly level?: 2 | 3 | 4
  /** large: el nombre de un proyecto en su tarjeta, con la sombra de los títulos grandes. */
  readonly size?: Size
}

const SIZES: Record<Size, string> = {
  default: 'text-base leading-normal',
  large: 'pixel-text-shadow text-2xl leading-tight uppercase sm:text-title',
}

/** Título de una tarjeta dentro de una sección. */
const CardHeading = ({ children, id, level = 3, size = 'default' }: CardHeadingProps) => {
  const Element = `h${level}` as const

  return (
    <Element id={id} className={`font-pixel wrap-break-word text-text ${SIZES[size]}`}>
      {children}
    </Element>
  )
}

export default CardHeading
