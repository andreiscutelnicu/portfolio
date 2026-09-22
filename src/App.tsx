import { useRef, type MouseEvent, type ReactNode } from 'react'
import { profile, projects, skills, type Project } from './content.ts'
import ScrambleText from './ScrambleText.tsx'
import ThemeToggle from './ThemeToggle.tsx'
import { useInView } from './useInView.ts'
import { usePrefersReducedMotion } from './usePrefersReducedMotion.ts'
import './App.css'

// Fades content up once it scrolls into view. This used to be done with the
// native `animation-timeline: view()`, which turned out to make whole
// project cards get stuck invisible (opacity from the "entry" keyframe
// never resolving) for some grid columns in real testing -- a rough edge
// in a still-new browser feature. IntersectionObserver is slower to wire
// up but has no such surprises.
function Reveal({ children }: { children: ReactNode }) {
  const reduceMotion = usePrefersReducedMotion()
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const visible = reduceMotion || inView
  return (
    <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
      {children}
    </div>
  )
}

function RevealLi({ children }: { children: ReactNode }) {
  const reduceMotion = usePrefersReducedMotion()
  const { ref, inView } = useInView<HTMLLIElement>(0.15)
  const visible = reduceMotion || inView
  return (
    <li ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
      {children}
    </li>
  )
}

// A short hover burst that RGB-splits the text into a glitch, on top of
// whatever text is really there. Purely decorative: the pseudo-elements
// that render the split copies read from data-text and are never exposed
// to assistive tech, so the real, visible text carries accessibility as
// normal.
function Glitch({ text }: { text: string }) {
  return (
    <span className="glitch" data-text={text}>
      {text}
    </span>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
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
        {/* Reticle brackets: the index tab already marks the top-left
            corner, so these three complete the HUD targeting frame. */}
        <span className="reticle-corner tr" aria-hidden="true" />
        <span className="reticle-corner bl" aria-hidden="true" />
        <span className="reticle-corner br" aria-hidden="true" />
      </div>
      <div className="project-body">
        <h3>
          <ScrambleText text={project.title} />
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
  const reduceMotion = usePrefersReducedMotion()
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const visible = reduceMotion || inView
  return (
    <div
      ref={ref}
      className={`section-head reveal${visible ? ' is-visible' : ''}`}
    >
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
      <h2 id={id}>
        <ScrambleText text={children} />
      </h2>
    </div>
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
  const heroRef = useRef<HTMLElement>(null)

  // Tracks the pointer for the hero's cursor-following spotlight. Plain
  // style writes, no rAF loop: this only runs on actual mousemove events,
  // so there is nothing animating while the pointer is still.
  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    heroRef.current?.style.setProperty('--x', `${event.clientX - rect.left}px`)
    heroRef.current?.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <>
      <div className="scanline-overlay" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <div className="header-actions">
          <nav aria-label="Primary">
            <a href="#work">
              <Glitch text="Work" />
            </a>
            <a href="#about">
              <Glitch text="About" />
            </a>
            <a href="#contact">
              <Glitch text="Contact" />
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section
          className="hero"
          ref={heroRef}
          onMouseMove={handleHeroMouseMove}
        >
          <div className="hero-tags">
            <span className="chip">{profile.role}</span>
            <span className="status">
              <span className="status-dot" aria-hidden="true" />
              Open to work
            </span>
          </div>
          <h1>
            <ScrambleText text={profile.tagline} />
          </h1>
          <div className="hero-actions">
            <a className="button" href="#contact">
              Say hello
            </a>
            <a className="link-arrow" href="#work">
              <Glitch text="View work" /> <span aria-hidden="true">↓</span>
            </a>
          </div>
          <dl className="stats">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  <ScrambleText text={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <Ticker items={skills} />

        <section id="work" aria-labelledby="work-title">
          <SectionHeading index="01" id="work-title">
            Selected work
          </SectionHeading>
          <ul className="projects">
            {projects.map((project) => (
              <RevealLi key={project.title}>
                <ProjectCard project={project} />
              </RevealLi>
            ))}
          </ul>
        </section>

        <section id="about" aria-labelledby="about-title">
          <SectionHeading index="02" id="about-title">
            About
          </SectionHeading>
          <div className="about">
            <Reveal>
              <div>
                {profile.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <ul className="skills" aria-label="Skills">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <SectionHeading index="03" id="contact-title">
            Contact
          </SectionHeading>
          <Reveal>
            <p className="contact-lead">Have something in mind?</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <ul className="links">
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} rel="noreferrer">
                    <Glitch text={link.label} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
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
