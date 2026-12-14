import type { PointerEvent } from 'react'

export default function AdenHero({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  function moveHero(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return

    const hero = event.currentTarget
    const bounds = hero.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const x = Math.max(
      -1,
      Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2),
    )
    const y = Math.max(
      -1,
      Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2),
    )

    hero.style.setProperty(
      '--aden-light-x',
      `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
    )
    hero.style.setProperty(
      '--aden-light-y',
      `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
    )
    hero.style.setProperty('--aden-light-opacity', '1')
    hero.style.setProperty('--aden-distant-x', `${-x * 8}px`)
    hero.style.setProperty('--aden-distant-y', `${-y * 5}px`)
    hero.style.setProperty('--aden-mid-x', `${-x * 14}px`)
    hero.style.setProperty('--aden-mid-y', `${-y * 9}px`)
    hero.style.setProperty('--aden-near-x', `${-x * 20}px`)
    hero.style.setProperty('--aden-near-y', `${-y * 13}px`)
  }

  function resetHero(event: PointerEvent<HTMLElement>) {
    const hero = event.currentTarget
    hero.style.setProperty('--aden-light-opacity', '0')
    for (const property of [
      '--aden-light-x',
      '--aden-light-y',
      '--aden-distant-x',
      '--aden-distant-y',
      '--aden-mid-x',
      '--aden-mid-y',
      '--aden-near-x',
      '--aden-near-y',
    ]) {
      hero.style.removeProperty(property)
    }
  }

  return (
    <section
      className="aden-hero"
      id="aden-top"
      aria-labelledby="aden-title"
      onPointerMove={moveHero}
      onPointerLeave={resetHero}
    >
      <div className="aden-hero__landscape" aria-hidden="true">
        <div className="aden-hero__photo" />
        <div className="aden-hero__portal">
          <span className="aden-hero__portal-light" />
        </div>
        <div className="aden-hero__monolith aden-hero__monolith--left" />
        <div className="aden-hero__monolith aden-hero__monolith--right" />
        <div className="aden-hero__mist aden-hero__mist--low" />
        <div className="aden-hero__mist aden-hero__mist--high" />
        <span className="aden-hero__cursor-light" />
      </div>

      <header className="aden-header">
        <div className="aden-header__home">
          <a className="aden-brand" href="#aden-top">
            <span className="aden-brand__sigil" aria-hidden="true">A</span>
            <span>
              <strong>ADEN</strong>
              <small>ATLAS OF THE LOST</small>
            </span>
          </a>
          <a className="aden-header__back" href="/">
            <span aria-hidden="true">←</span>{' '}
            <span className="aden-header__back-label">Portfolio</span>
          </a>
        </div>
        <nav className="aden-nav" aria-label="Main navigation">
          <a href="#atlas">The atlas</a>
          <a href="#relics">Relics</a>
          <a href="#observatory">Observatory</a>
          <a href="#listening-field">Field map</a>
          <a href="#dispatch">Field notes</a>
        </nav>
        <a className="aden-header__link" href="#aden-epilogue">
          The epilogue <span aria-hidden="true">↗</span>
        </a>
      </header>

      <div className="aden-hero__copy">
        <p className="aden-eyebrow">
          <span aria-hidden="true" />
          A field guide to the forgotten
        </p>
        <h1 id="aden-title">
          Where the
          <br />
          <em>old world</em>
          <br />
          still listens.
        </h1>
        <p className="aden-hero__intro">
          Beyond the last marked road, stone remembers what history
          abandoned.
        </p>
        <a className="aden-button" href="#aden-image-plate">
          <span>Follow the silence</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>

      <div className="aden-hero__coordinates" aria-hidden="true">
        <span>39° 18&apos; N</span>
        <span>THE GREY MARCHES</span>
      </div>
      <div className="aden-hero__bottom">
        <span>AN UNFINISHED ATLAS</span>
        <span>THE AGE OF KINGS HAS PASSED</span>
        <a href="#aden-image-plate">
          Scroll to wander <span aria-hidden="true">↓</span>
        </a>
      </div>
      <span className="aden-hero__index" aria-hidden="true">I — VII</span>
    </section>
  )
}
