import { describe, expect, it } from 'vitest'
import { dialogForPath } from '@/features/avatar/triggers'

describe('dialogForPath', () => {
  it('comenta la sección a la que se llega, en cualquier idioma', () => {
    expect(dialogForPath('/es')).toEqual({ trigger: 'section', targetId: 'home' })
    expect(dialogForPath('/es/sobre-mi')).toEqual({ trigger: 'section', targetId: 'about' })
    expect(dialogForPath('/en/about')).toEqual({ trigger: 'section', targetId: 'about' })
  })

  it('usa el disparador propio de contacto', () => {
    expect(dialogForPath('/es/contacto')).toEqual({ trigger: 'contact' })
  })

  it('en la ficha de un proyecto comenta ese proyecto', () => {
    expect(dialogForPath('/en/projects/kudos')).toEqual({ trigger: 'project', targetId: 'kudos' })
  })

  it('se calla en las direcciones que no existen', () => {
    expect(dialogForPath('/es/inventada')).toBeNull()
    expect(dialogForPath('/fr')).toBeNull()
  })
})
