import type { SpriteName } from '@/art/sprites'
import Band from '@/components/layout/Band'
import PageHeading from '@/components/ui/PageHeading'
import Sprite from '@/components/ui/Sprite'

interface PageIntroProps {
  readonly title: string
  /** Una o dos líneas que explican la sección. El resto del contenido va en las franjas de debajo. */
  readonly intro: string
  /** Ilustración a la derecha del título, desde 640px. */
  readonly sprite?: SpriteName
}

/**
 * Franja de cabecera de una página interior: título, intro e ilustración sobre la rejilla de puntos.
 * Mide lo mismo en todas las páginas para que la navegación no dé saltos.
 */
const PageIntro = ({ title, intro, sprite }: PageIntroProps) => {
  return (
    <Band tone="bg" dots edge={false} spacing="intro">
      {/* El texto va arriba para que el título empiece a la misma altura en todas las páginas, sea
          cual sea el largo de la intro; la ilustración se centra en el alto que quede. */}
      <div className="grid items-start gap-10 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col gap-6">
          <PageHeading>{title}</PageHeading>
          {/* La intro reserva siempre el alto de sus líneas, aunque ocupe menos: en el móvil caben tres
              y desde 640px, dos. Así la franja no cambia de alto de una página a otra. */}
          <p className="min-h-[3lh] max-w-prose text-lg text-text sm:min-h-[2lh]">{intro}</p>
        </div>
        {sprite ? <Sprite name={sprite} scale={8} className="hidden self-center sm:block" /> : null}
      </div>
    </Band>
  )
}

export default PageIntro
