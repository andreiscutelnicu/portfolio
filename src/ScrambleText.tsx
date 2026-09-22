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
 * The real text is always in the DOM for search/SEO/copy-paste; only its
 * visibility is swapped, via an aria-hidden decorative span carrying the
 * animation and a visually-hidden one holding the real text for screen
 * readers, so nobody hears glyphs mid-decrypt. */
function ScrambleText({
  text,
  className,
}: {
  text: string
  className?: string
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
    const id = setInterval(() => {
      frame += 1
      setDisplay(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            const revealAt = (i / text.length) * totalFrames
            return frame >= revealAt + totalFrames * 0.4 ? char : randomGlyph()
          })
          .join(''),
      )
      if (frame >= totalFrames * 1.4) {
        clearInterval(id)
        setDisplay(text)
      }
    }, 40)

    return () => clearInterval(id)
  }, [inView, reduceMotion, text])

  if (reduceMotion) {
    return <span className={className}>{text}</span>
  }

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{text}</span>
    </span>
  )
}

export default ScrambleText
