import type { Project } from '../content.ts'
import RippleText from '../RippleText.tsx'
import DecryptText from './DecryptText.tsx'
import { cardSizes } from './layout.ts'

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const external = !project.href.startsWith('/')
  return (
    <a
      className="project"
      href={project.href}
      target={external ? '_blank' : undefined}
    >
      <div className="project-media">
        <img
          className="project-image"
          src={project.image.src}
          srcSet={project.image.srcSet}
          sizes={cardSizes}
          alt=""
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-body">
        <h4>
          <DecryptText text={project.title} delay={(index % 3) * 300} />
        </h4>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <RippleText text={tag} />
            </li>
          ))}
        </ul>
        <span className="project-cta" aria-hidden="true">
          <RippleText text={external ? 'Visit site' : 'Open project'} />
          <span className="project-cta__arrow">{external ? '↗' : '→'}</span>
        </span>
      </div>
    </a>
  )
}
