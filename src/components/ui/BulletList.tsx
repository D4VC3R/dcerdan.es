interface BulletListProps {
  readonly items: readonly string[]
}

/** Lista de detalles secundarios con viñetas cuadradas de 8px. */
const BulletList = ({ items }: BulletListProps) => {
  return (
    <ul className="flex flex-col gap-2 text-text-muted">
      {items.map((item) => (
        <li key={item} className="flex max-w-prose items-start gap-3">
          <span aria-hidden="true" className="mt-2.5 block size-2 shrink-0 bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default BulletList
