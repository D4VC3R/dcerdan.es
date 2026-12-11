import { useId, type ReactNode } from 'react'
import SectionHeading from '@/components/ui/SectionHeading'

type Tone = 'bg' | 'surface' | 'warning' | 'night'
type Spacing = 'default' | 'intro' | 'compact' | 'none'

interface BandProps {
  readonly tone: Tone
  readonly children: ReactNode
  /** Título de la sección. Con él, la franja es un <section> con nombre accesible. */
  readonly title?: string
  /** Párrafo bajo el título. */
  readonly intro?: string
  /** Id del encabezado que da nombre a la franja cuando lo pinta su contenido en lugar de title. */
  readonly labelledBy?: string
  /** Borde tramado arriba, que se funde con la franja anterior. */
  readonly edge?: boolean
  /** Rejilla de puntos de fondo. */
  readonly dots?: boolean
  readonly spacing?: Spacing
  /** full: sin contenedor centrado, para imágenes que van de lado a lado. */
  readonly width?: 'content' | 'full'
  /** Ocupa el alto que sobre en la página y centra su contenido. */
  readonly fill?: boolean
  readonly id?: string
}

const TONES: Record<Tone, string> = {
  bg: 'band-bg',
  surface: 'band-surface',
  warning: 'band-warning',
  night: 'band-night',
}

// Algo más de aire abajo que arriba, porque el borde tramado de la franja siguiente se come parte.
// intro es la cabecera de una página: abajo lleva menos, porque la franja de debajo ya pone el suyo
// y la suma de los dos dejaba demasiado hueco hasta el contenido.
const SPACINGS: Record<Spacing, string> = {
  default: 'pt-12 pb-14 lg:pt-16 lg:pb-18',
  intro: 'pt-12 pb-10 lg:pt-16 lg:pb-12',
  compact: 'py-8',
  none: '',
}

/** Franja a todo el ancho de la página. Las páginas son una secuencia de franjas. */
const Band = ({
  tone,
  children,
  title,
  intro,
  labelledBy,
  edge = true,
  dots = false,
  spacing = 'default',
  width = 'content',
  fill = false,
  id,
}: BandProps) => {
  const headingId = useId()
  const nameId = title ? headingId : labelledBy
  const Element = nameId ? 'section' : 'div'
  const onWarning = tone === 'warning'

  const classes = [
    TONES[tone],
    SPACINGS[spacing],
    edge ? 'dither-edge' : '',
    dots ? 'dot-grid' : '',
    fill ? 'flex grow flex-col justify-center' : '',
  ].join(' ')

  const content = (
    <>
      {title ? (
        <div className="flex flex-col gap-4">
          <SectionHeading id={headingId} tone={onWarning ? 'warning' : 'default'}>
            {title}
          </SectionHeading>
          {intro ? (
            <p className={`max-w-prose ${onWarning ? 'text-on-warning' : 'text-text-muted'}`}>
              {intro}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </>
  )

  return (
    <Element id={id} aria-labelledby={nameId} className={classes}>
      {width === 'full' ? (
        content
      ) : (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4">{content}</div>
      )}
    </Element>
  )
}

export default Band
