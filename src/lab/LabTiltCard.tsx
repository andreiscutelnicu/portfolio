import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import LabDigitReel from './LabDigitReel.tsx'
import { TILT_ITEMS } from './labTiltCard.ts'
import { useMediaQuery } from './labMotion.ts'
import './LabTiltCard.css'

const SWIPE = 48
const pad = (value: number) => String(value).padStart(2, '0')
const line = (order: number) => ({ '--i': order }) as CSSProperties

function LabTiltCard() {
  const uid = useId()
  const [selection, setSelection] = useState({ index: 0, announce: false })
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const cardRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const pointer = useRef({ x: 0, y: 0, glare: 0 })
  const swipeStart = useRef<number | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const tilting = finePointer && !reducedMotion

  const { index, announce } = selection
  const item = TILT_ITEMS[index]
  const count = TILT_ITEMS.length

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function select(next: number, options: { announce?: boolean; focus?: boolean } = {}) {
    const target = (next + count) % count
    setSelection({ index: target, announce: options.announce ?? false })
    if (options.focus) tabRefs.current[target]?.focus()
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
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
    const node = cardRef.current
    if (!node) return
    const { x, y, glare } = pointer.current
    node.style.setProperty('--tilt-x', x.toFixed(3))
    node.style.setProperty('--tilt-y', y.toFixed(3))
    node.style.setProperty('--glare', String(glare))
  }

  function tilt(x: number, y: number, glare: number) {
    pointer.current = { x, y, glare }
    if (!frame.current) frame.current = requestAnimationFrame(applyTilt)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!tilting || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    tilt(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1, 1)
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
    <div className="lab-tilt" style={{ '--active': index, '--count': count } as CSSProperties}>
      <div className="lab-tilt__tabs" role="tablist" aria-label="Items">
        <span className="lab-tilt__indicator" aria-hidden="true" />
        {TILT_ITEMS.map((option, optionIndex) => (
          <button
            className="lab-tilt__tab"
            type="button"
            role="tab"
            key={option.shape}
            id={`${uid}-tab-${optionIndex}`}
            aria-selected={optionIndex === index}
            aria-controls={`${uid}-panel`}
            tabIndex={optionIndex === index ? 0 : -1}
            ref={(node) => {
              tabRefs.current[optionIndex] = node
            }}
            onClick={() => select(optionIndex)}
            onKeyDown={onTabKey}
          >
            {option.name}
          </button>
        ))}
      </div>

      <div className="lab-tilt__panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${index}`}>
        <div className="lab-tilt__stage">
          <div
            className="lab-tilt__card"
            ref={cardRef}
            style={{ '--from': item.from, '--to': item.to } as CSSProperties}
            onPointerMove={onPointerMove}
            onPointerLeave={() => tilt(0, 0, 0)}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipeStart.current = null
            }}
          >
            {TILT_ITEMS.map((option, optionIndex) => (
              <span
                key={option.shape}
                className={`lab-tilt__shape lab-tilt__shape--${option.shape}${optionIndex === index ? ' is-shown' : ''}`}
                aria-hidden="true"
              />
            ))}
            <span className="lab-tilt__number" aria-hidden="true">
              <LabDigitReel value={item.number} />
            </span>
            <span className="lab-tilt__glare" aria-hidden="true" />
          </div>

          <div className="lab-tilt__controls">
            <button
              className="lab-tilt__step"
              type="button"
              aria-label="Previous item"
              onClick={() => select(index - 1, { announce: true })}
            >
              <span aria-hidden="true">←</span>
            </button>
            <p className="lab-tilt__count" aria-hidden="true">
              {pad(index + 1)} / {pad(count)}
            </p>
            <button
              className="lab-tilt__step"
              type="button"
              aria-label="Next item"
              onClick={() => select(index + 1, { announce: true })}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="lab-tilt__entry" key={item.shape}>
          <p className="lab-tilt__meta lab-tilt__line" style={line(0)}>
            Item {pad(index + 1)}
          </p>
          <h3 className="lab-tilt__name lab-tilt__line" style={line(1)}>
            {item.name}
          </h3>
          <p className="lab-tilt__summary lab-tilt__line" style={line(2)}>
            {item.summary}
          </p>
          <dl className="lab-tilt__specs">
            {item.specs.map(([label, value], specIndex) => (
              <div className="lab-tilt__line" style={line(3 + specIndex)} key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="lab-sr-only" aria-live="polite">
        {announce ? `${item.name}, item ${index + 1} of ${count}` : ''}
      </p>
    </div>
  )
}

export default LabTiltCard
