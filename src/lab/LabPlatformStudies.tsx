import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Study from './LabStudy.tsx'
import {
  cornerDefaults,
  cornerShapes,
  fanBounds,
  proximityAxes,
  proximityWord,
  springControls,
  springDefaults,
  stuckGroups,
} from './labPlatformStudies.ts'
import { springEasing, type Spring } from './labSpring.ts'
import './LabPlatformStudies.css'

function CornerShapes() {
  const [radius, setRadius] = useState<number>(cornerDefaults.radius)
  const [k, setK] = useState<number>(cornerDefaults.k)

  return (
    <div className="lab-corners" style={{ '--radius': `${radius}px`, '--k': k } as CSSProperties}>
      <ul className="lab-corners__tiles">
        {cornerShapes.map((shape) => (
          <li key={shape.id}>
            <span className="lab-corners__tile" style={{ '--shape': shape.value } as CSSProperties} />
            <code>{shape.label}</code>
          </li>
        ))}
      </ul>
      <div className="lab-corners__controls">
        <label className="lab-range">
          <span>
            Radius <output>{radius}px</output>
          </span>
          <input type="range" min="0" max="56" value={radius} onChange={(event) => setRadius(Number(event.target.value))} />
        </label>
        <label className="lab-range">
          <span>
            k <output>{k.toFixed(1)}</output>
          </span>
          <input
            type="range"
            min="-3"
            max="4"
            step="0.1"
            value={k}
            onChange={(event) => setK(Number(event.target.value))}
          />
        </label>
      </div>
      <p className="lab-support-note lab-support-note--corners">
        This browser has no corner-shape yet, so every tile falls back to plain rounded corners.
      </p>
    </div>
  )
}

function FanDeck() {
  const [count, setCount] = useState<number>(fanBounds.start)

  return (
    <div className="lab-fan">
      <ol className="lab-fan__deck" aria-label="Fanned cards">
        {Array.from({ length: count }, (_, index) => (
          <li
            className="lab-fan__card"
            key={index}
            style={{ '--fallback-i': index + 1, '--fallback-n': count } as CSSProperties}
          >
            {index + 1}
          </li>
        ))}
      </ol>
      <div className="lab-fan__controls">
        <button
          className="lab-button"
          type="button"
          onClick={() => setCount((value) => value - 1)}
          disabled={count <= fanBounds.min}
        >
          Remove card
        </button>
        <p className="lab-fan__count" aria-live="polite">
          {count} cards
        </p>
        <button
          className="lab-button"
          type="button"
          onClick={() => setCount((value) => value + 1)}
          disabled={count >= fanBounds.max}
        >
          Add card
        </button>
      </div>
    </div>
  )
}

function SpringLab() {
  const [spring, setSpring] = useState<Spring>(springDefaults)
  const [atEnd, setAtEnd] = useState(false)
  const { easing, duration, points } = springEasing(spring)
  const plot = points.map((value, index) => `${(index / (points.length - 1)) * 100},${56 - value * 40}`).join(' ')

  return (
    <div className="lab-spring" style={{ '--easing': easing, '--duration': `${duration}ms` } as CSSProperties}>
      <svg className="lab-spring__plot" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" x2="100" y1="56" y2="56" />
        <line x1="0" x2="100" y1="16" y2="16" />
        <polyline points={plot} />
      </svg>
      <div className={`lab-spring__tracks${atEnd ? ' is-at-end' : ''}`} aria-hidden="true">
        {(['spring', 'ease-out'] as const).map((kind) => (
          <div className="lab-spring__track" key={kind}>
            <span className="lab-spring__track-label">{kind}</span>
            <span className="lab-spring__lane">
              <span className={`lab-spring__dot lab-spring__dot--${kind}`} />
            </span>
          </div>
        ))}
      </div>
      <div className="lab-spring__controls">
        {springControls.map((control) => (
          <label className="lab-range" key={control.key}>
            <span>
              {control.label} <output>{spring[control.key]}</output>
            </span>
            <input
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={spring[control.key]}
              onChange={(event) => setSpring((value) => ({ ...value, [control.key]: Number(event.target.value) }))}
            />
          </label>
        ))}
      </div>
      <div className="lab-spring__footer">
        <button className="lab-button lab-button--solid" type="button" onClick={() => setAtEnd((value) => !value)}>
          Play
        </button>
        <code className="lab-spring__code">
          {duration}ms {easing.slice(0, 34)}…)
        </code>
      </div>
    </div>
  )
}

