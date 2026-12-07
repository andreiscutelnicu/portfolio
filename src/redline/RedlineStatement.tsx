import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'

/**
 * Section 04. A tall section with a sticky stage: as it scrolls through, the
 * headline lines slide against each other and R-01 turns in front of them.
 * Progress is written to --progress (0 → 1); without motion it rests at 0.5.
 */
function RedlineStatement() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    let frameId = 0
    const update = () => {
      frameId = 0
      const { top, height } = section.getBoundingClientRect()
      const travel = height - window.innerHeight
      const progress = Math.min(1, Math.max(0, -top / travel))
      section.style.setProperty('--progress', progress.toFixed(4))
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
      section.style.removeProperty('--progress')
    }
  }, [prefersReducedMotion])

  return (
    <section
      className="redline-statement"
      id="statement"
      aria-labelledby="redline-statement-title"
      ref={sectionRef}
    >
      <div className="redline-statement__stage">
        <p className="redline-statement__label" aria-hidden="true">04 — STATEMENT</p>

        <h2 className="redline-statement__title" id="redline-statement-title">
          <span className="redline-statement__line" data-direction="right">The world doesn&rsquo;t</span>
          <span className="redline-statement__line is-outline" data-direction="left">wait for you</span>
          <span className="redline-statement__line" data-direction="right">to notice.</span>
        </h2>

        <figure className="redline-statement__product" aria-hidden="true">
          <img
            src="/redline/r01.webp"
            srcSet="/redline/r01-800.webp 800w, /redline/r01.webp 1400w"
            sizes="(max-width: 760px) 78vw, min(54vw, 84vh)"
            alt=""
            width="1400"
            height="1372"
            loading="lazy"
            decoding="async"
          />
          <span className="redline-statement__core" />
        </figure>

        <p className="redline-statement__copy">
          Every second, R-01 resolves 2.4 million new points of the world around
          it. Most of them, you will never see.
        </p>
        <p className="redline-statement__counter" aria-hidden="true">
          <span>SAMPLED</span> 2,400,000 / S
        </p>
      </div>
    </section>
  )
}

export default RedlineStatement
