import { profile, projects, skills, type Project } from './content.ts'
import ThemeToggle from './ThemeToggle.tsx'
import './App.css'

function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <img
        className="project-image"
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
      />
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </>
  )

  // Projects without a public URL render as a plain card, not a dead link.
  return project.href ? (
    <a className="project" href={project.href}>
      {content}
    </a>
  ) : (
    <div className="project">{content}</div>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <div className="header-actions">
          <nav aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <span className="blob blob-a" aria-hidden="true" />
          <span className="blob blob-b" aria-hidden="true" />
          <span className="wave" aria-hidden="true">
            👋
          </span>
          <p className="eyebrow">
            Hi, I'm {profile.name.split(' ')[0]} · {profile.role}
          </p>
          <h1>{profile.tagline}</h1>
          <a className="button" href="#contact">
            Say hello
          </a>
        </section>

        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>
          <ul className="projects">
            {projects.map((project) => (
              <li key={project.title}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>

        <section id="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <div className="about">
            <div>
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="skills" aria-label="Skills">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <p>
            Have something in mind?{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <ul className="links">
            {profile.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </>
  )
}

export default App
