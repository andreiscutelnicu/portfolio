import { useCallback, useEffect, useMemo, useRef, type PointerEvent } from 'react'

const RIPPLE_CHARACTERS = '.,·-~+:;=*π┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789'
const WAVE_DURATION_MS = 1000
const GLYPH_FRAME_MS = 40
const WAVE_WIDTH = 3
const WAVE_BUFFER = 5

type Wave = { center: number; startedAt: number }

export function useTextRipple(text: string) {
  const characters = useMemo(() => Array.from(text), [text])
  const element = useRef<HTMLElement | null>(null)
  const originalWidth = useRef<string | null>(null)
  const waves = useRef<Wave[]>([])
  const frame = useRef<number | null>(null)
  const lastIndex = useRef(-1)
  const animationRef = useRef<(time: number) => void>(() => {})

  const restore = useCallback(() => {
    if (element.current && originalWidth.current !== null) {
      element.current.textContent = text
      element.current.style.width = originalWidth.current
      originalWidth.current = null
    }
  }, [text])

  const animate = useCallback(
    (time: number) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        waves.current = []
        restore()
        frame.current = null
        return
      }

      waves.current = waves.current.filter(
        (wave) => time - wave.startedAt < WAVE_DURATION_MS,
      )
      if (!waves.current.length) {
        restore()
        frame.current = null
        return
      }

      const output = characters
        .map((character, index) => {
          if (character === ' ') return character

          let next = character
          for (const wave of waves.current) {
            const age = time - wave.startedAt
            const distance = Math.abs(index - wave.center)
            const maxDistance = Math.max(
              wave.center,
              characters.length - wave.center - 1,
            )
            const intensity =
              (age / WAVE_DURATION_MS) * (maxDistance + WAVE_BUFFER) - distance

            if (intensity > 0 && intensity <= WAVE_WIDTH) {
              next =
                RIPPLE_CHARACTERS[
                  (distance * 3 + Math.floor(age / GLYPH_FRAME_MS)) %
                    RIPPLE_CHARACTERS.length
                ]
            }
          }
          return next
        })
        .join('')

      if (element.current && element.current.textContent !== output) {
        element.current.textContent = output
      }
      frame.current = requestAnimationFrame((nextTime) =>
        animationRef.current(nextTime),
      )
    },
    [characters, restore],
  )

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        (event.pointerType !== 'mouse' && event.pointerType !== 'pen')
      ) {
        return
      }

      const rect = event.currentTarget.getBoundingClientRect()
      if (rect.width === 0 || characters.length === 0) return

      const position = (event.clientX - rect.left) / rect.width
      const center = Math.max(
        0,
        Math.min(
          characters.length - 1,
          Math.round(position * (characters.length - 1)),
        ),
      )
      if (center === lastIndex.current) return
      lastIndex.current = center

      if (originalWidth.current === null) {
        element.current = event.currentTarget
        originalWidth.current = element.current.style.width
        element.current.style.width = `${rect.width}px`
      }

      waves.current.push({ center, startedAt: performance.now() })
      if (waves.current.length > 12) waves.current.shift()
      if (frame.current === null) {
        frame.current = requestAnimationFrame((time) =>
          animationRef.current(time),
        )
      }
    },
    [characters.length],
  )

  const onPointerLeave = useCallback(() => {
    lastIndex.current = -1
  }, [])

  useEffect(() => {
    animationRef.current = animate
    lastIndex.current = -1
    restore()
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      frame.current = null
      waves.current = []
      if (element.current && originalWidth.current !== null) {
        element.current.style.width = originalWidth.current
        originalWidth.current = null
      }
    }
  }, [animate, restore])

  return {
    onPointerEnter: onPointerMove,
    onPointerMove,
    onPointerLeave,
  }
}
