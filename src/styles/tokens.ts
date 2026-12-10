/** Cabeceras de los bloques de theme.css: el tema oscuro, que es el de partida, y el claro. */
export const DARK_BLOCK = '@theme static'
export const LIGHT_BLOCK = ":root[data-theme='light']"

export type ColorTokens = Readonly<Record<string, string>>

const COLOR_DECLARATION = /^\s*(--color-[\w-]+)\s*:\s*(#[0-9a-f]{6})\s*;/i

/** Los colores hexadecimales de un bloque de theme.css, por nombre de variable. */
export const readColorTokens = (css: string, blockHeader: string): ColorTokens => {
  const headerAt = css.indexOf(blockHeader)
  if (headerAt === -1) {
    throw new Error(`No se encuentra el bloque "${blockHeader}" en theme.css`)
  }

  const opensAt = css.indexOf('{', headerAt)
  const closesAt = css.indexOf('}', opensAt)
  const tokens: Record<string, string> = {}

  for (const line of css.slice(opensAt + 1, closesAt).split('\n')) {
    const [, name, value] = COLOR_DECLARATION.exec(line) ?? []
    if (name && value) tokens[name] = value
  }

  return tokens
}
