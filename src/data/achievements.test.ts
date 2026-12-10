import { describe, expect, it } from 'vitest'
import { achievements } from '@/data/achievements'
import type { AchievementId } from '@/data/types'

// Si se añade un id a AchievementId y no aquí, o al revés, esto deja de compilar.
const ALL_IDS: Record<AchievementId, true> = {
  tourist: true,
  polyglot: true,
  reader: true,
  theme: true,
  sound: true,
  insistent: true,
  konami: true,
  contact: true,
}

describe('achievements', () => {
  it('tiene cada logro una sola vez', () => {
    const ids = achievements.map((achievement) => achievement.id)

    expect(new Set(ids).size).toBe(ids.length)
    expect([...ids].sort()).toEqual(Object.keys(ALL_IDS).sort())
  })
})
