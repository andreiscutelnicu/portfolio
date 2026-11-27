import { useEffect, useState } from 'react'
import { profile } from '../content.ts'
import LabSlider from './LabSlider.tsx'
import LabMasonryGrid from './LabMasonryGrid.tsx'
import LabArticles from './LabArticles.tsx'
import LabTestimonials from './LabTestimonials.tsx'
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
            <p className="lab-hero__description">
              A visual playground for fashion studies, experiments, and ideas
              still taking shape.
            </p>
          </div>
        </section>
        <section className="lab-slider-section">
          <div className="lab-section__intro">
            <h2>Slider</h2>
            <p>
              A looping gallery of fashion moments. Drag to browse and watch
              the focus follow.
            </p>
          </div>
          <LabSlider />
        </section>
        <section className="lab-section-three">
          <div className="lab-section__intro">
            <h2>Masonry grid</h2>
            <p>
              A collage of ten fashion studies. Hover or focus a frame to
              reveal its caption.
            </p>
          </div>
          <LabMasonryGrid />
        </section>
        <section
          className="lab-articles-section"
          aria-labelledby="lab-articles-heading"
        >
          <div className="lab-section__intro">
            <h2 id="lab-articles-heading">Articles</h2>
            <p>
              Notes on light, movement, color, and the little details that make
              an image stay with you.
            </p>
          </div>
          <LabArticles />
        </section>
        <section
          className="lab-testimonials-section"
          aria-labelledby="lab-testimonials-heading"
        >
          <div className="lab-section__intro">
            <h2 id="lab-testimonials-heading">Testimonials</h2>
            <p>"Real" reviews from the models themselves. No models consulted in the making of this section.</p>
          </div>
          <LabTestimonials />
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
