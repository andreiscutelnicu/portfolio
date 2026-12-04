import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'

const GLYPHS = '0123456789ABCDEFX#/+-'

type DecodeTextProps = {
  text: string
  /** Milliseconds before decoding starts. */
  delay?: number
  /** Milliseconds for the whole string to resolve, left to right. */
  duration?: number
}

/** Monospace text that resolves from placeholder glyphs into its real value.
 * Screen readers get the final text immediately. */
function DecodeText({ text, delay = 0, duration = 700 }: DecodeTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [output, setOutput] = useState(() => text.replace(/\S/g, '_'))

  useEffect(() => {
    if (prefersReducedMotion) return

    let frameId = 0
    let startedAt = 0
    const decode = (now: number) => {
      startedAt ||= now
      const progress = Math.min(1, (now - startedAt) / duration)
      const resolved = Math.floor(progress * text.length)

      setOutput(
        Array.from(text, (character, index) => {
          if (index < resolved || character === ' ') return character
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        }).join(''),
      )
      if (progress < 1) frameId = window.requestAnimationFrame(decode)
    }

    const timeoutId = window.setTimeout(() => {
      frameId = window.requestAnimationFrame(decode)
    }, delay)

    return () => {
      window.clearTimeout(timeoutId)
      window.cancelAnimationFrame(frameId)
    }
  }, [text, delay, duration, prefersReducedMotion])

  return (
    <>
      <span className="redline-sr-only">{text}</span>
      <span aria-hidden="true">{prefersReducedMotion ? text : output}</span>
    </>
  )
}

export default DecodeText
