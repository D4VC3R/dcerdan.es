import { useCallback, useState } from 'react'
import { readStorage, writeStorage, type StorageKey } from '@/lib/storage'

/** Un sí/no que se recuerda entre visitas, guardado como onValue u offValue. */
export const useStoredFlag = (
  key: StorageKey,
  onValue: string,
  offValue: string,
): readonly [boolean, (next: boolean) => void] => {
  const [flag, setFlag] = useState(() => readStorage(key) === onValue)

  const update = useCallback(
    (next: boolean) => {
      writeStorage(key, next ? onValue : offValue)
      setFlag(next)
    },
    [key, onValue, offValue],
  )

  return [flag, update]
}
