import type { ReactNode } from 'react'
import type { SpriteName } from '@/art/sprites'
import Band from '@/components/layout/Band'
import PageHeading from '@/components/ui/PageHeading'
import Sprite from '@/components/ui/Sprite'

interface PageIntroProps {
  readonly title: string
  readonly intro?: string
  /** Ilustración a la derecha del título, desde 640px. */
  readonly sprite?: SpriteName
  /** Lo que va bajo la intro: más párrafos, un botón... */
  readonly children?: ReactNode
}

/** Franja de cabecera de una página interior: título, intro e ilustración sobre la rejilla de puntos. */
const PageIntro = ({ title, intro, sprite, children }: PageIntroProps) => {
  return (
    <Band tone="bg" dots edge={false}>
      {/* El texto va arriba para que el título empiece a la misma altura en todas las páginas, sea
          cual sea el largo de la intro; la ilustración se centra en el alto que quede. */}
      <div className="grid items-start gap-10 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col gap-6">
          <PageHeading>{title}</PageHeading>
          {intro ? <p className="max-w-prose text-lg text-text">{intro}</p> : null}
          {children}
        </div>
        {sprite ? <Sprite name={sprite} scale={8} className="hidden self-center sm:block" /> : null}
      </div>
    </Band>
  )
}

export default PageIntro
