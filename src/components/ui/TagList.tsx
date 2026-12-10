import Tag from '@/components/ui/Tag'

interface TagListProps {
  readonly items: readonly string[]
  /** Etiquetas destacadas, que van delante del resto. */
  readonly highlights?: readonly string[]
}

const TagList = ({ items, highlights = [] }: TagListProps) => {
  return (
    <ul className="flex flex-wrap gap-3">
      {highlights.map((item) => (
        <li key={item}>
          <Tag tone="highlight">{item}</Tag>
        </li>
      ))}
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  )
}

export default TagList
