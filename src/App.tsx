import { useEffect, type ReactNode } from 'react'
import { profile, projects, skills, type Project } from './content.ts'
import GlitchCharacters from './GlitchCharacters.tsx'
import GlitchHover from './GlitchHover.tsx'
import ThemeToggle from './ThemeToggle.tsx'
import { useInView } from './useInView.ts'
import './App.css'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const content = (
    <>
      <span className="project-shimmer" aria-hidden="true" />
      <div className="project-media">
        <img
          className="project-image"
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-body">
        <h3>
          <GlitchCharacters text={project.title} delay={(index % 3) * 300} />
        </h3>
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

function SectionHeading({
  index,
  id,
  children,
}: {
  index: string
  id: string
  children: string
}) {
  return (
    <div className="section-head">
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
      <h2 id={id}>
        <GlitchCharacters text={children} />
      </h2>
    </div>
  )
}

function ScrollSection({
  id,
  labelledBy,
  children,
}: {
  id: string
  labelledBy: string
  children: ReactNode
}) {
  const { ref, inView } = useInView<HTMLElement>(0.3)

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-section${inView ? ' is-visible' : ''}`}
    >
      {children}
    </section>
  )
}

// Decorative duplicate of the skills list, so hidden from assistive tech.
// The list is rendered twice so the CSS scroll can loop seamlessly.
function Ticker({ items }: { items: string[] }) {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

function App() {
  // Tracks the pointer for the page-wide cursor glow (see body::before in
  // index.css). clientX/clientY are viewport-relative, and the glow is
  // position: fixed, so this never needs to recalculate on scroll -- both
  // already live in the same coordinate space. Plain style writes, no rAF
  // loop, so nothing animates while the pointer is still.
  useEffect(() => {
    const handleMouseMove = (event: globalThis.MouseEvent) => {
      document.documentElement.style.setProperty(
        '--cursor-x',
        `${event.clientX}px`,
      )
      document.documentElement.style.setProperty(
        '--cursor-y',
        `${event.clientY}px`,
      )
      const horizontal = event.clientX / Math.max(window.innerWidth, 1) - 0.5
      const vertical = event.clientY / Math.max(window.innerHeight, 1) - 0.5
      document.documentElement.style.setProperty(
        '--grid-tilt-x',
        `${vertical * -3}deg`,
      )
      document.documentElement.style.setProperty(
        '--grid-tilt-y',
        `${horizontal * 3}deg`,
      )
      document.documentElement.style.setProperty(
        '--grid-shear',
        `${horizontal * -4}deg`,
      )
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <div className="header-actions">
          <nav aria-label="Primary">
            <a href="#work">
              <GlitchHover text="Work" />
            </a>
            <a href="#about">
              <GlitchHover text="About" />
            </a>
            <a href="#contact">
              <GlitchHover text="Contact" />
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-tags">
            <span className="chip">{profile.role}</span>
            <span className="status">
              <span className="status-dot" aria-hidden="true" />
              Open to work
            </span>
          </div>
          <h1>
            <GlitchCharacters text={profile.tagline} />
          </h1>
          <div className="hero-actions">
            <a className="button" href="#contact">
              Say hello
            </a>
            <a className="link-arrow" href="#work">
              <GlitchHover text="View work" /> <span aria-hidden="true">↓</span>
            </a>
          </div>
          <dl className="stats">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Ticker items={skills} />

        <ScrollSection id="work" labelledBy="work-title">
          <SectionHeading index="01" id="work-title">
            Selected work
          </SectionHeading>
          <ul className="projects">
            {projects.map((project, index) => (
              <li key={project.title}>
                <ProjectCard project={project} index={index} />
              </li>
            ))}
          </ul>
        </ScrollSection>

        <ScrollSection id="about" labelledBy="about-title">
          <SectionHeading index="02" id="about-title">
            About
          </SectionHeading>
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
        </ScrollSection>

        <ScrollSection id="contact" labelledBy="contact-title">
          <SectionHeading index="03" id="contact-title">
            Contact
          </SectionHeading>
          <p className="contact-lead">Have something in mind?</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ul className="links">
            {profile.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} rel="noreferrer">
                  <GlitchHover text={link.label} />
                </a>
              </li>
            ))}
          </ul>
        </ScrollSection>
      </main>

      <footer className="site-footer">
        <div className="hazard" aria-hidden="true" />
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <span className="barcode" aria-hidden="true" />
        </div>
      </footer>
    </>
  )
}

export default App
