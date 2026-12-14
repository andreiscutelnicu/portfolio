import { useEffect, useRef, useState, type RefObject } from 'react'
import { profile } from '../content.ts'
import RippleText from '../RippleText.tsx'
import ThemeToggle from '../ThemeToggle.tsx'

export default function SiteHeader({ headerRef }: { headerRef: RefObject<HTMLElement | null> }) {
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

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
  }, [menuOpen, headerRef])

  return (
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
  )
}
