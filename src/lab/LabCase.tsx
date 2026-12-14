import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import LabDigitReel from './LabDigitReel.tsx'
import LabSpecimen from './LabSpecimen.tsx'
import { SPECIMENS } from './labCase.ts'
import { useMediaQuery } from './labMotion.ts'
import './LabCase.css'

const SWIPE = 48
const pad = (value: number) => String(value).padStart(2, '0')
const line = (order: number) => ({ '--i': order }) as CSSProperties

function LabCase() {
  const uid = useId()
  const [selection, setSelection] = useState({ index: 0, announce: false })
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const caseRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const swipeStart = useRef<number | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const tilting = finePointer && !reducedMotion

  const { index, announce } = selection
  const specimen = SPECIMENS[index]
  const count = SPECIMENS.length

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  useEffect(() => {
    const tab = tabRefs.current[index]
    const strip = tab?.parentElement
    if (!tab || !strip || strip.scrollWidth <= strip.clientWidth) return
    strip.scrollTo({
      left: tab.offsetLeft - parseFloat(getComputedStyle(strip).paddingLeft),
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }, [index, reducedMotion])

  function select(next: number, options: { announce?: boolean; focus?: boolean } = {}) {
    const target = (next + count) % count
    setSelection({ index: target, announce: options.announce ?? false })
    if (options.focus) tabRefs.current[target]?.focus()
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const moves: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: count - 1,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    select(moves[event.key], { focus: true })
  }

  function applyTilt() {
    frame.current = 0
    const node = caseRef.current
    if (!node) return
    node.style.setProperty('--tilt-x', pointer.current.x.toFixed(3))
    node.style.setProperty('--tilt-y', pointer.current.y.toFixed(3))
  }

  function tilt(x: number, y: number) {
    pointer.current = { x, y }
    if (!frame.current) frame.current = requestAnimationFrame(applyTilt)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!tilting || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    tilt(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    swipeStart.current = event.pointerType === 'mouse' ? null : event.clientX
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = swipeStart.current
    swipeStart.current = null
    if (start === null) return
    const distance = event.clientX - start
    if (Math.abs(distance) > SWIPE) select(index + (distance < 0 ? 1 : -1), { announce: true })
  }

  return (
    <div
      className={`lab-case${tilting ? ' is-tilting' : ''}`}
      style={{ '--active': index, '--count': count } as CSSProperties}
    >
      <div className="lab-case__register">
        <p className="lab-case__register-label" aria-hidden="true">
          Index
        </p>
        <div className="lab-case__tabs" role="tablist" aria-label="Specimens">
          <span className="lab-case__needle" aria-hidden="true" />
          {SPECIMENS.map((item, itemIndex) => (
            <button
              className="lab-case__tab"
              type="button"
              role="tab"
              key={item.kind}
              id={`${uid}-tab-${itemIndex}`}
              aria-selected={itemIndex === index}
              aria-controls={`${uid}-panel`}
              tabIndex={itemIndex === index ? 0 : -1}
              ref={(node) => {
                tabRefs.current[itemIndex] = node
              }}
              onClick={() => select(itemIndex)}
              onKeyDown={onTabKey}
            >
              <span className="lab-case__tab-number">{item.number}</span>
              <span className="lab-case__tab-name">{item.name}</span>
              <span className="lab-case__tab-family">{item.family}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="lab-case__panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${index}`}>
        <div className="lab-case__stage">
          <span className="lab-case__alcove" aria-hidden="true" />
          <div
            className="lab-case__cabinet"
            ref={caseRef}
            onPointerMove={onPointerMove}
            onPointerLeave={() => tilt(0, 0)}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipeStart.current = null
            }}
          >
            <span className="lab-case__cornice" aria-hidden="true" />
            <div className="lab-case__glass">
              <span className="lab-case__backboard" aria-hidden="true" />
              <span className="lab-case__lamp" key={`lamp-${index}`} aria-hidden="true" />
              <span className="lab-case__scale" aria-hidden="true" />
              <span className="lab-case__shelf" aria-hidden="true" />
              <span className="lab-case__shadow" key={`shadow-${index}`} aria-hidden="true" />
              {SPECIMENS.map((item, itemIndex) => (
                <div
                  className={`lab-case__object${itemIndex === index ? ' is-shown' : ''}`}
                  key={item.kind}
                  aria-hidden="true"
                >
                  <LabSpecimen kind={item.kind} />
                </div>
              ))}
              <span className="lab-case__sheen" aria-hidden="true" />
              <span className="lab-case__sweep" key={`sweep-${index}`} aria-hidden="true" />
            </div>
            <div className="lab-case__plinth" aria-hidden="true">
              <span className="lab-case__plaque">
                No. <LabDigitReel value={specimen.number} />
              </span>
            </div>
          </div>

          <div className="lab-case__controls">
            <button
              className="lab-case__step"
              type="button"
              aria-label="Previous specimen"
              onClick={() => select(index - 1, { announce: true })}
            >
              <span aria-hidden="true">←</span>
            </button>
            <p className="lab-case__count" aria-hidden="true">
              <span>{pad(index + 1)}</span>
              <span className="lab-case__count-rule" />
              <span>{pad(count)}</span>
            </p>
            <button
              className="lab-case__step"
              type="button"
              aria-label="Next specimen"
              onClick={() => select(index + 1, { announce: true })}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <article className="lab-case__card" aria-labelledby={`${uid}-name`}>
          <div className="lab-case__entry" key={specimen.kind}>
            <p className="lab-case__meta lab-case__line" style={line(0)}>
              No. {specimen.number} · {specimen.family}
            </p>
            <h3 className="lab-case__name lab-case__line" id={`${uid}-name`} style={line(1)}>
              {specimen.name}
            </h3>
            <p className="lab-case__summary lab-case__line" style={line(2)}>
              {specimen.summary}
            </p>
            <dl className="lab-case__specs">
              {specimen.specs.map(([label, value], specIndex) => (
                <div className="lab-case__line" style={line(3 + specIndex)} key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>

      <p className="lab-sr-only" aria-live="polite">
        {announce ? `${specimen.name}, specimen ${index + 1} of ${count}` : ''}
      </p>
    </div>
  )
}

export default LabCase
