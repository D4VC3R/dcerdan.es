import { describe, expect, it } from 'vitest'
import { stack } from '@/data/stack'

// Los nombres no se traducen: se ven igual en las dos versiones de la web.
// Una conjunción en español («SQL y MySQL») se colaría también en la inglesa.
const SPANISH_CONNECTORS = /\s(y|e|o|u|con|de)\s/i

describe('stack', () => {
  it('tiene cada tecnología una sola vez', () => {
    const ids = stack.map((item) => item.id)

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('usa nombres que valen en los dos idiomas', () => {
    const untranslatable = stack.filter((item) => SPANISH_CONNECTORS.test(item.name))

    expect(untranslatable.map((item) => item.name)).toEqual([])
  })
})
