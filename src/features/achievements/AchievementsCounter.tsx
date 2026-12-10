import { useId } from 'react'
import Sprite from '@/components/ui/Sprite'
import { achievements } from '@/data/achievements'
import { useAchievements } from '@/features/achievements/context'
import { useSound } from '@/features/sound/context'
import { useDisclosure } from '@/hooks/useDisclosure'
import { useLocale } from '@/i18n/context'
import { useT } from '@/i18n/useT'

/**
 * Contador de logros del pie. Abre hacia arriba la lista de todos. De los pendientes se ve la
 * pista pero no el título, salvo los secretos, que no enseñan nada hasta conseguirlos.
 */
const AchievementsCounter = () => {
  const locale = useLocale()
  const t = useT()
  const { unlocked } = useAchievements()
  const { play } = useSound()
  const { isOpen, toggle, triggerRef } = useDisclosure()
  const panelId = useId()

  return (
    <div className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={toggle}
        onMouseEnter={() => {
          play('hover')
        }}
        className="flex pixel-press items-center gap-2 bg-raised px-3 py-2 font-pixel text-2xs text-text pixel-border pixel-edge-border-muted hover:text-accent-text"
      >
        <Sprite name="trophy" scale={1} className="shrink-0" />
        <span>
          {t('achievements.counter', { unlocked: unlocked.size, total: achievements.length })}
        </span>
      </button>

      {isOpen ? (
        <div
          id={panelId}
          className="absolute bottom-full left-0 z-30 mb-6 flex w-[calc(100vw-2rem)] max-w-xl flex-col gap-5 bg-surface p-5 pixel-border pixel-shadow-lg pixel-drop-ink"
        >
          <p className="font-pixel text-xs text-text uppercase">{t('achievements.title')}</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
            {achievements.map((achievement) => {
              const isUnlocked = unlocked.has(achievement.id)

              return (
                <li key={achievement.id} className="flex flex-col items-center gap-2 text-center">
                  <span
                    aria-hidden="true"
                    className={`flex size-16 items-center justify-center pixel-border ${isUnlocked ? 'bg-raised pixel-bevel pixel-edge-warning' : 'bg-sunken font-pixel text-base text-text-muted pixel-sunken pixel-edge-border-muted'}`}
                  >
                    {isUnlocked ? <Sprite name="trophy" scale={3} /> : '?'}
                  </span>
                  {isUnlocked ? (
                    <>
                      <strong className="text-sm font-semibold text-text">
                        {achievement.title[locale]}
                      </strong>
                      <span className="text-xs text-text-muted">{achievement.hint[locale]}</span>
                    </>
                  ) : (
                    <>
                      <strong aria-hidden="true" className="text-sm font-semibold text-text-muted">
                        ???
                      </strong>
                      <span className="text-xs text-text-muted">
                        {/* El «???» no se lee: sin esto, la pista sonaría como un logro conseguido. */}
                        <span className="sr-only">{t('achievements.locked')}: </span>
                        {achievement.secret ? t('achievements.secret') : achievement.hint[locale]}
                      </span>
                    </>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export default AchievementsCounter
