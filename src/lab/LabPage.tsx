import { useEffect, useState } from 'react'
import { profile } from '../content.ts'
import LabSlider from './LabSlider.tsx'
import LabMasonryGrid from './LabMasonryGrid.tsx'
import LabArticles from './LabArticles.tsx'
import './LabPage.css'

const heroText =
  'NULLA FACILISI. CRAS NON VELIT NEC NISI VULPUTATE NONUMMY. MAECENAS TINCIDUNT LACUS AT VELIT. VIVAMUS VEL NULLA EGET EROS ELEMENTUM PELLENTESQUE.'
const welcomeText = 'Welcome to my sandbox.\nWork in progress...'
const sandboxWord = 'sandbox'
const sandboxStart = welcomeText.indexOf(sandboxWord)
const dotsStart = welcomeText.lastIndexOf('...')

function LabPage() {
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    document.title = 'Lab — Andrei Scutelnicu'
  }, [])

  return (
    <div className="lab-page">
      <header className="lab-header" id="top">
        <a href="/">Portfolio</a>
      </header>
      <main className="lab-main">
        <section className="lab-hero">
          <div className="lab-hero__sticky">
            <div className="lab-hero__text lab-hero__text--filled" aria-hidden="true">
              {heroText}
            </div>
            <img
              className="lab-hero__image"
              src="/lab-images/model3.png"
              alt=""
              width="2000"
              height="3000"
            />
            <span
              className="lab-hero__text lab-hero__text--outlined-black"
              aria-hidden="true"
            >
              {heroText}
            </span>
            <h1 className="lab-hero__text lab-hero__text--outlined">
              {heroText}
            </h1>
          </div>
        </section>
        <section className="lab-slider-section">
          <h2>Slider</h2>
          <LabSlider />
        </section>
        <section className="lab-section-three">
          <h2>Masonry grid</h2>
          <LabMasonryGrid />
        </section>
        <section
          className="lab-articles-section"
          aria-labelledby="lab-articles-heading"
        >
          <h2 id="lab-articles-heading">Articles</h2>
          <LabArticles />
        </section>
      </main>
      <footer className="lab-footer">
        <div className="lab-footer__inner">
          <div className="lab-footer__brand">
            <a className="lab-footer__name" href="/">
              Andrei Scutelnicu<span>.</span>
            </a>
            <p>A space for experiments, notes, and work in progress.</p>
          </div>
          <nav className="lab-footer__nav" aria-label="Footer navigation">
            <p className="lab-footer__label">Explore</p>
            <a href="/">Portfolio</a>
            <a href="/#work">Selected work</a>
            <a href="/#about">About</a>
            <a href="/#contact">Contact</a>
          </nav>
          <div className="lab-footer__contact">
            <p className="lab-footer__label">Get in touch</p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {profile.links.map((link) => (
              <a
                href={link.href}
                key={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="lab-footer__bottom">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
      {showWelcome && (
        <div
          className="lab-welcome-overlay"
          onAnimationEnd={(event) => {
            if (event.animationName === 'lab-welcome-overlay-out') {
              setShowWelcome(false)
            }
          }}
        >
          <p className="lab-welcome-overlay__text">
            {[...welcomeText].map((letter, index) => {
              if (letter === '\n') return <br key={index} />

              const isSandbox = index >= sandboxStart && index < sandboxStart + sandboxWord.length
              const dotIndex = index - dotsStart
              const isBounceDot = dotIndex >= 0 && dotIndex < 3

              return (
                <span
                  className={`lab-welcome-overlay__letter${isSandbox ? ' lab-welcome-overlay__letter--accent' : ''}`}
                  key={index}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  {isBounceDot ? (
                    <span
                      className="lab-welcome-overlay__dot"
                      style={{
                        animationDelay: `${index * 30 + 1500 + dotIndex * 180}ms`,
                      }}
                    >
                      {letter}
                    </span>
                  ) : letter === ' ' ? (
                    '\u00a0'
                  ) : (
                    letter
                  )}
                </span>
              )
            })}
          </p>
        </div>
      )}
    </div>
  )
}

export default LabPage
