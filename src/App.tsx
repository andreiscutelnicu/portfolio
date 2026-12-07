import { lazy, Suspense, useEffect, useRef, type ReactNode } from 'react'
import { profile, projects, skills, type Project } from './content.ts'
import GlitchCharacters from './GlitchCharacters.tsx'
import GlitchHover from './GlitchHover.tsx'
import RippleText from './RippleText.tsx'
import ThemeToggle from './ThemeToggle.tsx'
import { useInView } from './useInView.ts'
import './App.css'

/* Standalone pages are split into their own chunks, so each route only
   downloads its own code. While a chunk loads, the screen holds that page's
   background colour rather than flashing the portfolio's. */
const standalonePages = {
  '/lab': { Page: lazy(() => import('./lab/LabPage.tsx')), background: '#fefaf0' },
  '/aden': { Page: lazy(() => import('./aden/AdenPage.tsx')), background: '#d7d0bf' },
  '/redline': { Page: lazy(() => import('./redline/RedlinePage.tsx')), background: '#090a0c' },
}

const projectGroups = [
  {
    id: 'personal-projects',
    title: 'Personal projects',
    projects: projects.filter((project) => project.category === 'personal'),
  },
  {
    id: 'client-work',
    title: 'Client work',
    projects: projects.filter((project) => project.category === 'client'),
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const content = (
    <>
      <span className="project-shimmer" aria-hidden="true" />
      <div className="project-media">
        <img
          className="project-image"
          src={project.image}
          alt={`Project preview for ${project.title}`}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-body">
        <h4>
          <GlitchCharacters text={project.title} delay={(index % 3) * 300} />
        </h4>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <RippleText text={tag} />
            </li>
          ))}
        </ul>
      </div>
    </>
  )

  // Projects without a public URL render as a plain card, not a dead link.
  return project.href ? (
    <a
      className="project"
      href={project.href}
      target={project.href.startsWith('/') ? undefined : '_blank'}
    >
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
  const { ref, inView } = useInView<HTMLElement>(0)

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

function GridWarp() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const page = canvas?.closest<HTMLElement>('.portfolio-page')
    if (!canvas || !context || !page) return

    const pointer = { x: 0, y: 0, active: false }
    const spacing = 48
    const radius = 230
    let frame = 0

    const warp = (x: number, y: number) => {
      if (!pointer.active) return { x, y }
      const offsetX = x - pointer.x
      const offsetY = y - pointer.y
      const distance = Math.hypot(offsetX, offsetY)
      const influence = Math.exp(-(distance * distance) / (2 * radius ** 2))
      const factor = 1 - influence * 0.28
      return {
        x: pointer.x + offsetX * factor,
        y: pointer.y + offsetY * factor,
      }
    }

    const draw = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const styles = getComputedStyle(page)
      const color = styles.getPropertyValue('--grid-line').trim()
      const alpha = Number.parseFloat(
        styles.getPropertyValue('--grid-alpha').trim(),
      )
      context.globalAlpha = 1
      context.clearRect(0, 0, width, height)
      context.strokeStyle = color
      context.globalAlpha = Number.isFinite(alpha) ? alpha : 0.04
      context.lineWidth = 1

      for (let x = -spacing; x <= width + spacing; x += spacing) {
        context.beginPath()
        for (let y = -spacing; y <= height + spacing; y += 12) {
          const point = warp(x, y)
          if (y === -spacing) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        }
        context.stroke()
      }

      for (let y = -spacing; y <= height + spacing; y += spacing) {
        context.beginPath()
        for (let x = -spacing; x <= width + spacing; x += 12) {
          const point = warp(x, y)
          if (x === -spacing) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        }
        context.stroke()
      }
    }

    const requestDraw = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        draw()
      })
    }

    const themeObserver = new MutationObserver(requestDraw)
    themeObserver.observe(page, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    const handleMouseMove = (event: globalThis.MouseEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
      requestDraw()
    }

    const handleResize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * pixelRatio
      canvas.height = window.innerHeight * pixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      draw()
    }

    handleResize()
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      themeObserver.disconnect()
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="grid-warp" aria-hidden="true" />
}

