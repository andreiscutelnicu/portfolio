import {
  Fragment,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { Analytics } from '@vercel/analytics/react'
import {
  clientGroups,
  lab,
  profile,
  projects,
  skills,
  type ClientGroup,
  type Project,
} from './content.ts'
import GlitchCharacters from './GlitchCharacters.tsx'
import RippleText from './RippleText.tsx'
import ThemeToggle from './ThemeToggle.tsx'
import { useScrollReveal } from './useScrollReveal.ts'
import { BASE_PATH as EMPORIUM_BASE } from './emporium/app/config.ts'
import './App.css'

const standalonePages = {
  '/lab': lazy(() => import('./lab/LabPage.tsx')),
  '/aden': lazy(() => import('./aden/AdenPage.tsx')),
  '/redline': lazy(() => import('./redline/RedlinePage.tsx')),
  [EMPORIUM_BASE]: lazy(() => import('./emporium/EmporiumApp.tsx')),
}

const cardSizes =
  '(min-width: 1216px) 356px, (min-width: 1016px) 30vw, (min-width: 680px) 45vw, 90vw'

const revealAt = (index: number) => ({ '--reveal-i': index }) as CSSProperties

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

function LabStrip() {
  return (
    <a className="lab-strip" href={lab.href} data-reveal="rise">
      <span className="lab-strip__index" aria-hidden="true">
        04
      </span>
      <span className="lab-strip__body">
        <span className="lab-strip__title">
          <DecryptText text={lab.title} />
        </span>
        <span className="lab-strip__text">{lab.description}</span>
      </span>
      <span className="lab-strip__ticker" aria-hidden="true">
        <span className="lab-strip__track">
          {[0, 1].map((copy) => (
            <span className="lab-strip__list" key={copy}>
              {lab.experiments.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </span>
          ))}
        </span>
      </span>
      <span className="lab-strip__cta">
        <RippleText text="Enter the lab" />
        <span className="lab-strip__arrow" aria-hidden="true">→</span>
      </span>
    </a>
  )
}

function siteCount(group: ClientGroup) {
  return group.sites.length === 1 ? 'project' : `${group.sites.length} sites`
}

function ClientGroupCard({
  group,
  index,
  open,
  onToggle,
}: {
  group: ClientGroup
  index: number
  open: boolean
  onToggle: () => void
}) {
  return (
    <div
      className={`project project--group${open ? ' is-open' : ''}`}
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest('.project-toggle')) onToggle()
      }}
    >
      <div className="project-media">
        <img
          className="project-image"
          src={group.image.src}
          srcSet={group.image.srcSet}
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
          <button
            type="button"
            className="project-toggle"
            id={`client-toggle-${group.id}`}
            aria-expanded={open}
            aria-controls={`client-${group.id}`}
            onClick={onToggle}
          >
            <DecryptText text={group.title} delay={(index % 3) * 300} />
            <span className="sr-only">, view {siteCount(group)}</span>
          </button>
        </h4>
        <p>{group.description}</p>
        <ul className="tags" aria-label="Technologies">
          {group.tags.map((tag) => (
            <li key={tag}>
              <RippleText text={tag} />
            </li>
          ))}
        </ul>
        <span className="project-cta" aria-hidden="true">
          <RippleText text={open ? 'Close' : `View ${siteCount(group)}`} />
          <span className="project-cta__arrow">↓</span>
        </span>
      </div>
    </div>
  )
}

