import type { ReactNode } from 'react'

type Size = 'page' | 'hero'

interface PageHeadingProps {
  readonly children: ReactNode
  /** hero: el nombre de la portada, el título más grande de la web. */
  readonly size?: Size
  readonly id?: string
}

const SIZES: Record<Size, string> = {
  page: 'text-2xl sm:text-title lg:text-page',
  hero: 'text-title sm:text-5xl lg:text-hero',
}

const PageHeading = ({ children, size = 'page', id }: PageHeadingProps) => {
  return (
    <h1
      id={id}
      className={`font-pixel leading-tight wrap-break-word text-text uppercase pixel-text-shadow ${SIZES[size]}`}
    >
      {children}
    </h1>
  )
}

export default PageHeading
