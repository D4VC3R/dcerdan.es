// @vitest-environment jsdom
// Necesita el localStorage del navegador.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { readStorage, STORAGE_KEYS, writeStorage } from '@/lib/storage'

beforeEach(() => {
  localStorage.clear()
})

describe('storage', () => {
  it('guarda y lee cada preferencia bajo su clave', () => {
    writeStorage('sound', 'on')

    expect(localStorage.getItem(STORAGE_KEYS.sound)).toBe('on')
    expect(readStorage('sound')).toBe('on')
  })

  it('devuelve null si la preferencia no se ha guardado nunca', () => {
    expect(readStorage('theme')).toBeNull()
  })

  it('no rompe la web si el navegador bloquea el almacenamiento', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('SecurityError')
    })

    expect(readStorage('locale')).toBeNull()
    expect(() => {
      writeStorage('locale', 'en')
    }).not.toThrow()
  })
})
