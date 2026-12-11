import { useId, useState } from 'react'
import PixelPanel from '@/components/ui/PixelPanel'
import type { StackItem } from '@/data/types'
import { useAvatar } from '@/features/avatar/context'
import { useLocale } from '@/i18n/context'
import type { Locale } from '@/i18n/locales'

interface StackInventoryProps {
  readonly items: readonly StackItem[]
}

interface StackNoteProps {
  readonly item: StackItem
  readonly locale: Locale
}

/** El nombre y la nota de una tecnología, a todo el ancho de la ventana. */
const StackNote = ({ item, locale }: StackNoteProps) => {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-pixel text-xs leading-relaxed text-accent-text uppercase">{item.name}</p>
      <p className="text-text">{item.note[locale]}</p>
    </div>
  )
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

      {/* Con ratón, todas las notas se apilan en la misma celda, invisibles salvo la elegida: la
          ventana mide lo que la más larga del grupo y no cambia de alto al pasar por las casillas.
          En pantallas táctiles la nota solo cambia al tocar, y ese cambio no es un salto inesperado,
          así que la ventana mide lo que su nota y no deja hueco. Las invisibles no cuentan para el
          lector de pantalla, que solo lee la región viva. */}
      <PixelPanel tone="raised" className="grid">
        {items.map((item) => (
          <div
            key={item.id}
            aria-hidden="true"
            className="invisible col-start-1 row-start-1 hidden [@media(hover:hover)]:block"
          >
            <StackNote item={item} locale={locale} />
          </div>
        ))}
        <div id={windowId} aria-live="polite" className="col-start-1 row-start-1">
          <StackNote item={selected} locale={locale} />
        </div>
      </PixelPanel>
    </div>
  )
}

export default StackInventory
