import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Calcula el hash CSP del script en línea de dist/index.html, el que fija el tema.
// Hay que volver a ejecutarlo cada vez que ese script cambie.
const html = readFileSync(resolve(process.cwd(), 'dist/index.html'), 'utf8')

// Los bloques application/ld+json no se ejecutan, así que no necesitan hash.
const isExecutable = (attributes: string): boolean => {
  const type = /\btype\s*=\s*["']([^"']+)["']/.exec(attributes)?.[1]
  return !type || type === 'module' || type.includes('javascript')
}

const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
  .filter((match) => isExecutable(match[1] ?? ''))
  .map((match) => match[2] ?? '')
  .filter((code) => code.trim().length > 0)

if (inlineScripts.length === 0) {
  console.log("No hay scripts en línea: script-src puede quedarse en 'self'.")
} else {
  for (const code of inlineScripts) {
    const digest = createHash('sha256').update(code, 'utf8').digest('base64')
    const preview = code.trim().split('\n')[0]?.slice(0, 60) ?? ''
    console.log(`'sha256-${digest}'   <- ${preview}...`)
  }
}
