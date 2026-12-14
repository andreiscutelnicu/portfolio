import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { KNOB_OPTIONS, KNOB_STEP, optionAt } from './labKnob.ts'
import './LabKnob.css'

function pointerAngle(event: PointerEvent<Element>, element: Element) {
  const { left, top, width, height } = element.getBoundingClientRect()
  const x = event.clientX - (left + width / 2)
  const y = event.clientY - (top + height / 2)
  return (Math.atan2(y, x) * 180) / Math.PI + 90
}

function LabKnob() {
  const knobRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<number | null>(null)
  const [rotation, setRotation] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const index = optionAt(rotation)
  const option = KNOB_OPTIONS[index]

  useEffect(() => {
    const knob = knobRef.current
    if (!knob) return
    const blockScroll = (event: TouchEvent) => event.preventDefault()
    knob.addEventListener('touchstart', blockScroll, { passive: false })
    return () => knob.removeEventListener('touchstart', blockScroll)
  }, [])

  function select(next: number) {
    const target = next * KNOB_STEP
    const turn = ((((target - rotation) % 360) + 540) % 360) - 180
    setRotation(rotation + turn)
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = pointerAngle(event, event.currentTarget)
    setIsDragging(true)
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current === null) return
    const angle = pointerAngle(event, event.currentTarget)
    const delta = ((angle - dragRef.current + 540) % 360) - 180
    dragRef.current = angle
    setRotation((current) => current + delta)
  }

  function endDrag() {
    if (dragRef.current === null) return
    dragRef.current = null
    setIsDragging(false)
    setRotation((current) => Math.round(current / KNOB_STEP) * KNOB_STEP)
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }
    if (event.key === 'Home') select(0)
    else if (event.key === 'End') select(KNOB_OPTIONS.length - 1)
    else if (event.key in moves) select((index + moves[event.key] + KNOB_OPTIONS.length) % KNOB_OPTIONS.length)
    else return
    event.preventDefault()
  }

  return (
    <div
      className={`lab-knob${isDragging ? ' is-dragging' : ''}`}
      style={{ '--rotation': `${rotation}deg`, '--swatch': option.hex } as CSSProperties}
    >
      <div className="lab-knob__dial">
        {KNOB_OPTIONS.map(({ name, hex }, optionIndex) => (
          <button
            key={name}
            type="button"
            className="lab-knob__option"
            style={{ '--angle': `${optionIndex * KNOB_STEP}deg`, '--dot': hex } as CSSProperties}
            aria-pressed={optionIndex === index}
            onClick={() => select(optionIndex)}
          >
            {name}
          </button>
        ))}
        <div
          ref={knobRef}
          className="lab-knob__knob"
          role="slider"
          tabIndex={0}
          aria-label="Colour"
          aria-valuemin={1}
          aria-valuemax={KNOB_OPTIONS.length}
          aria-valuenow={index + 1}
          aria-valuetext={option.name}
          onKeyDown={handleKey}
          onPointerDown={startDrag}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <span className="lab-knob__cap" aria-hidden="true">
            <span className="lab-knob__dot" />
          </span>
        </div>
      </div>

      <div className="lab-knob__preview">
        <span className="lab-knob__swatch" aria-hidden="true" />
        <p className="lab-knob__label">Selected</p>
        <div aria-live="polite" aria-atomic="true">
          <p className="lab-knob__name">{option.name}</p>
          <p className="lab-knob__hex">{option.hex}</p>
        </div>
        <p className="lab-knob__hint">Drag the knob, use the arrow keys or pick a label.</p>
      </div>
    </div>
  )
}

export default LabKnob
