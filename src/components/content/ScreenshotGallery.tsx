import { useId, useState } from 'react'
import BrowserFrame from '@/components/ui/BrowserFrame'
import type { Screenshot } from '@/data/types'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

interface ScreenshotGalleryProps {
  /** Nombre del proyecto, para nombrar la lista de miniaturas. */
  readonly name: string
  /** Lo que sale en la barra del marco, como la dirección de la demo. */
  readonly label: string
  readonly screenshots: readonly Screenshot[]
}

/** Empieza a descargar una captura antes de elegirla, para que cambie sin esperar. */
const preload = (src: string): void => {
  const image = new Image()
  image.src = src
}

/**
 * La captura grande en el marco de navegador y, debajo, una miniatura por captura. Elegir una la pone
 * en el marco. No pasa sola: con todo a la vista, quien la mira decide qué ver.
 */
const ScreenshotGallery = ({ name, label, screenshots }: ScreenshotGalleryProps) => {
  const locale = useLocale()
  const t = useT()
  const frameId = useId()
  const [index, setIndex] = useState(0)

  const current = screenshots[index]

  return (
    // Desde lg ocupa el alto de la columna de al lado: las miniaturas bajan hasta el final y el
    // separador se centra en el hueco que queda entre ellas y la captura grande.
    <div className="flex flex-col gap-4 lg:h-full lg:gap-0">
      <BrowserFrame
        id={frameId}
        label={label}
        image={current ? { src: current.src, alt: current.alt[locale] } : undefined}
        pendingText={t('project.shotPending')}
      />

      {screenshots.length > 1 ? (
        <div aria-hidden="true" className="hidden grow items-center py-3 lg:flex">
          <div className="h-5 w-full cartridge-stripes" />
        </div>
      ) : null}

      {screenshots.length > 1 ? (
        <ul aria-label={t('project.gallery', { name })} className="grid grid-cols-4 gap-3">
          {screenshots.map((shot, position) => {
            const isCurrent = position === index

            return (
              <li key={shot.src}>
                <button
                  type="button"
                  aria-pressed={isCurrent}
                  aria-controls={frameId}
                  aria-label={t('project.shot', {
                    n: position + 1,
                    total: screenshots.length,
                    label: shot.label[locale],
                  })}
                  onPointerEnter={() => {
                    preload(shot.src)
                  }}
                  onFocus={() => {
                    preload(shot.src)
                  }}
                  onClick={() => {
                    setIndex(position)
                  }}
                  className={`block w-full touch-manipulation pixel-border ${isCurrent ? 'pixel-edge-accent' : 'opacity-75 pixel-edge-border-muted hover:opacity-100'}`}
                >
                  <img
                    src={shot.thumb}
                    alt=""
                    width={320}
                    height={200}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[16/10] w-full object-cover"
                  />
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

export default ScreenshotGallery
