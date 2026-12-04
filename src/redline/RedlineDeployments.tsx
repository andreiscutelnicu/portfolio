import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'

const DEPLOYMENTS = [
  {
    site: 'SITE 03',
    location: 'HIGH DESERT · 34.2° N',
    title: ['Deep-space', 'array'],
    description:
      'R-01 holds the array in calibration while the dish tracks objects far past the horizon. It has corrected every drift before an operator could see it.',
    stats: [
      ['ACTIVE', '418 DAYS'],
      ['DRIFT HELD', '0.0003°'],
      ['INCIDENTS', '0'],
    ],
    image: '/redline/deploy-radar.webp',
    alt: 'A deep-space radar dish on a four-legged armoured base.',
    width: 832,
    height: 1233,
    shape: 'portrait',
  },
  {
    site: 'SITE 07',
    location: 'COASTAL GRID · 35.6° N',
    title: ['Conversion', 'plant'],
    description:
      'Inside an atmospheric conversion reactor, R-01 listens to pressure, heat and vibration through the steel itself, and flags a fault weeks before it forms.',
    stats: [
      ['ACTIVE', '231 DAYS'],
      ['FAULTS FORESEEN', '14'],
      ['DOWNTIME', '0 H'],
    ],
    image: '/redline/deploy-reactor.webp',
    alt: 'An industrial atmospheric conversion reactor with pressure tanks and pipework.',
    width: 1329,
    height: 768,
    shape: 'landscape',
  },
  {
    site: 'UNIT 12',
    location: 'MOBILE · ALL TERRAIN',
    title: ['Ground', 'platform'],
    description:
      'Mounted on a four-legged carrier, R-01 maps ground no vehicle has crossed and chooses its own footing, one step ahead of the terrain.',
    stats: [
      ['RANGE', '62 KM'],
      ['GRADIENT', '41°'],
      ['OPERATOR', 'NONE'],
    ],
    image: '/redline/deploy-walker.webp',
    alt: 'A four-legged armoured walker carrying a sensor deck.',
    width: 831,
    height: 857,
    shape: 'square',
  },
  {
    site: 'SITE 11',
    location: 'SUBSURFACE · −196 °C',
    title: ['Cryogenic', 'vault'],
    description:
      'In sealed cold storage, R-01 keeps watch alone. The vault has not been opened in nine months. It has not needed to be.',
    stats: [
      ['SEALED', '274 DAYS'],
      ['TEMPERATURE', '−196 °C'],
      ['VARIANCE', '0.01 K'],
    ],
    image: '/redline/deploy-cryo.webp',
    alt: 'A heavy cryogenic cooling unit with a large intake grille.',
    width: 815,
    height: 744,
    shape: 'square',
  },
] as const

const AUTOPLAY_SECONDS = 7
const SWIPE_THRESHOLD = 60

const pad = (value: number) => String(value).padStart(2, '0')

