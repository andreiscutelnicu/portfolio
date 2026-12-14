import { projects } from '../content.ts'
import GlitchCharacters from '../GlitchCharacters.tsx'
import ClientWork from './ClientWork.tsx'
import LabStrip from './LabStrip.tsx'
import ProjectCard from './ProjectCard.tsx'
import SectionHeading from './SectionHeading.tsx'
import { revealAt } from './layout.ts'

export default function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title">
      <SectionHeading index="01" id="work-title">
        Selected work
      </SectionHeading>
      <div className="project-groups">
        <section
          className="project-group"
          aria-labelledby="personal-projects-title"
        >
          <h3 className="project-group__title" id="personal-projects-title">
            <GlitchCharacters text="Self-directed" />
          </h3>
          <ul className="projects">
            {projects.map((project, index) => (
              <li
                key={project.title}
                data-reveal="card"
                style={revealAt(index % 3)}
              >
                <ProjectCard project={project} index={index} />
              </li>
            ))}
          </ul>
          <LabStrip />
        </section>
        <section
          className="project-group"
          aria-labelledby="client-work-title"
        >
          <h3 className="project-group__title" id="client-work-title">
            <GlitchCharacters text="Client work" />
          </h3>
          <ClientWork />
        </section>
      </div>
    </section>
  )
}
