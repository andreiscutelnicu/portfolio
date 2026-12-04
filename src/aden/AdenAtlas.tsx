import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'

/** Section 01. Its copy reveals through the page's data-reveal system; it adds
 * a scroll-linked rule marker and a water ripple on the heading. */
function AdenAtlas() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const noiseRef = useRef<SVGFETurbulenceElement>(null)
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  // Slide the rule's marker along as the section scrolls through the viewport.
  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    let frameId = 0
    const update = () => {
      frameId = 0
      const { top, height } = section.getBoundingClientRect()
      const viewport = window.innerHeight
      const passed = (viewport - top) / (viewport + height)
      const progress = Math.min(1, Math.max(0, (passed - 0.2) / 0.55))
      section.style.setProperty('--aden-atlas-progress', progress.toFixed(4))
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
  }, [prefersReducedMotion])

  // Scrolling stirs the heading like water over the causeway: an SVG
  // displacement filter whose strength follows scroll speed and settles once
  // scrolling stops. The filter is only attached while the water is moving.
  useEffect(() => {
    const heading = headingRef.current
    const noise = noiseRef.current
    const displacement = displacementRef.current
    if (!heading || !noise || !displacement || prefersReducedMotion) return

    let strength = 0
    let frameId = 0
    let lastScrollY = window.scrollY
    let lastScrollTime = performance.now()

    const still = () => {
      displacement.setAttribute('scale', '0')
      heading.style.filter = ''
    }

    const tick = (now: number) => {
      strength *= 0.95
      if (strength < 0.02) {
        strength = 0
        frameId = 0
        still()
        return
      }

      // Two out-of-step sine waves keep the ripples drifting without repeating.
      const drift = now / 1000
      heading.style.filter = 'url(#aden-atlas-ripple)'
      noise.setAttribute(
        'baseFrequency',
        `${0.004 + Math.sin(drift * 0.8) * 0.0015} ${0.05 + Math.sin(drift * 1.3) * 0.012}`,
      )
      displacement.setAttribute('scale', (strength * 26).toFixed(2))
      frameId = window.requestAnimationFrame(tick)
    }

    const handleScroll = () => {
      const now = performance.now()
      const speed = Math.abs(window.scrollY - lastScrollY) / Math.max(16, now - lastScrollTime)
      lastScrollY = window.scrollY
      lastScrollTime = now
      // sqrt lifts normal scroll speeds into a clearly visible range.
      strength = Math.max(strength, Math.min(1, Math.sqrt(speed / 1.2)))
      if (!frameId && strength > 0.02) frameId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', handleScroll)
      still()
    }
  }, [prefersReducedMotion])

  return (
    <section
      className="aden-atlas"
      id="atlas"
      aria-labelledby="aden-atlas-title"
      data-reveal="atlas"
      ref={sectionRef}
    >
      <svg className="aden-atlas__filters" aria-hidden="true" focusable="false">
        <filter
          id="aden-atlas-ripple"
          x="-5%"
          y="-20%"
          width="110%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            ref={noiseRef}
            type="fractalNoise"
            baseFrequency="0.004 0.05"
            numOctaves="2"
            seed="7"
          />
          <feDisplacementMap
            ref={displacementRef}
            in="SourceGraphic"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div className="aden-atlas__index">
        <span>01</span>
        <span>THE SHAPE OF ABSENCE</span>
      </div>
      <div className="aden-atlas__body">
        <h2 id="aden-atlas-title" ref={headingRef}>
          <span className="aden-atlas__line">
            <span>A civilization</span>
          </span>
          <span className="aden-atlas__line">
            <em>without an end.</em>
          </span>
        </h2>
        <div className="aden-atlas__note">
          <p>
            They raised their monuments before there were names for stone.
            No road leads here. No map agrees on the way back.
          </p>
          <a href="#relics">
            Read the fragments <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="aden-atlas__rule" aria-hidden="true">
        <span />
      </div>
      <p className="aden-atlas__caption">
        SOME PLACES DO NOT WANT TO BE FOUND.
      </p>
    </section>
  )
}

export default AdenAtlas