function RedlineDeployments() {
  const sectionRef = useRef<HTMLElement>(null)
  const swipeStartRef = useRef<number | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [isInView, setIsInView] = useState(false)
  const [isHeld, setIsHeld] = useState(false)
  const isAutoplaying = !prefersReducedMotion && isInView && !isHeld

  // Autoplay only runs while the slider is actually on screen.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.5,
    })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  function goTo(target: number, towards: 'next' | 'prev') {
    const next = (target + DEPLOYMENTS.length) % DEPLOYMENTS.length
    if (next === index) return
    setDirection(towards)
    setPrevious(index)
    setIndex(next)
  }

  const showNext = () => goTo(index + 1, 'next')
  const showPrevious = () => goTo(index - 1, 'prev')

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'ArrowRight') showNext()
    else if (event.key === 'ArrowLeft') showPrevious()
    else return
    event.preventDefault()
  }

  function startSwipe(event: PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest('button')) return
    swipeStartRef.current = event.clientX
  }

  function endSwipe(event: PointerEvent<HTMLElement>) {
    if (swipeStartRef.current === null) return
    const distance = event.clientX - swipeStartRef.current
    swipeStartRef.current = null
    if (distance <= -SWIPE_THRESHOLD) showNext()
    else if (distance >= SWIPE_THRESHOLD) showPrevious()
  }

  return (
    <section
      className={`redline-deployments${isAutoplaying ? '' : ' is-held'}`}
      id="deployments"
      aria-roledescription="carousel"
      aria-labelledby="redline-deployments-title"
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={handleKey}
      onPointerDown={startSwipe}
      onPointerUp={endSwipe}
      onPointerCancel={() => (swipeStartRef.current = null)}
      // Once someone takes the controls (focus lands inside), autoplay yields.
      onFocus={() => setIsHeld(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setIsHeld(false)}
    >
      <header className="redline-deployments__header">
        <p className="redline-eyebrow">
          <span>05</span> FIELD DEPLOYMENTS
        </p>
        <h2 className="redline-deployments__title" id="redline-deployments-title">
          Already in the field.
        </h2>
      </header>

      <div className="redline-deployments__slides" aria-live={isAutoplaying ? 'off' : 'polite'}>
        {DEPLOYMENTS.map((deployment, slide) => {
          const isActive = slide === index
          const state = isActive ? 'is-active' : slide === previous ? 'is-previous' : ''
          return (
            <article
              key={deployment.site}
              className={`redline-deployment redline-deployment--${deployment.shape} ${state}`}
              data-direction={direction}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slide + 1} of ${DEPLOYMENTS.length}: ${deployment.title.join(' ')}`}
              aria-hidden={!isActive}
              inert={!isActive}
            >
              <span className="redline-deployment__number" aria-hidden="true">
                {deployment.site.slice(-2)}
              </span>
              <img
                className="redline-deployment__image"
                src={deployment.image}
                alt={deployment.alt}
                width={deployment.width}
                height={deployment.height}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <div className="redline-deployment__copy">
                <p className="redline-deployment__site">
                  <span>{deployment.site}</span> {deployment.location}
                </p>
                <h3 className="redline-deployment__name">
                  <span className="redline-reveal-line"><span>{deployment.title[0]}</span></span>
                  <span className="redline-reveal-line"><span>{deployment.title[1]}</span></span>
                </h3>
                <p className="redline-deployment__description">{deployment.description}</p>
                <dl className="redline-deployment__stats">
                  {deployment.stats.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          )
        })}
        {/* Re-keyed per change so the red edge replays with each wipe. */}
        {previous !== null && (
          <span
            className="redline-deployments__edge"
            data-direction={direction}
            key={index}
            aria-hidden="true"
          />
        )}
      </div>

      <div className="redline-deployments__controls">
        <p className="redline-deployments__counter" aria-hidden="true">
          <b>{pad(index + 1)}</b> / {pad(DEPLOYMENTS.length)}
        </p>
        <div className="redline-deployments__buttons">
          <button type="button" onClick={showPrevious} aria-label="Previous deployment">
            ←
          </button>
          <button type="button" onClick={showNext} aria-label="Next deployment">
            →
          </button>
        </div>
        <ol className="redline-deployments__progress" aria-label="Deployments">
          {DEPLOYMENTS.map(({ site, title }, slide) => (
            <li key={site} className={slide === index ? 'is-active' : slide < index ? 'is-done' : undefined}>
              <button
                type="button"
                aria-label={`${site}: ${title.join(' ')}`}
                aria-current={slide === index ? 'true' : undefined}
                onClick={() => goTo(slide, slide > index ? 'next' : 'prev')}
              >
                {slide === index && (
                  // The fill doubles as the autoplay timer: when it finishes, advance.
                  <span
                    key={index}
                    style={{ animationDuration: `${AUTOPLAY_SECONDS}s` }}
                    onAnimationEnd={showNext}
                  />
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default RedlineDeployments
