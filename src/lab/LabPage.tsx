import {
  useEffect,
  useLayoutEffect,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { profile } from '../content.ts'
import ReflectionEffect from '../ReflectionEffect.tsx'
import LabSlider from './LabSlider.tsx'
import LabCardSlider from './LabCardSlider.tsx'
import LabMasonryGrid from './LabMasonryGrid.tsx'
import LabArticles from './LabArticles.tsx'
import LabTestimonials from './LabTestimonials.tsx'
import LabGlitchText from './LabGlitchText.tsx'
import LabIsland from './LabIsland.tsx'
import LabCase from './LabCase.tsx'
import LabDial from './LabDial.tsx'
import LabPoster from './LabPoster.tsx'
import LabTrace from './LabTrace.tsx'
import LabRooms from './LabRooms.tsx'
import './LabPage.css'
import { metaFor } from '../routeMeta.ts'

const heroRows = [
  {
    id: 'one',
    text: "YOUR EXCUSES HAVE BETTER STORIES THAN YOUR PLANS. STOP PERFECTING THE REASONS YOU CAN'T AND TAKE ONE SMALL STEP TOWARD WHAT YOU WANT. START TODAY.",
  },
  {
    id: 'two',
    text: "SOMEONE WITH LESS CERTAINTY IS ALREADY TRYING. THEY'RE NOT MORE READY THAN YOU; THEY JUST STOPPED WAITING FOR PERMISSION TO BEGIN. START ANYWAY.",
  },
  {
    id: 'three',
    text: "MAKE THE CHOICE. TAKE THE RISK. LEARN SOMETHING. CHANGE YOUR MIND. KEEP BECOMING SOMEONE YOU ACTUALLY LIKE ALONG THE WAY, EVEN WHEN IT'S MESSY.",
  },
  {
    id: 'four',
    text: 'THE UNIVERSE IS NOT SENDING A SIGN. THIS IS THE SIGN. START BEFORE YOU FEEL READY, THEN FIGURE OUT THE REST AS YOU GO. YOU CAN START SMALL.',
  },
  {
    id: 'five',
    text: "REST IS NOT A REWARD FOR FINISHING EVERYTHING. TAKE A BREATH, CALL SOMEONE YOU LOVE, THEN GET BACK TO THE LIFE YOU'RE BUILDING. THE WORLD CAN WAIT.",
  },
] as const
const welcomeText = 'Welcome to my sandbox.\nWork in progress...'
const sandboxWord = 'sandbox'
const sandboxStart = welcomeText.indexOf(sandboxWord)
const dotsStart = welcomeText.lastIndexOf('...')
const maxReflectionCardTilt = 8

function LabPage() {
  const [showWelcome, setShowWelcome] = useState(true)

  const handleReflectionPointerMove = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (event.pointerType === 'touch') return

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect()
    if (!width || !height) return

    const horizontalPosition = ((event.clientX - left) / width) * 2 - 1
    const verticalPosition = ((event.clientY - top) / height) * 2 - 1
    event.currentTarget.style.setProperty(
      '--card-tilt-x',
      `${-verticalPosition * maxReflectionCardTilt}deg`,
    )
    event.currentTarget.style.setProperty(
      '--card-tilt-y',
      `${horizontalPosition * maxReflectionCardTilt}deg`,
    )
    const pointerAngle =
      (Math.atan2(horizontalPosition, -verticalPosition) * 180) / Math.PI
    const shineAngle = (pointerAngle + 540) % 360
    const shineOpacity = Math.min(
      1,
      Math.hypot(horizontalPosition, verticalPosition),
    )
    event.currentTarget.style.setProperty(
      '--border-shine-angle',
      `${shineAngle}deg`,
    )
    event.currentTarget.style.setProperty(
      '--border-shine-opacity',
      `${shineOpacity}`,
    )
  }

  const handleReflectionPointerLeave = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    event.currentTarget.style.setProperty('--card-tilt-x', '0deg')
    event.currentTarget.style.setProperty('--card-tilt-y', '0deg')
    event.currentTarget.style.setProperty('--border-shine-angle', '0deg')
    event.currentTarget.style.setProperty('--border-shine-opacity', '0')
  }

  useLayoutEffect(() => {
    if (showWelcome) window.scrollTo(0, 0)
  }, [showWelcome])

  useEffect(() => {
    document.title = metaFor('/lab').title
  }, [])

  return (
    <div className="lab-page" id="top">
      {!showWelcome && <LabIsland />}
      <main className="lab-main" inert={showWelcome}>
        <section className="lab-hero">
          <div className="lab-hero__sticky">
            {heroRows.map((row) => (
              <div
                className={`lab-hero__text lab-hero__text--filled lab-hero__text--row-${row.id}`}
                key={`filled-${row.id}`}
                aria-hidden="true"
              >
                {row.text}
              </div>
            ))}
            <img
              className="lab-hero__image"
              src="/lab-images/running-man-1400.webp"
              srcSet="/lab-images/running-man-800.webp 800w, /lab-images/running-man-1400.webp 1400w, /lab-images/running-man-2000.webp 2000w"
              sizes="min(100vw, 95vh)"
              alt=""
              width="2000"
              height="2104"
              fetchPriority="high"
            />
            {heroRows.map((row) => {
              const className = `lab-hero__text lab-hero__text--outlined lab-hero__text--row-${row.id}`

              return row.id === 'three' ? (
                <h1 className={className} key={`white-${row.id}`}>
                  {row.text}
                </h1>
              ) : (
                <span
                  className={className}
                  key={`white-${row.id}`}
                  aria-hidden="true"
                >
                  {row.text}
                </span>
              )
            })}
          </div>
        </section>
        <section className="lab-slider-section lab-slider-section--images" id="lab-slider">
          <div className="lab-section__intro">
            <h2>Slider</h2>
            <p>
              A looping gallery of fashion moments. Drag to browse and watch
              the focus follow.
            </p>
          </div>
          <LabSlider />
        </section>
        <section className="lab-slider-section lab-slider-section--cards" id="lab-cards">
          <div className="lab-section__intro">
            <h2>Card studies</h2>
            <p>
              Ten small studies in timing, balance, and everyday measures.
              Drag or scroll through the cards; hover to reveal more.
            </p>
          </div>
          <LabCardSlider />
        </section>
        <section className="lab-section-three" id="lab-masonry">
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
          className="lab-reflection-section"
          id="lab-reflection"
          aria-labelledby="lab-reflection-heading"
        >
          <div className="lab-reflection-section__inner">
            <div className="lab-section__intro">
              <h2 id="lab-reflection-heading">Reflection study</h2>
              <ReflectionEffect className="lab-reflection-copy">
                <p>
                  A mirrored image card, fading back into the dark like light
                  on a polished surface.
                </p>
              </ReflectionEffect>
            </div>
            <div
              className="lab-reflection-section__stage"
              onPointerMove={handleReflectionPointerMove}
              onPointerLeave={handleReflectionPointerLeave}
            >
              <ReflectionEffect className="lab-reflection">
                <figure className="lab-reflection-card">
                  <img
                    src="/lab-images/slider_model1.jpg"
                    alt="Fashion portrait beside a bright window"
                    width="910"
                    height="1365"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>
                    <span>STUDY 01</span>
                    <span>GOLDEN HOUR</span>
                  </figcaption>
                </figure>
              </ReflectionEffect>
            </div>
          </div>
        </section>
        <section
          className="lab-articles-section"
          id="lab-articles"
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
          id="lab-testimonials"
          aria-labelledby="lab-testimonials-heading"
        >
          <div className="lab-section__intro">
            <h2 id="lab-testimonials-heading">Testimonials</h2>
            <p>"Real" reviews from the models themselves. No models consulted in the making of this section.</p>
          </div>
          <LabTestimonials />
        </section>
        <section
          className="lab-glitch-section"
          id="lab-glitch"
          aria-labelledby="lab-glitch-heading"
        >
          <div className="lab-section__intro">
            <h2 id="lab-glitch-heading">Scroll glitch</h2>
            <p>
              Type that tears into offset slices while you scroll. The faster
              you go, the harder it breaks, then it settles back into place.
            </p>
          </div>
          <LabGlitchText />
        </section>
        <section className="lab-case-section" id="lab-case" aria-labelledby="lab-case-heading">
          <div className="lab-section__intro">
            <p className="lab-study__eyebrow">Tabs · pointer tilt · swipe</p>
            <h2 id="lab-case-heading">Display case</h2>
            <p>
              A tablist drives a lit vitrine. Pick a specimen with the index, the arrows, a swipe or the keyboard;
              move the mouse over the glass to tilt it.
            </p>
          </div>
          <LabCase />
        </section>
        <section
          className="lab-dial-section lab-study--dark"
          id="lab-dial"
          aria-labelledby="lab-dial-heading"
        >
          <div className="lab-section__intro">
            <p className="lab-study__eyebrow">SVG · pointer capture · role=slider</p>
            <h2 id="lab-dial-heading">Rotary selector</h2>
            <p>
              Drag the bezel, use the arrow keys or the buttons. It snaps to the nearest mode and redraws the scope
              from data.
            </p>
          </div>
          <LabDial />
        </section>
        <section className="lab-poster-section" id="lab-poster" aria-labelledby="lab-poster-heading">
          <div className="lab-section__intro">
            <p className="lab-study__eyebrow">Sticky stage · one progress variable</p>
            <h2 id="lab-poster-heading">Scroll poster</h2>
            <p>
              A pinned poster whose lines slide apart and whose globe turns as you scroll through it.
            </p>
          </div>
          <LabPoster />
        </section>
        <section
          className="lab-trace-section lab-study--dark"
          id="lab-trace"
          aria-labelledby="lab-trace-heading"
        >
          <div className="lab-section__intro">
            <p className="lab-study__eyebrow">rAF loop · SVG dash offsets</p>
            <h2 id="lab-trace-heading">Network trace</h2>
            <p>
              An endless route drawn segment by segment as it passes a fixed read head. Nodes light, flare and settle,
              and the loop pauses when it scrolls out of view.
            </p>
          </div>
          <LabTrace />
        </section>
        <section className="lab-rooms-section" id="lab-rooms" aria-labelledby="lab-rooms-heading">
          <div className="lab-section__intro">
            <p className="lab-study__eyebrow">Pinned · horizontal · CSS-only art</p>
            <h2 id="lab-rooms-heading">Horizontal track</h2>
            <p>
              Scroll down to travel sideways through five gradient studies. The rail below jumps to any panel.
            </p>
          </div>
          <LabRooms />
        </section>
      </main>
      <footer className="lab-footer" inert={showWelcome}>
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
                  style={{ animationDelay: `${index * 15}ms` }}
                >
                  {isBounceDot ? (
                    <span
                      className="lab-welcome-overlay__dot"
                      style={{
                        animationDelay: `${index * 15 + 800 + dotIndex * 180}ms`,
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
