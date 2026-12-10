// 'dc-theme' se lee también en el script en línea de index.html.
export const STORAGE_KEYS = {
  locale: 'dc-locale',
  theme: 'dc-theme',
  sound: 'dc-sound',
  avatar: 'dc-avatar',
  // Array JSON con los ids de los logros conseguidos.
  achievements: 'dc-achievements',
} as const

export type StorageKey = keyof typeof STORAGE_KEYS

export const readStorage = (key: StorageKey): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEYS[key])
  } catch {
    return null
  }
}

export const writeStorage = (key: StorageKey, value: string): void => {
  try {
    localStorage.setItem(STORAGE_KEYS[key], value)
  } catch {
    // Sin almacenamiento disponible, la preferencia no se recuerda.
  }
}
