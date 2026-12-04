import { useEffect, useRef, useState } from 'react'
import DecodeText from './DecodeText.tsx'

const SECTIONS = [
  { id: 'overview', label: 'OVERVIEW' },
  { id: 'anatomy', label: 'ANATOMY' },
  { id: 'intelligence', label: 'INTELLIGENCE' },
  { id: 'statement', label: 'STATEMENT' },
  { id: 'deployments', label: 'FIELD' },
  { id: 'early-access', label: 'ACCESS' },
] as const

/**
 * Transparent over the hero; once the page scrolls it compacts into a glass
 * bar with a section index and a red reading-progress line along its base.
 */
function RedlineHeader() {
  const headerRef = useRef<HTMLElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [active, setActive] = useState(0)
  const current = SECTIONS[active]

  // Scroll state and reading progress. Progress is written straight to a CSS
  // variable so the bar can follow the scroll without re-rendering.
  useEffect(() => {
    let frameId = 0
    const update = () => {
      frameId = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0
      headerRef.current?.style.setProperty('--scroll-progress', progress.toFixed(4))
      setIsScrolled(window.scrollY > 48)
    }
    const requestUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  // The active section is whichever one crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          setActive(SECTIONS.findIndex(({ id }) => id === target.id))
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`redline-header${isScrolled ? ' is-scrolled' : ''}`} ref={headerRef}>
      <a className="redline-wordmark" href="#overview" aria-label="REDLINE, back to top">
        <span className="redline-wordmark__mark" aria-hidden="true" />
        REDLINE
      </a>

      <div className="redline-header__center">
        <p className="redline-header__meta" aria-hidden={isScrolled}>
          <DecodeText text="R-01 / AUTONOMOUS ENVIRONMENTAL INTELLIGENCE" delay={600} duration={1100} />
        </p>
        <nav className="redline-header__nav" aria-label="Page sections" inert={!isScrolled}>
          {SECTIONS.map(({ id, label }, index) => (
            <a
              key={id}
              href={`#${id}`}
              className={index === active ? 'is-active' : undefined}
              aria-current={index === active ? 'location' : undefined}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {label}
            </a>
          ))}
        </nav>
        {/* Compact readout of the current section, used where the index won't fit. */}
        <p className="redline-header__current" aria-hidden="true">
          <span>{String(active + 1).padStart(2, '0')}</span> {current.label}
        </p>
      </div>

      <a className="redline-header__link" href="#early-access">
        <DecodeText text="EARLY ACCESS" delay={900} /> <span aria-hidden="true">→</span>
      </a>
    </header>
  )
}

export default RedlineHeader
