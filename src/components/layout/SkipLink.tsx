import { useT } from '@/i18n/useT'

interface SkipLinkProps {
  readonly targetId: string
}

const SkipLink = ({ targetId }: SkipLinkProps) => {
  const t = useT()

  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-surface focus:px-4 focus:py-3 focus:font-pixel focus:text-xs focus:text-text"
    >
      {t('a11y.skipToContent')}
    </a>
  )
}

export default SkipLink
