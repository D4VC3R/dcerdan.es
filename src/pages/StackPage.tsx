import StackInventory from '@/components/content/StackInventory'
import Band from '@/components/layout/Band'
import PageIntro from '@/components/layout/PageIntro'
import PageMeta from '@/components/layout/PageMeta'
import { STACK_LEVELS, stackByLevel } from '@/data/stack'
import { useT } from '@/i18n/useT'

const StackPage = () => {
  const t = useT()

  return (
    <>
      <PageMeta title={t('page.stack.title')} description={t('meta.stack.description')} />
      <PageIntro title={t('page.stack.title')} intro={t('stack.intro')} sprite="monitor" />

      {STACK_LEVELS.map((level, index) => {
        const items = stackByLevel(level)
        if (items.length === 0) return null

        // Las franjas se alternan para que cada nivel se vea separado del siguiente.
        return (
          <Band key={level} tone={index % 2 === 0 ? 'surface' : 'bg'} title={t(`stack.${level}`)}>
            <StackInventory items={items} />
          </Band>
        )
      })}
    </>
  )
}

export default StackPage
