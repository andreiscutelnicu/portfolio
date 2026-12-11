import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import { labSections } from './labSections.ts'
import './LabIsland.css'

const pad = (value: number) => String(value).padStart(2, '0')

function LabIsland() {
  const [active, setActive] = useState(-1)
  const [open, setOpen] = useState(false)
  const islandRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const sections = labSections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          setActive(sections.indexOf(entry.target as HTMLElement))
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    sections.forEach((section) => observer.observe(section))

    const handleScroll = () => {
      const first = sections[0]
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.55) {
        setActive(-1)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const island = islandRef.current
    if (!island) return
    let frame = 0

    const update = () => {
      frame = 0
      const range = document.documentElement.scrollHeight - window.innerHeight
      const progress = range > 0 ? Math.min(window.scrollY / range, 1) : 0
      island.style.setProperty('--lab-island-progress', progress.toFixed(4))
    }
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (!islandRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [open])

  const handlePointerEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') setOpen(true)
  }

  const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') setOpen(false)
  }

  const jumpTo = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const current = labSections[active]

  return (
    <header
      className={`lab-island${open ? ' is-open' : ''}`}
      ref={islandRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div className="lab-island__shell">
        <div className="lab-island__bar">
          <a className="lab-island__back" href="/" aria-label="Back to portfolio">
            <span aria-hidden="true">←</span>
          </a>
          <svg className="lab-island__ring" viewBox="0 0 20 20" aria-hidden="true">
            <circle className="lab-island__ring-track" cx="10" cy="10" r="8" />
            <circle className="lab-island__ring-fill" cx="10" cy="10" r="8" pathLength="1" />
          </svg>
          <p className="lab-island__now" aria-live="polite">
            <span className="lab-island__now-roll" key={active}>
              <span className="lab-island__now-index">
                {current ? pad(active + 1) : 'Lab'}
              </span>
              <span className="lab-island__now-label">
                {current ? current.label : `${pad(labSections.length)} experiments`}
              </span>
            </span>
          </p>
          <button
            type="button"
            className="lab-island__toggle"
            ref={toggleRef}
            aria-expanded={open}
            aria-controls="lab-island-index"
            aria-label={open ? 'Close experiment index' : 'Open experiment index'}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" />
          </button>
        </div>

        <nav
          className="lab-island__index"
          id="lab-island-index"
          aria-label="Experiments"
          inert={!open}
        >
          <ol>
            {labSections.map((section, index) => (
              <li key={section.id} style={{ '--lab-island-i': index } as CSSProperties}>
                <a
                  href={`#${section.id}`}
                  aria-current={index === active ? 'location' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    jumpTo(section.id)
                  }}
                >
                  <span className="lab-island__index-number">{pad(index + 1)}</span>
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
          <a className="lab-island__portfolio" href="/">
            <span aria-hidden="true">←</span> Back to portfolio
          </a>
        </nav>
      </div>
    </header>
  )
}

export default LabIsland
