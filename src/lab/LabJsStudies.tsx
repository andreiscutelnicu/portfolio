import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { flushSync } from 'react-dom'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import Study from './LabStudy.tsx'
import { glassBackdropLines, glassStep, morphCards, themeDefaults } from './labJsStudies.ts'
import { buildTheme, type ThemeMode } from './labTheme.ts'
import './LabJsStudies.css'

const clamp = (value: number, limit: number) => Math.min(limit, Math.max(-limit, value))

function GlassLens() {
  const stageRef = useRef<HTMLDivElement>(null)
  const lensRef = useRef<HTMLButtonElement>(null)
  const offset = useRef({ x: 0, y: 0 })
  const drag = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null)

  const place = (x: number, y: number) => {
    const stage = stageRef.current
    const lens = lensRef.current
    if (!stage || !lens) return
    const next = {
      x: clamp(x, (stage.clientWidth - lens.offsetWidth) / 2),
      y: clamp(y, (stage.clientHeight - lens.offsetHeight) / 2),
    }
    offset.current = next
    lens.style.setProperty('--x', `${next.x}px`)
    lens.style.setProperty('--y', `${next.y}px`)
  }

  useEffect(() => {
    const stage = stageRef.current
    const lens = lensRef.current
    if (!stage || !lens) return
    const observer = new ResizeObserver(() => {
      const x = clamp(offset.current.x, (stage.clientWidth - lens.offsetWidth) / 2)
      const y = clamp(offset.current.y, (stage.clientHeight - lens.offsetHeight) / 2)
      offset.current = { x, y }
      lens.style.setProperty('--x', `${x}px`)
      lens.style.setProperty('--y', `${y}px`)
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { pointerX: event.clientX, pointerY: event.clientY, ...offset.current }
  }

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const start = drag.current
    if (!start) return
    place(start.x + event.clientX - start.pointerX, start.y + event.clientY - start.pointerY)
  }

  const endDrag = () => {
    drag.current = null
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const distance = event.shiftKey ? glassStep.large : glassStep.small
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-distance, 0],
      ArrowRight: [distance, 0],
      ArrowUp: [0, -distance],
      ArrowDown: [0, distance],
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    place(offset.current.x + move[0], offset.current.y + move[1])
  }

  return (
    <div className="lab-glass" ref={stageRef}>
      <div className="lab-glass__backdrop" aria-hidden="true">
        <span className="lab-glass__orb lab-glass__orb--one" />
        <span className="lab-glass__orb lab-glass__orb--two" />
        <span className="lab-glass__orb lab-glass__orb--three" />
        {glassBackdropLines.map((line, index) => (
          <span className="lab-glass__line" key={index}>
            {line}
          </span>
        ))}
      </div>
      <button
        className="lab-glass__lens"
        type="button"
        ref={lensRef}
        aria-label="Glass pane. Drag it, or move it with the arrow keys."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
      />
    </div>
  )
}

