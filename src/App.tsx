import {
  Fragment,
  lazy,
  Suspense,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { Analytics } from '@vercel/analytics/react'
import { profile, projects, skills, type Project } from './content.ts'
import GlitchCharacters from './GlitchCharacters.tsx'
import RippleText from './RippleText.tsx'
import ThemeToggle from './ThemeToggle.tsx'
import { useScrollReveal } from './useScrollReveal.ts'
import { BASE_PATH as EMPORIUM_BASE } from './emporium/app/config.ts'
import './App.css'

const standalonePages = {
  '/lab': { Page: lazy(() => import('./lab/LabPage.tsx')) },
  '/aden': { Page: lazy(() => import('./aden/AdenPage.tsx')) },
  '/redline': { Page: lazy(() => import('./redline/RedlinePage.tsx')) },
  [EMPORIUM_BASE]: { Page: lazy(() => import('./emporium/EmporiumApp.tsx')) },
}

const projectGroups = [
  {
    id: 'personal-projects',
    title: 'Self-directed',
    projects: projects.filter((project) => project.category === 'personal'),
  },
  {
    id: 'client-work',
    title: 'Client work',
    projects: projects.filter((project) => project.category === 'client'),
  },
]

const revealAt = (index: number) => ({ '--reveal-i': index }) as CSSProperties

function Words({ text }: { text: string }) {
  return text.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className="word" style={{ '--i': index } as CSSProperties}>
        {word}
      </span>
    </Fragment>
  ))
}

