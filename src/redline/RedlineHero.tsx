import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import DecodeText from './DecodeText.tsx'

const HEADLINE = 'PERCEPTION IS NO LONGER A LIMITATION.'

/** Points of interest on the product image, as percentages of the image box. */
const CALLOUTS = [
  { id: '01', label: 'OPTICAL CORE', detail: 'Ø 84 MM · 12-ELEMENT ARRAY', x: 73.2, y: 50.7, side: 'right' },
  { id: '02', label: 'PREDICTIVE MODULE', detail: 'NEURAL LATTICE · 4.1 PFLOPS', x: 60, y: 18.2, side: 'right' },
  { id: '03', label: 'TELEMETRY PORT', detail: 'SEALED · IP69K', x: 8.9, y: 51, side: 'left' },
] as const

/** Maps pointer position over the hero to a believable tracking readout. */
function formatTracking(x: number, y: number) {
  const azimuth = (214.6 + x * 38).toFixed(1)
  const elevation = (-y * 21).toFixed(1)
  const range = (3.82 + Math.hypot(x, y) * 0.9).toFixed(2)
  return { azimuth: `${azimuth}°`, elevation: `${elevation}°`, range: `${range} M` }
}

const INITIAL_TRACKING = formatTracking(0, 0)

function RedlineHero() {
  const stageRef = useRef<HTMLDivElement>(null)
  const azimuthRef = useRef<HTMLElement>(null)
  const elevationRef = useRef<HTMLElement>(null)
  const rangeRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  function trackPointer(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1

    stageRef.current?.style.setProperty('--redline-tilt-x', `${y * -7}deg`)
    stageRef.current?.style.setProperty('--redline-tilt-y', `${x * 9}deg`)

    // Written straight to the DOM: these change on every pointer move.
    const tracking = formatTracking(x, y)
    if (azimuthRef.current) azimuthRef.current.textContent = tracking.azimuth
    if (elevationRef.current) elevationRef.current.textContent = tracking.elevation
    if (rangeRef.current) rangeRef.current.textContent = tracking.range
  }

  function releasePointer() {
    stageRef.current?.style.removeProperty('--redline-tilt-x')
    stageRef.current?.style.removeProperty('--redline-tilt-y')
  }

  return (
    <section
      className="redline-hero"
      id="overview"
      aria-labelledby="redline-hero-title"
      onPointerMove={trackPointer}
      onPointerLeave={releasePointer}
    >
      <div className="redline-hero__frame" aria-hidden="true" />

      <p className="redline-hero__classification" aria-hidden="true">
        CLASSIFIED — PROTOTYPE UNIT 004 / 012
      </p>

      <div className="redline-hero__stage" ref={stageRef}>
        <div className="redline-hero__scanline" aria-hidden="true" />
        <figure className="redline-hero__product">
          <img
            src="/redline/r01.webp"
            srcSet="/redline/r01-800.webp 800w, /redline/r01.webp 1400w"
            sizes="(max-width: 760px) 94vw, min(62vh, 52vw)"
            alt="REDLINE R-01: a faceted black machined sphere with a large optical sensor ringed in red."
            width="1400"
            height="1372"
            fetchPriority="high"
          />
          <span className="redline-hero__shade" aria-hidden="true" />
          <span className="redline-hero__core" aria-hidden="true" />
          <span className="redline-hero__scan" aria-hidden="true" />

          {CALLOUTS.map(({ id, label, detail, x, y, side }, index) => (
            <span
              key={id}
              className={`redline-callout redline-callout--${side}`}
              style={{ '--x': `${x}%`, '--y': `${y}%`, '--delay': `${1.6 + index * 0.25}s` } as CSSProperties}
              aria-hidden="true"
            >
              <span className="redline-callout__label">
                <span className="redline-callout__id">{id}</span>
                <DecodeText text={label} delay={1900 + index * 250} />
                <small>
                  <DecodeText text={detail} delay={2100 + index * 250} duration={900} />
                </small>
              </span>
            </span>
          ))}
        </figure>
        <div className="redline-hero__floor" aria-hidden="true" />
      </div>

      <dl className="redline-hero__tracking" aria-label="Sensor tracking">
        <dt>TRACKING</dt>
        <dd>
          <span>AZ</span> <b ref={azimuthRef}>{INITIAL_TRACKING.azimuth}</b>
        </dd>
        <dd>
          <span>EL</span> <b ref={elevationRef}>{INITIAL_TRACKING.elevation}</b>
        </dd>
        <dd>
          <span>RNG</span> <b ref={rangeRef}>{INITIAL_TRACKING.range}</b>
        </dd>
      </dl>

      <div className="redline-hero__content">
        <h1 className="redline-hero__title" id="redline-hero-title" aria-label={HEADLINE}>
          {HEADLINE.split(' ').map((word, index) => (
            <span className="redline-hero__word" key={`${word}-${index}`} aria-hidden="true">
              <span style={{ '--index': index } as CSSProperties}>{word}</span>
            </span>
          ))}
        </h1>

        <div className="redline-hero__intro">
          <p>
            Introducing R-01. Autonomous environmental intelligence engineered
            to see beyond the obvious.
          </p>
          <div className="redline-hero__actions">
            <a className="redline-button" href="#early-access">
              <span>Request early access</span>
              <span className="redline-button__arrow" aria-hidden="true">→</span>
            </a>
            <a className="redline-hero__secondary" href="#anatomy">
              <DecodeText text="VIEW ANATOMY" delay={1400} /> <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RedlineHero