function ThemeStudio() {
  const [hue, setHue] = useState<number>(themeDefaults.hue)
  const [vividness, setVividness] = useState<number>(themeDefaults.vividness)
  const [mode, setMode] = useState<ThemeMode>('light')
  const { tokens, checks } = buildTheme(hue, vividness, mode)
  const previewStyle = {
    '--t-background': tokens.background,
    '--t-surface': tokens.surface,
    '--t-text': tokens.text,
    '--t-muted': tokens.muted,
    '--t-accent': tokens.accent,
    '--t-on-accent': tokens.onAccent,
    '--t-accent-text': tokens.accentText,
  } as CSSProperties

  return (
    <div className="lab-theme">
      <div className="lab-theme__controls">
        <label className="lab-range">
          <span>
            Hue <output>{hue}°</output>
          </span>
          <input
            className="lab-theme__hue"
            type="range"
            min="0"
            max="359"
            value={hue}
            onChange={(event) => setHue(Number(event.target.value))}
          />
        </label>
        <label className="lab-range">
          <span>
            Vividness <output>{Math.round((vividness / 0.3) * 100)}%</output>
          </span>
          <input
            type="range"
            min="0"
            max="0.3"
            step="0.01"
            value={vividness}
            onChange={(event) => setVividness(Number(event.target.value))}
          />
        </label>
        <fieldset className="lab-control-segmented">
          <legend className="lab-sr-only">Mode</legend>
          {(['light', 'dark'] as const).map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="lab-theme-mode"
                value={option}
                checked={mode === option}
                onChange={() => setMode(option)}
              />
              <span>{option === 'light' ? 'Light' : 'Dark'}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="lab-theme__preview" style={previewStyle}>
        <div className="lab-theme__card">
          <p className="lab-theme__kicker">Preview</p>
          <p className="lab-theme__heading">One hue, a whole theme</p>
          <p className="lab-theme__body">
            Body copy sits on the background, and <strong>accent text</strong> picks up the hue.
          </p>
          <button className="lab-theme__button" type="button">
            Primary action
          </button>
        </div>
      </div>
      <ul className="lab-theme__checks" aria-label="Contrast checks">
        {checks.map((check) => (
          <li key={check.id}>
            <span className="lab-theme__sample" style={{ color: check.fg, background: check.bg }} aria-hidden="true">
              Aa
            </span>
            <span className="lab-theme__check-label">{check.label}</span>
            <span className="lab-theme__ratio">{check.ratio.toFixed(1)}:1</span>
            <span className={`lab-theme__badge${check.pass ? '' : ' lab-theme__badge--fail'}`}>
              {check.pass ? 'AA' : 'Fails AA'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function MorphGrid() {
  const [openId, setOpenId] = useState<string | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const cardRefs = useRef(new Map<string, HTMLButtonElement>())
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastOpened = useRef<string | null>(null)
  const open = morphCards.find((card) => card.id === openId)

  const change = (next: string | null) => {
    if (next) lastOpened.current = next
    const update = () => flushSync(() => setOpenId(next))
    if (prefersReducedMotion || !document.startViewTransition) update()
    else document.startViewTransition(update)
  }

  useEffect(() => {
    if (openId) closeRef.current?.focus()
    else if (lastOpened.current) cardRefs.current.get(lastOpened.current)?.focus()
  }, [openId])

  const names = (id: string) => ({
    media: { '--vt': `lab-morph-media-${id}` } as CSSProperties,
    title: { '--vt': `lab-morph-title-${id}` } as CSSProperties,
  })

  return (
    <div className="lab-morph">
      {open ? (
        <div className="lab-morph__detail">
          <span
            className="lab-morph__media"
            style={{ ...names(open.id).media, '--hue': open.hue } as CSSProperties}
            aria-hidden="true"
          />
          <div className="lab-morph__copy">
            <h4 className="lab-morph__title" style={names(open.id).title}>
              {open.title}
            </h4>
            <p>{open.text}</p>
            <button className="lab-morph__close" type="button" ref={closeRef} onClick={() => change(null)}>
              ← All cards
            </button>
          </div>
        </div>
      ) : (
        <ul className="lab-morph__grid">
          {morphCards.map((card) => (
            <li key={card.id}>
              <button
                className="lab-morph__card"
                type="button"
                ref={(node) => {
                  if (node) cardRefs.current.set(card.id, node)
                  return () => {
                    cardRefs.current.delete(card.id)
                  }
                }}
                onClick={() => change(card.id)}
              >
                <span
                  className="lab-morph__media"
                  style={{ ...names(card.id).media, '--hue': card.hue } as CSSProperties}
                  aria-hidden="true"
                />
                <span className="lab-morph__title" style={names(card.id).title}>
                  {card.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Spotlight() {
  const frame = useRef(0)
  const target = useRef({ x: 0, y: 0 })
  const litRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const stage = event.currentTarget
    const lit = litRef.current
    if (!lit) return
    const rect = lit.getBoundingClientRect()
    target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    stage.classList.add('is-tracking')
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      stage.style.setProperty('--x', `${target.current.x}px`)
      stage.style.setProperty('--y', `${target.current.y}px`)
    })
  }

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.classList.remove('is-tracking')
  }

  return (
    <div className="lab-spot" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <p className="lab-spot__text lab-spot__text--dim" aria-hidden="true">
        Light finds the words
      </p>
      <p className="lab-spot__text lab-spot__text--lit" ref={litRef}>Light finds the words</p>
    </div>
  )
}

function LabJsStudies() {
  return (
    <div className="lab-studies">
      <Study
        id="glass"
        eyebrow="backdrop-filter · pointer capture · arrow keys"
        title="Glass pane"
        note="Drag the pane over the busy backdrop, or focus it and use the arrow keys (Shift moves further). Blur, saturation and brightness all apply to what is behind it."
      >
        <GlassLens />
      </Study>
      <Study
        id="theme"
        eyebrow="OKLCH · gamut mapping · WCAG contrast"
        title="One-hue theme"
        note="Pick a hue and how vivid it is. The script builds every token in OKLCH, pulls colours back into sRGB, and checks each text pair against WCAG AA."
      >
        <ThemeStudio />
      </Study>
      <Study
        id="morph"
        eyebrow="View Transitions · view-transition-class · focus return"
        title="Card morph"
        note="Open a card and it grows into a detail view; close it and it shrinks back into place. Focus follows, and reduced motion swaps instantly."
      >
        <MorphGrid />
      </Study>
      <Study
        id="spot"
        eyebrow="mask-position · rAF · background-clip: text"
        title="Spotlight type"
        note="Move the pointer over the text to light it. Without a pointer, the light drifts on its own; with reduced motion the text is simply lit."
      >
        <Spotlight />
      </Study>
    </div>
  )
}

export default LabJsStudies