function Proximity() {
  const letterRefs = useRef<HTMLSpanElement[]>([])
  const centers = useRef<{ x: number; y: number }[]>([])
  const frame = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const reach = useRef(1)

  useEffect(() => {
    let cancelled = false
    document.fonts.load(`${proximityAxes.weight[1]} 1em Archivo`, proximityWord).then(() => {
      if (cancelled) return
      for (const letter of letterRefs.current) {
        letter.style.width = ''
        letter.style.setProperty('--w', String(proximityAxes.weight[1]))
        letter.style.setProperty('--s', `${proximityAxes.stretch[1]}%`)
      }
      const widths = letterRefs.current.map(
        (letter) => letter.getBoundingClientRect().width / parseFloat(getComputedStyle(letter).fontSize),
      )
      letterRefs.current.forEach((letter, index) => {
        letter.style.width = `${widths[index].toFixed(3)}em`
        letter.style.removeProperty('--w')
        letter.style.removeProperty('--s')
      })
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(frame.current)
    }
  }, [])

  const measure = () => {
    const first = letterRefs.current[0]
    if (first) reach.current = parseFloat(getComputedStyle(first).fontSize) * proximityAxes.radius
    centers.current = letterRefs.current.map((letter) => {
      const rect = letter.getBoundingClientRect()
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    })
  }

  const paint = () => {
    frame.current = 0
    const [minWeight, maxWeight] = proximityAxes.weight
    const [minStretch, maxStretch] = proximityAxes.stretch
    letterRefs.current.forEach((letter, index) => {
      const center = centers.current[index]
      if (!center) return
      const pull = Math.max(0, 1 - Math.hypot(pointer.current.x - center.x, pointer.current.y - center.y) / reach.current)
      letter.style.setProperty('--w', String(Math.round(minWeight + (maxWeight - minWeight) * pull)))
      letter.style.setProperty('--s', `${(minStretch + (maxStretch - minStretch) * pull).toFixed(1)}%`)
    })
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    pointer.current = { x: event.clientX, y: event.clientY }
    if (!frame.current) frame.current = requestAnimationFrame(paint)
  }

  const handlePointerLeave = () => {
    cancelAnimationFrame(frame.current)
    frame.current = 0
    for (const letter of letterRefs.current) {
      letter.style.removeProperty('--w')
      letter.style.removeProperty('--s')
    }
  }

  return (
    <div
      className="lab-proximity"
      onPointerEnter={measure}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <p className="lab-proximity__word">
        <span className="lab-sr-only">{proximityWord}</span>
        {[...proximityWord].map((letter, index) => (
          <span
            className="lab-proximity__letter"
            key={index}
            aria-hidden="true"
            ref={(node) => {
              if (node) letterRefs.current[index] = node
            }}
          >
            {letter}
          </span>
        ))}
      </p>
    </div>
  )
}

function StuckHeaders() {
  return (
    <div className="lab-stuck">
      <div className="lab-stuck__scroller" tabIndex={0} role="region" aria-label="Notifications, scrollable">
        {stuckGroups.map((group) => (
          <section className="lab-stuck__group" key={group.title} aria-label={group.title}>
            <div className="lab-stuck__header">
              <div className="lab-stuck__bar">
                <h4 className="lab-stuck__title">{group.title}</h4>
                <span className="lab-stuck__count">{group.items.length}</span>
              </div>
            </div>
            <ul className="lab-stuck__list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="lab-support-note lab-support-note--stuck">
        This browser has no scroll-state queries yet: the headers still stick, but don&apos;t change when they do.
      </p>
    </div>
  )
}

function LabPlatformStudies() {
  return (
    <div className="lab-studies">
      <Study
        id="corners"
        eyebrow="corner-shape · superellipse()"
        title="Corner shapes"
        note="Same border-radius, different corner geometry. The border and shadow follow the shape, which used to take an SVG or a clip-path that cut both off."
      >
        <CornerShapes />
      </Study>
      <Study
        id="fan"
        eyebrow="sibling-index() · sibling-count() · @starting-style"
        title="Self-arranging fan"
        note="Each card works out its own angle and colour from its position among its siblings. Add or remove cards and the rest re-fan; React only renders the list."
      >
        <FanDeck />
      </Study>
      <Study
        id="spring"
        eyebrow="linear() easing · spring simulation"
        title="Spring easing"
        note="A small simulation turns stiffness, damping and mass into a linear() curve, so a plain CSS transition moves like a spring. Compare it with ease-out."
      >
        <SpringLab />
      </Study>
      <Study
        id="proximity"
        eyebrow="variable font axes · wght + wdth · rAF"
        title="Proximity type"
        note="Each letter grows heavier and wider as the pointer gets close. Letter boxes are sized for the widest state first, so nothing around them moves."
      >
        <Proximity />
      </Study>
      <Study
        id="stuck"
        eyebrow="container-type: scroll-state · stuck"
        title="Headers that know they're stuck"
        note="Scroll the list. Each sticky header restyles itself only while it is stuck, using a container query instead of a scroll listener."
      >
        <StuckHeaders />
      </Study>
    </div>
  )
}

export default LabPlatformStudies
