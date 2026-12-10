import ProjectCard from '@/components/content/ProjectCard'
import type { Project } from '@/data/types'

interface ProjectListProps {
  readonly projects: readonly Project[]
}

const ProjectList = ({ projects }: ProjectListProps) => {
  return (
    <ul className="flex flex-col gap-10">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  )
}

export default ProjectList
