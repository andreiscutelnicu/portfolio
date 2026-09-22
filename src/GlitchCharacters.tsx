import { useEffect, useRef, useState } from 'react'
import { useInView } from './useInView.ts'
import { usePrefersReducedMotion } from './usePrefersReducedMotion.ts'

const GLYPHS =
  '01アイウエオカキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*+-/<>'

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
}

function scramble(text: string) {
  return text.replace(/\S/g, randomGlyph)
}

/** A terminal "decrypt" effect: scrambled glyphs resolve into the real text,
 * left to right, once the element scrolls into view. Runs once.
 *
 * Always renders with the `glitch-characters` class on the outer span, so
 * it's easy to find and remove: to drop the effect from any one spot, just
 * swap `<GlitchCharacters text={x} />` back for plain `{x}` there -- no
 * other place needs to change.
 *
 * The real text is always in the DOM for search/SEO/copy-paste, via a
 * visually-hidden span; only a decorative aria-hidden span animates, so
 * screen readers never hear glyphs mid-decrypt. */
function GlitchCharacters({
  text,
  className,
  delay = 0,
}: {
  text: string
  className?: string
  delay?: number
}) {
  const reduceMotion = usePrefersReducedMotion()
  const { ref, inView } = useInView<HTMLSpanElement>(0.4)
  const [display, setDisplay] = useState(() => scramble(text))
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current || reduceMotion) return
    started.current = true

    const totalFrames = 18
    let frame = 0
    let intervalId: ReturnType<typeof setInterval> | undefined
    let timeoutId: ReturnType<typeof setTimeout> | undefined
    let lastScrollY = window.scrollY
    let lastScrollTime = performance.now()

    const startAnimation = () => {
      intervalId = setInterval(() => {
        frame += 1
        setDisplay(
          text
            .split('')
            .map((char, i) => {
              if (char === ' ') return ' '
              const revealAt = (i / text.length) * totalFrames
              return frame >= revealAt + totalFrames * 0.4
                ? char
                : randomGlyph()
            })
            .join(''),
        )
        if (frame >= totalFrames * 1.4) {
          if (intervalId) clearInterval(intervalId)
          setDisplay(text)
        }
      }, 40)
    }

    const handleScroll = () => {
      const now = performance.now()
      const elapsed = Math.max(now - lastScrollTime, 1)
      const velocity = Math.abs(window.scrollY - lastScrollY) / elapsed
      lastScrollY = window.scrollY
      lastScrollTime = now

      // Keep the stagger during normal scrolling; fast jumps skip a long wait.
      if (timeoutId && velocity > 2) {
        clearTimeout(timeoutId)
        timeoutId = undefined
        startAnimation()
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    if (delay > 0) {
      timeoutId = setTimeout(() => {
        timeoutId = undefined
        startAnimation()
      }, delay)
    } else {
      startAnimation()
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      if (intervalId) clearInterval(intervalId)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [delay, inView, reduceMotion, text])

  const classes = ['glitch-characters', className].filter(Boolean).join(' ')

  if (reduceMotion) {
    return <span className={classes}>{text}</span>
  }

  return (
    <span ref={ref} className={classes}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{text}</span>
    </span>
  )
}

export default GlitchCharacters
