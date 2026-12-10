import ExperienceCard from '@/components/content/ExperienceCard'
import type { ExperienceItem } from '@/data/types'

interface ExperienceListProps {
  readonly items: readonly ExperienceItem[]
}

const ExperienceList = ({ items }: ExperienceListProps) => {
  return (
    <ul className="flex flex-col gap-12">
      {items.map((job) => (
        <li key={job.id}>
          <ExperienceCard job={job} />
        </li>
      ))}
    </ul>
  )
}

export default ExperienceList
