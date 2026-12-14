import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { useInView } from '../useInView.ts'
import LabDecode from './LabDecode.tsx'
import LabDialView from './LabDialView.tsx'
import { DIAL_MODES, DIAL_STEP, DIAL_TICKS, modeAt } from './labDial.ts'
import './LabDial.css'

const pad = (value: number, length = 2) => String(value).padStart(length, '0')

function pointerAngle(event: PointerEvent<Element>, svg: SVGSVGElement) {
  const { left, top, width, height } = svg.getBoundingClientRect()
  const x = event.clientX - (left + width / 2)
  const y = event.clientY - (top + height / 2)
  return (Math.atan2(y, x) * 180) / Math.PI + 90
}

function LabDial() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const svgRef = useRef<SVGSVGElement>(null)
  const gripRef = useRef<SVGCircleElement>(null)
  const dragRef = useRef<number | null>(null)
  const [rotation, setRotation] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [preview, setPreview] = useState<number | null>(null)
  const mode = modeAt(rotation)
  const { name, description, readouts } = DIAL_MODES[mode]
  const bearing = Math.round(((-rotation % 360) + 360) % 360)

  useEffect(() => {
    const grip = gripRef.current
    if (!grip) return
    const blockScroll = (event: TouchEvent) => event.preventDefault()
    grip.addEventListener('touchstart', blockScroll, { passive: false })
    return () => grip.removeEventListener('touchstart', blockScroll)
  }, [])

  function selectMode(index: number) {
    const target = -index * DIAL_STEP
    const turn = ((((target - rotation) % 360) + 540) % 360) - 180
    setRotation(rotation + turn)
  }

  function startDrag(event: PointerEvent<SVGCircleElement>) {
    if (!svgRef.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = pointerAngle(event, svgRef.current)
    setIsDragging(true)
  }

  function drag(event: PointerEvent<SVGCircleElement>) {
    if (dragRef.current === null || !svgRef.current) return
    const angle = pointerAngle(event, svgRef.current)
    const delta = ((angle - dragRef.current + 540) % 360) - 180
    dragRef.current = angle
    setRotation((current) => current + delta)
  }

  function endDrag() {
    if (dragRef.current === null) return
    dragRef.current = null
    setIsDragging(false)
    setRotation((current) => Math.round(current / DIAL_STEP) * DIAL_STEP)
  }

  function handleKey(event: KeyboardEvent<SVGGElement>) {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }
    if (event.key === 'Home') selectMode(0)
    else if (event.key === 'End') selectMode(DIAL_MODES.length - 1)
    else if (event.key in moves) selectMode((mode + moves[event.key] + DIAL_MODES.length) % DIAL_MODES.length)
    else return
    event.preventDefault()
  }

  return (
    <div className={`lab-dial${inView ? ' is-visible' : ''}`} ref={ref}>
      <div className="lab-dial__panel" aria-live="polite">
        <p className="lab-dial__index">
          MODE {pad(mode + 1)} / {pad(DIAL_MODES.length)}
        </p>
        <h3 className="lab-dial__name" key={mode}>
          <span className="lab-dial__line"><span>{name[0]}</span></span>
          <span className="lab-dial__line"><span>{name[1]}</span></span>
        </h3>
        <p className="lab-dial__description">{description}</p>
        <dl className="lab-dial__readouts">
          {readouts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <LabDecode key={`${mode}-${label}`} text={value} duration={500} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`lab-dial__console${isDragging ? ' is-dragging' : ''}`}>
        <svg
          ref={svgRef}
          className="lab-dial__svg"
          viewBox="0 0 600 600"
          style={{ '--bezel-rotation': `${rotation}deg` } as CSSProperties}
        >
          <circle className="lab-dial__face" cx="300" cy="300" r="204" />
          {[50, 100, 150].map((radius) => (
            <circle key={radius} className="lab-dial__ring" cx="300" cy="300" r={radius} />
          ))}
          <path className="lab-dial__axis" d="M300 96 V504 M96 300 H504" />

          <g className="lab-dial-view" key={mode} aria-hidden="true">
            <LabDialView mode={mode} />
          </g>

          <g className="lab-dial__bezel" aria-hidden="true">
            <circle className="lab-dial__band" cx="300" cy="300" r="254" />
            {DIAL_TICKS.map((angle) => (
              <line
                key={angle}
                className={angle % 30 === 0 ? 'is-major' : undefined}
                x1="300"
                y1={angle % 30 === 0 ? 26 : 30}
                x2="300"
                y2="40"
                transform={`rotate(${angle} 300 300)`}
              />
            ))}
            {DIAL_MODES.map(({ label }, index) => (
              <text
                key={label}
                className={index === mode ? 'is-active' : index === preview ? 'is-preview' : undefined}
                x="300"
                y="72"
                transform={`rotate(${index * DIAL_STEP} 300 300)`}
              >
                {label}
              </text>
            ))}
          </g>

          <g
            role="slider"
            tabIndex={0}
            aria-label="Visualisation mode dial"
            aria-valuemin={1}
            aria-valuemax={DIAL_MODES.length}
            aria-valuenow={mode + 1}
            aria-valuetext={`${name[0]} ${name[1]}`}
            onKeyDown={handleKey}
          >
            <circle
              ref={gripRef}
              className="lab-dial__grip"
              cx="300"
              cy="300"
              r="254"
              onPointerDown={startDrag}
              onPointerMove={drag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            />
          </g>

          <path className="lab-dial__marker" d="M300 18 L292 4 H308 Z" />
        </svg>
        <span className="lab-dial__sweep" aria-hidden="true" />
        <p className="lab-dial__hint" aria-hidden="true">
          <span>BRG {pad(bearing, 3)}°</span> DRAG THE BEZEL · ← → TO TURN
        </p>
      </div>

      <div className="lab-dial__switch" role="group" aria-label="Visualisation mode">
        {DIAL_MODES.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            className={index === mode ? 'is-active' : undefined}
            aria-pressed={index === mode}
            onClick={() => selectMode(index)}
            onPointerEnter={() => setPreview(index)}
            onPointerLeave={() => setPreview(null)}
            onFocus={() => setPreview(index)}
            onBlur={() => setPreview(null)}
          >
            <span>{pad(index + 1)}</span> {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default LabDial
