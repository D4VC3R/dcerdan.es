interface BrowserFrameProps {
  /** Para que los botones que cambian la imagen apunten al marco con aria-controls. */
  readonly id?: string
  /** Lo que sale en la barra, como la dirección de la demo. */
  readonly label: string
  readonly image?: { readonly src: string; readonly alt: string }
  /** Texto del hueco mientras no haya imagen. */
  readonly pendingText: string
}

/** Marco de navegador para la captura de un proyecto, con un hueco tramado si aún no la hay. */
const BrowserFrame = ({ id, label, image, pendingText }: BrowserFrameProps) => {
  return (
    <figure id={id} className="flex flex-col pixel-border">
      <div className="flex h-7 items-center justify-between gap-3 bg-border-muted px-3 font-mono text-xs text-text">
        <span className="truncate">{label}</span>
        <span aria-hidden="true" className="flex shrink-0 gap-1">
          <span className="block size-2 bg-text-muted" />
          <span className="block size-2 bg-text-muted" />
        </span>
      </div>
      {image ? (
        <img
          src={image.src}
          alt={image.alt}
          width={1920}
          height={1200}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[16/10] items-center justify-center bg-sunken checker p-4">
          <span className="bg-sunken px-2 py-1 font-mono text-sm text-text-muted">
            {pendingText}
          </span>
        </div>
      )}
    </figure>
  )
}

export default BrowserFrame