function ClientPanel({
  group,
  onClose,
}: {
  group: ClientGroup
  onClose: () => void
}) {
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    panelRef.current?.scrollIntoView({
      block: 'nearest',
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }, [group.id])

  return (
    <section
      className="client-panel"
      id={`client-${group.id}`}
      aria-labelledby={`client-panel-title-${group.id}`}
      ref={panelRef}
    >
      <header className="client-panel__head">
        <h4 className="client-panel__title" id={`client-panel-title-${group.id}`}>
          <DecryptText text={[group.title, ...group.meta].join(' · ')} />
        </h4>
        <button type="button" className="client-panel__close" onClick={onClose}>
          <RippleText text="Close" />
          <span aria-hidden="true">×</span>
        </button>
      </header>
      <ul
        className="client-panel__sites"
        data-count={group.sites.length}
      >
        {group.sites.map((site, index) => (
          <li
            className="client-site"
            key={site.href}
            style={revealAt(index)}
            onClick={(event) => {
              const target = event.target as HTMLElement
              if (target.closest('a')) return
              target.closest('.client-site')?.querySelector<HTMLAnchorElement>('.client-site__link')?.click()
            }}
          >
            <div className="client-site__media">
              <img
                src={site.image.src}
                srcSet={site.image.srcSet}
                sizes="(min-width: 1216px) 560px, (min-width: 760px) 46vw, 90vw"
                alt={`${site.title} home page`}
                width={1280}
                height={800}
                decoding="async"
              />
            </div>
            <div className="client-site__body">
              <span className="client-site__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h5>
                <DecryptText text={site.title} />
              </h5>
              <p>{site.description}</p>
              <ul className="tags" aria-label="Technologies">
                {site.tags.map((tag) => (
                  <li key={tag}>
                    <RippleText text={tag} />
                  </li>
                ))}
              </ul>
              <a
                className="client-site__link"
                href={site.href}
                target="_blank"
                rel="noreferrer"
              >
                <RippleText text="Visit site" />
                <span className="sr-only">: {site.title}</span>
                <span className="client-site__arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function ClientWork() {
  const [openId, setOpenId] = useState(() => {
    const hash = window.location.hash.slice(1)
    return clientGroups.some((group) => group.id === hash) ? hash : null
  })

  const setOpen = (id: string | null) => {
    setOpenId(id)
    const { pathname, search } = window.location
    window.history.replaceState(null, '', id ? `#${id}` : `${pathname}${search}`)
  }

  const close = (id: string) => {
    setOpen(null)
    document.getElementById(`client-toggle-${id}`)?.focus()
  }

  useEffect(() => {
    if (!openId) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenId(null)
      const { pathname, search } = window.location
      window.history.replaceState(null, '', `${pathname}${search}`)
      document.getElementById(`client-toggle-${openId}`)?.focus()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [openId])

  return (
    <ul className="projects projects--groups">
      {clientGroups.map((group, index) => (
        <Fragment key={group.id}>
          <li data-reveal="card" style={revealAt(index % 3)}>
            <ClientGroupCard
              group={group}
              index={index}
              open={openId === group.id}
              onToggle={() => setOpen(openId === group.id ? null : group.id)}
            />
          </li>
          {openId === group.id && (
            <li className="client-panel-slot">
              <ClientPanel group={group} onClose={() => close(group.id)} />
            </li>
          )}
        </Fragment>
      ))}
    </ul>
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
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  useScrollReveal(pageRef)

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuToggleRef.current?.focus()
    }
    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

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
        <button
          type="button"
          className="menu-toggle"
          ref={menuToggleRef}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <RippleText text={menuOpen ? 'Close' : 'Menu'} />
        </button>
        <div
          className={`header-actions${menuOpen ? ' is-open' : ''}`}
          id="site-menu"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest('a')) setMenuOpen(false)
          }}
        >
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
          <p className="hero-lede">{profile.lede}</p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              <RippleText text="Say hello" />
            </a>
            <a className="link-arrow" href="#work" aria-label="View work">
              <RippleText text="View work" /> <span aria-hidden="true">↓</span>
            </a>
          </div>
          <ul className="hero-work" aria-label="Selected projects">
            {projects.map((project, index) => (
              <li key={project.title}>
                <a className="hero-work__tile" href={project.href}>
                  <span className="hero-work__media">
                    <img
                      src={project.image.src}
                      srcSet={project.image.srcSet}
                      sizes="(min-width: 1216px) 362px, (min-width: 560px) 30vw, 72vw"
                      alt=""
                      width={1280}
                      height={800}
                      decoding="async"
                    />
                  </span>
                  <span className="hero-work__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="hero-work__name">
                    <RippleText text={project.title} />
                  </span>
                  <span className="hero-work__arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Ticker items={skills} />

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

        <section id="about" aria-labelledby="about-title">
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
            <div className="about-side" data-reveal="rise" style={revealAt(1)}>
              <ul className="skills" aria-label="Skills">
                {skills.map((skill) => (
                  <li key={skill}>
                    <RippleText text={skill} />
                  </li>
                ))}
              </ul>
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
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title">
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
                href={profile.cv}
                download
                aria-label="Download CV"
              >
                <RippleText text="Download CV" />
              </a>
            </li>
          </ul>
        </section>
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
  const pageKey = pathname.startsWith(`${EMPORIUM_BASE}/`) ? EMPORIUM_BASE : pathname
  const Page = standalonePages[pageKey as keyof typeof standalonePages]
  if (!Page) {
    return (
      <>
        <PortfolioPage />
        <Analytics />
      </>
    )
  }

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