function PortfolioPage() {
  // Tracks the pointer for the page-wide cursor glow (see .portfolio-page::before in
  // index.css). clientX/clientY are viewport-relative, and the glow is
  // position: fixed, so this never needs to recalculate on scroll -- both
  // already live in the same coordinate space. Plain style writes, no rAF
  // loop, so nothing animates while the pointer is still.
  useEffect(() => {
    const handleMouseMove = (event: globalThis.MouseEvent) => {
      const page = document.querySelector<HTMLElement>('.portfolio-page')
      if (!page) return
      page.style.setProperty('--cursor-x', `${event.clientX}px`)
      page.style.setProperty('--cursor-y', `${event.clientY}px`)
      const horizontal = event.clientX / Math.max(window.innerWidth, 1) - 0.5
      const vertical = event.clientY / Math.max(window.innerHeight, 1) - 0.5
      page.style.setProperty('--grid-tilt-x', `${vertical * -3}deg`)
      page.style.setProperty('--grid-tilt-y', `${horizontal * 3}deg`)
      page.style.setProperty('--grid-shear', `${horizontal * -4}deg`)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="portfolio-page">
      <GridWarp />
      <header className="site-header">
        <a className="brand" href="#top">
          <RippleText text={profile.name} />
        </a>
        <div className="header-actions">
          <nav aria-label="Primary">
            <a href="#work" aria-label="Work">
              <GlitchHover text="Work" />
            </a>
            <a href="#about" aria-label="About">
              <GlitchHover text="About" />
            </a>
            <a href="#contact" aria-label="Contact">
              <GlitchHover text="Contact" />
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-tags">
            <span className="chip">
              <RippleText text={profile.role} />
            </span>
            <span className="status">
              <span className="status-dot" aria-hidden="true" />
              <RippleText text="Open to work" />
            </span>
          </div>
          <h1>
            <span className="hero-title-layout" aria-hidden="true">
              {profile.tagline}
            </span>
            <GlitchCharacters
              className="hero-title-glitch"
              text={profile.tagline}
            />
          </h1>
          <div className="hero-actions">
            <a className="button" href="#contact">
              <RippleText text="Say hello" />
            </a>
            <a className="link-arrow" href="#work" aria-label="View work">
              <GlitchHover text="View work" /> <span aria-hidden="true">↓</span>
            </a>
          </div>
          <dl className="stats">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <dt>
                  <RippleText text={stat.label} />
                </dt>
                <dd>
                  <RippleText text={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <Ticker items={skills} />

        <ScrollSection id="work" labelledBy="work-title">
          <SectionHeading index="01" id="work-title">
            Selected work
          </SectionHeading>
          <div className="project-groups">
            {projectGroups.map(({ id, title, projects: groupProjects }) => (
              <section
                className="project-group"
                aria-labelledby={`${id}-title`}
                key={id}
              >
                <h3 className="project-group__title" id={`${id}-title`}>
                  {title}
                </h3>
                <ul className="projects">
                  {groupProjects.map((project, index) => (
                    <li key={project.title}>
                      <ProjectCard project={project} index={index} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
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
                <li key={skill}>
                  <RippleText text={skill} />
                </li>
              ))}
            </ul>
          </div>
        </ScrollSection>

        <ScrollSection id="contact" labelledBy="contact-title">
          <SectionHeading index="03" id="contact-title">
            Contact
          </SectionHeading>
          <p className="contact-lead">
            <RippleText text="Have something in mind?" />
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ul className="links">
            {profile.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  rel="noreferrer"
                  target="_blank"
                  aria-label={link.label}
                >
                  <GlitchHover text={link.label} />
                </a>
              </li>
            ))}
            <li>
              <a
                href="/Andrei_Scutelnicu_CV.pdf"
                download
                aria-label="Download CV"
              >
                <GlitchHover text="Download CV" />
              </a>
            </li>
          </ul>
        </ScrollSection>
      </main>

      <footer className="site-footer">
        <div className="hazard" aria-hidden="true" />
        <div className="footer-inner">
          <p>
            <RippleText
              text={`© ${new Date().getFullYear()} ${profile.name}`}
            />
          </p>
          <span className="barcode" aria-hidden="true" />
        </div>
      </footer>
    </div>
  )
}

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const standalone = standalonePages[pathname as keyof typeof standalonePages]
  if (!standalone) return <PortfolioPage />

  const { Page, background } = standalone
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background }} />}>
      <Page />
    </Suspense>
  )
}

export default App