function DecryptText({ text, delay }: { text: string; delay?: number }) {
  return (
    <span className="decrypt">
      <span className="decrypt__layout" aria-hidden="true">
        {text}
      </span>
      <GlitchCharacters className="decrypt__glyphs" text={text} delay={delay} />
    </span>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const external = !project.href?.startsWith('/')
  const content = (
    <>
      <div className="project-media">
        <img
          className="project-image"
          src={project.image.src}
          srcSet={project.image.srcSet}
          sizes="(min-width: 1216px) 356px, (min-width: 1016px) 30vw, (min-width: 680px) 45vw, 90vw"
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
        {project.href && (
          <span className="project-cta" aria-hidden="true">
            <span>{external ? 'Visit site' : 'Open project'}</span>
            <span className="project-cta__arrow">{external ? '↗' : '→'}</span>
          </span>
        )}
      </div>
    </>
  )

  return project.href ? (
    <a
      className="project"
      href={project.href}
      target={external ? '_blank' : undefined}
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
    <div className="section-head" data-reveal="head">
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
      <h2 id={id}>
        <DecryptText text={children} />
      </h2>
    </div>
  )
}

function Section({
  id,
  labelledBy,
  children,
}: {
  id: string
  labelledBy: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={labelledBy}>
      {children}
    </section>
  )
}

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

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, target: 0 }
    const spacing = 48
    const radius = 230
    let frame = 0

    const warp = (x: number, y: number) => {
      if (pointer.strength < 0.001) return { x, y }
      const offsetX = x - pointer.x
      const offsetY = y - pointer.y
      const distance = Math.hypot(offsetX, offsetY)
      const influence =
        pointer.strength * Math.exp(-(distance * distance) / (2 * radius ** 2))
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

    const step = () => {
      frame = 0
      pointer.x += (pointer.targetX - pointer.x) * 0.12
      pointer.y += (pointer.targetY - pointer.y) * 0.12
      pointer.strength += (pointer.target - pointer.strength) * 0.08
      draw()
      const settled =
        Math.abs(pointer.targetX - pointer.x) < 0.3 &&
        Math.abs(pointer.targetY - pointer.y) < 0.3 &&
        Math.abs(pointer.target - pointer.strength) < 0.002
      if (settled) {
        pointer.x = pointer.targetX
        pointer.y = pointer.targetY
        pointer.strength = pointer.target
      } else {
        frame = requestAnimationFrame(step)
      }
    }

    const requestDraw = () => {
      if (frame) return
      frame = requestAnimationFrame(step)
    }

    const themeObserver = new MutationObserver(requestDraw)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const handleMouseMove = (event: globalThis.MouseEvent) => {
      if (reducedMotion.matches) {
        if (pointer.strength > 0) {
          pointer.strength = pointer.target = 0
          requestDraw()
        }
        return
      }
      pointer.targetX = event.clientX
      pointer.targetY = event.clientY
      if (pointer.strength < 0.001) {
        pointer.x = pointer.targetX
        pointer.y = pointer.targetY
      }
      pointer.target = 1
      requestDraw()
    }

    const handleMouseLeave = () => {
      pointer.target = 0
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
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('resize', handleResize)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      themeObserver.disconnect()
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="grid-warp" aria-hidden="true" />
}

function PortfolioPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  useScrollReveal(pageRef)

  useEffect(() => {
    const page = pageRef.current
    const header = headerRef.current
    if (!page || !header) return

    const cursor = { x: 0, y: 0 }
    let cursorFrame = 0
    let scrollFrame = 0

    const handleMouseMove = (event: globalThis.MouseEvent) => {
      cursor.x = event.clientX
      cursor.y = event.clientY
      if (cursorFrame) return
      cursorFrame = requestAnimationFrame(() => {
        cursorFrame = 0
        page.style.setProperty('--cursor-x', `${cursor.x}px`)
        page.style.setProperty('--cursor-y', `${cursor.y}px`)
      })
    }

    const updateProgress = () => {
      scrollFrame = 0
      const range = document.documentElement.scrollHeight - window.innerHeight
      const progress = range > 0 ? Math.min(window.scrollY / range, 1) : 0
      header.style.setProperty('--scroll-progress', progress.toFixed(4))
    }

    const handleScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      if (cursorFrame) cancelAnimationFrame(cursorFrame)
      if (scrollFrame) cancelAnimationFrame(scrollFrame)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <div className="portfolio-page" ref={pageRef}>
      <GridWarp />
      <header className="site-header" ref={headerRef}>
        <a className="brand" href="#top">
          <RippleText text={profile.name} />
        </a>
        <div className="header-actions">
          <nav aria-label="Primary">
            <a href="#work" aria-label="Work">
              <RippleText text="Work" />
            </a>
            <a href="#about" aria-label="About">
              <RippleText text="About" />
            </a>
            <a href="#contact" aria-label="Contact">
              <RippleText text="Contact" />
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
          <h1 className="hero-title">
            <DecryptText text={profile.tagline} />
          </h1>
          <div className="hero-actions">
            <a className="button" href="#contact">
              <RippleText text="Say hello" />
            </a>
            <a className="link-arrow" href="#work" aria-label="View work">
              <RippleText text="View work" /> <span aria-hidden="true">↓</span>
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

        <Section id="work" labelledBy="work-title">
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
                  <GlitchCharacters text={title} />
                </h3>
                <ul className="projects">
                  {groupProjects.map((project, index) => (
                    <li
                      key={project.title}
                      data-reveal="card"
                      style={revealAt(index % 3)}
                    >
                      <ProjectCard project={project} index={index} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Section>

        <Section id="about" labelledBy="about-title">
          <SectionHeading index="02" id="about-title">
            About
          </SectionHeading>
          <div className="about">
            <div>
              {profile.about.map((paragraph, index) => (
                <p key={paragraph} data-reveal="rise" style={revealAt(index)}>
                  {paragraph}
                </p>
              ))}
            </div>
            <ul
              className="skills"
              aria-label="Skills"
              data-reveal="rise"
              style={revealAt(1)}
            >
              {skills.map((skill) => (
                <li key={skill}>
                  <RippleText text={skill} />
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="contact" labelledBy="contact-title">
          <SectionHeading index="03" id="contact-title">
            Contact
          </SectionHeading>
          <p className="contact-lead" data-reveal="rise">
            <RippleText text="Have something in mind?" />
          </p>
          <p data-reveal="rise" style={revealAt(1)}>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
          <ul className="links" data-reveal="rise" style={revealAt(2)}>
            {profile.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  rel="noreferrer"
                  target="_blank"
                  aria-label={link.label}
                >
                  <RippleText text={link.label} />
                </a>
              </li>
            ))}
            <li>
              <a
                href="/Andrei_Scutelnicu_CV.pdf"
                download
                aria-label="Download CV"
              >
                <RippleText text="Download CV" />
              </a>
            </li>
          </ul>
        </Section>
      </main>

      <footer className="site-footer">
        <div className="hazard" aria-hidden="true" />
        <div className="footer-wordmark" aria-hidden="true" data-reveal="wordmark">
          <Words text={profile.name} />
        </div>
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
  const pageKey = pathname.startsWith(`${EMPORIUM_BASE}/`) ? EMPORIUM_BASE : pathname
  const standalone = standalonePages[pageKey as keyof typeof standalonePages]
  if (!standalone) {
    return (
      <>
        <PortfolioPage />
        <Analytics />
      </>
    )
  }

  const { Page } = standalone
  return (
    <>
      <Suspense fallback={null}>
        <Page />
      </Suspense>
      <Analytics />
    </>
  )
}

export default App
