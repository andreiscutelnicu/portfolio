import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import DecodeText from './DecodeText.tsx'

const STAGES = [
  { id: 'T.01', at: 0, label: 'ARMOUR SEALED', detail: '12 CERAMIC PLATES' },
  { id: 'T.02', at: 0.32, label: 'PLATES RELEASED', detail: 'MAGNETIC LATCH · 0.3\u00a0S' },
  { id: 'T.03', at: 0.58, label: 'CORE EXPOSED', detail: 'GRAVITIC DRIVE · SEALED' },
  { id: 'T.04', at: 0.86, label: 'FULL TEARDOWN', detail: '8 ACTUATOR PODS · 214\u00a0PARTS' },
] as const

const VIDEO_START = 0.06
const VIDEO_SPAN = 0.8
const EASE = 0.18
const STAGE_THRESHOLD_TOLERANCE = 0.01

function RedlineTeardown() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const readoutRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video || prefersReducedMotion) return

    let frameId = 0
    let target = 0
    let current = 0

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        loader.disconnect()
        video.preload = 'auto'
        video.load()
      },
      { rootMargin: '50% 0px' },
    )
    loader.observe(section)

    const render = () => {
      frameId = 0
      const { top, height } = section.getBoundingClientRect()
      const travel = height - window.innerHeight
      const progress = Math.min(1, Math.max(0, -top / travel))
      target = Math.min(1, Math.max(0, (progress - VIDEO_START) / VIDEO_SPAN))

      current += (target - current) * EASE
      if (Math.abs(target - current) < 0.001) current = target

      section.style.setProperty('--teardown', current.toFixed(4))
      if (readoutRef.current) {
        readoutRef.current.textContent = `${String(Math.round(current * 100)).padStart(3, '0')}%`
      }

      const { duration } = video
      if (duration && !video.seeking) {
        const time = current * (duration - 0.05)
        if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time
      }

      const visible = top < window.innerHeight * 0.6 && top > -height
      setStep(
        visible
          ? STAGES.filter(({ at }) => current + STAGE_THRESHOLD_TOLERANCE >= at).length
          : 0,
      )

      if (current !== target) frameId = window.requestAnimationFrame(render)
    }
    const requestRender = () => {
      if (!frameId) frameId = window.requestAnimationFrame(render)
    }

    requestRender()
    video.addEventListener('loadeddata', requestRender)
    video.addEventListener('seeked', requestRender)
    window.addEventListener('scroll', requestRender, { passive: true })
    window.addEventListener('resize', requestRender)
    return () => {
      window.cancelAnimationFrame(frameId)
      loader.disconnect()
      video.removeEventListener('loadeddata', requestRender)
      video.removeEventListener('seeked', requestRender)
      window.removeEventListener('scroll', requestRender)
      window.removeEventListener('resize', requestRender)
      section.style.removeProperty('--teardown')
    }
  }, [prefersReducedMotion])

  const activeStep = prefersReducedMotion ? STAGES.length : step

  const selectStage = (at: number) => {
    const section = sectionRef.current
    if (!section) return

    const travel = section.offsetHeight - window.innerHeight
    const progress = VIDEO_START + at * VIDEO_SPAN
    const target = window.scrollY + section.getBoundingClientRect().top + progress * travel

    window.scrollTo({
      top: Math.max(0, target),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      className={`redline-teardown${activeStep > 0 ? ' is-visible' : ''}${prefersReducedMotion ? ' is-static' : ''}`}
      id="teardown"
      aria-labelledby="redline-teardown-title"
      ref={sectionRef}
    >
      <div className="redline-teardown__stage">
        <figure className="redline-teardown__media" aria-hidden="true">
          {prefersReducedMotion ? (
            <img
              src="/redline/teardown-end.webp"
              alt=""
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <video
              ref={videoRef}
              src="/redline/teardown.mp4"
              poster="/redline/teardown-poster.webp"
              width="1280"
              height="720"
              muted
              playsInline
              disablePictureInPicture
              preload="none"
              tabIndex={-1}
            />
          )}
        </figure>

        <header className="redline-teardown__header">
          <p className="redline-eyebrow">
            <span>03</span> TEARDOWN
          </p>
          <h2 className="redline-teardown__title" id="redline-teardown-title">
            <span className="redline-reveal-line"><span>Built to be</span></span>
            <span className="redline-reveal-line"><span>taken apart.</span></span>
          </h2>
        </header>

        <ol className="redline-teardown__stages">
          {STAGES.map(({ id, at, label, detail }, index) => {
            const isActive = index < activeStep
            return (
              <li
                key={id}
                className={`redline-teardown__step${isActive ? ' is-active' : ''}`}
                style={{ '--index': index } as CSSProperties}
              >
                <button
                  className="redline-teardown__trigger"
                  type="button"
                  onClick={() => selectStage(at)}
                >
                  <span className="redline-teardown__id">{id}</span>
                  <span className="redline-teardown__label">
                    {isActive && !prefersReducedMotion ? (
                      <>
                        <span aria-hidden="true">
                          <DecodeText text={label} duration={500} />
                        </span>
                        <span className="redline-sr-only">{label}</span>
                      </>
                    ) : (
                      label
                    )}
                  </span>
                  <small>{detail}</small>
                </button>
              </li>
            )
          })}
        </ol>

        <p className="redline-teardown__copy">
          Twelve ceramic plates release on magnetic latches to expose eight
          actuator pods and a sealed core. Every module is field-replaceable in
          under four minutes.
        </p>

        <p className="redline-teardown__readout" aria-hidden="true">
          <span>DISASSEMBLY</span>
          <span ref={readoutRef}>{prefersReducedMotion ? '100%' : '000%'}</span>
          <i className="redline-teardown__rule" />
        </p>
      </div>
    </section>
  )
}

export default RedlineTeardown
