import type { ReactNode } from 'react'

interface CrtMonitorProps {
  /** Nombre de lo que enseña la pantalla, para lectores de pantalla. */
  readonly label: string
  readonly children: ReactNode
}

const VENTS = [1, 2, 3, 4, 5, 6] as const

/** Monitor de tubo: carcasa con relieve, pantalla con scanlines, piloto y peana. */
const CrtMonitor = ({ label, children }: CrtMonitorProps) => {
  return (
    <figure className="flex flex-col items-center">
      <div className="w-full bg-casing p-4 pixel-bevel pixel-border pixel-shadow-lg bevel-casing pixel-drop-casing-edge pixel-edge-casing-edge sm:p-5">
        <div className="scanlines bg-screen p-4 font-mono text-xs leading-relaxed pixel-border pixel-edge-screen-bezel sm:p-5 sm:text-sm">
          {children}
        </div>
        <div aria-hidden="true" className="mt-4 flex items-center justify-between">
          <div className="flex gap-1">
            {VENTS.map((vent) => (
              <span key={vent} className="block h-3 w-1 bg-casing-dark" />
            ))}
          </div>
          <span className="block size-2 bg-phosphor pixel-border pixel-edge-ink" />
        </div>
      </div>
      <div aria-hidden="true" className="h-5 w-24 bg-casing-dark" />
      <div
        aria-hidden="true"
        className="h-4 w-44 bg-casing pixel-bevel pixel-border bevel-casing pixel-edge-casing-edge sm:w-52"
      />
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  )
}

export default CrtMonitor
