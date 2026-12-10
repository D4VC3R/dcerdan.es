import { useId, useState } from 'react'
import PixelPanel from '@/components/ui/PixelPanel'
import type { StackItem } from '@/data/types'
import { useAvatar } from '@/features/avatar/context'
import { useLocale } from '@/i18n/context'

interface StackInventoryProps {
  readonly items: readonly StackItem[]
}

/** Casillas de inventario, una por tecnología, y debajo la ventana con la nota de la seleccionada. */
const StackInventory = ({ items }: StackInventoryProps) => {
  const locale = useLocale()
  const { say } = useAvatar()
  const windowId = useId()
  // Sin elegir nada todavía, la ventana enseña la primera.
  const [chosenId, setChosenId] = useState<string | null>(null)

  const selected = items.find((item) => item.id === chosenId) ?? items[0]
  if (!selected) return null

  // Solo al cambiar de casilla, para que el foco y el clic seguidos no repitan el comentario.
  const select = (item: StackItem): void => {
    if (item.id === chosenId) return
    setChosenId(item.id)
    say('stack', item.id)
  }

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {items.map((item) => {
          const isSelected = item.id === selected.id

          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                aria-controls={windowId}
                onMouseEnter={() => {
                  select(item)
                }}
                onFocus={() => {
                  select(item)
                }}
                onClick={() => {
                  select(item)
                }}
                className={`flex h-28 w-full flex-col items-center justify-center gap-3 bg-sunken px-1 pixel-border pixel-sunken sm:h-34 ${isSelected ? 'pixel-edge-accent' : 'pixel-edge-border-muted'}`}
              >
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center bg-raised font-pixel text-xs text-accent-text pixel-bevel sm:size-14 sm:text-base"
                >
                  {item.monogram}
                </span>
                <span className="text-center text-xs leading-tight font-semibold wrap-break-word text-text sm:text-sm">
                  {item.name}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div id={windowId} aria-live="polite">
        <PixelPanel tone="raised" className="flex flex-col gap-3">
          <p className="font-pixel text-xs leading-relaxed text-accent-text uppercase">
            {selected.name}
          </p>
          <p className="max-w-prose text-text">{selected.note[locale]}</p>
        </PixelPanel>
      </div>
    </div>
  )
}

export default StackInventory
