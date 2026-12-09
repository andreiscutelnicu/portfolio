import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { useInView } from '../useInView.ts'
import DecodeText from './DecodeText.tsx'
import RedlineScope from './RedlineScope.tsx'

const MODES = [
  {
    name: ['Spatial', 'intelligence'],
    label: 'SPATIAL',
    description:
      'R-01 builds a live, centimetre-accurate model of everything around it, without a single fixed point of reference.',
    readouts: [
      ['POINTS / S', '2.4 M'],
      ['MESH', '4 MM'],
      ['RANGE', '1.2 KM'],
    ],
  },
  {
    name: ['Predictive', 'analysis'],
    label: 'PREDICTIVE',
    description:
      'It models what every moving thing in range is likely to do next, and ranks those futures before they arrive.',
    readouts: [
      ['HORIZON', '4.0 S'],
      ['CONFIDENCE', '0.82'],
      ['TRACKS', '512'],
    ],
  },
  {
    name: ['Autonomous', 'operation'],
    label: 'AUTONOMOUS',
    description:
      'Given an objective, it plans, moves and re-plans on its own. No operator, no uplink, no pause.',
    readouts: [
      ['UPLINK', 'NONE'],
      ['REPLAN', '40 HZ'],
      ['ENDURANCE', '96 H'],
    ],
  },
  {
    name: ['Precision', 'sensing'],
    label: 'PRECISION',
    description:
      'Optical, acoustic and thermal channels fuse into a single reading that resolves a change of two microns.',
    readouts: [
      ['RESOLUTION', '0.002 MM'],
      ['THERMAL', '0.01 K'],
      ['CHANNELS', '64'],
    ],
  },
] as const

const STEP = 360 / MODES.length
const BEZEL_TICKS = Array.from({ length: 120 }, (_, index) => index * 3)

function modeAt(rotation: number) {
  const index = Math.round(-rotation / STEP) % MODES.length
  return (index + MODES.length) % MODES.length
}

function pointerAngle(event: PointerEvent<Element>, svg: SVGSVGElement) {
  const { left, top, width, height } = svg.getBoundingClientRect()
  const x = event.clientX - (left + width / 2)
  const y = event.clientY - (top + height / 2)
  return (Math.atan2(y, x) * 180) / Math.PI + 90
}

function RedlineIntelligence() {
  const { ref, inView } = useInView<HTMLElement>(0.2)
  const svgRef = useRef<SVGSVGElement>(null)
  const gripRef = useRef<SVGCircleElement>(null)
  const dragRef = useRef<number | null>(null)
  const [rotation, setRotation] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [preview, setPreview] = useState<number | null>(null)
  const mode = modeAt(rotation)
  const { name, description, readouts } = MODES[mode]
  const bearing = Math.round(((-rotation % 360) + 360) % 360)

  useEffect(() => {
    const grip = gripRef.current
    if (!grip) return
    const blockScroll = (event: TouchEvent) => event.preventDefault()
    grip.addEventListener('touchstart', blockScroll, { passive: false })
    return () => grip.removeEventListener('touchstart', blockScroll)
  }, [])

  function selectMode(index: number) {
    const target = -index * STEP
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
    setRotation((current) => Math.round(current / STEP) * STEP)
  }

  function handleKey(event: KeyboardEvent<SVGGElement>) {
    const moves: Record<string, number> = {
      ArrowRight: 1,
      ArrowUp: 1,
      ArrowLeft: -1,
      ArrowDown: -1,
    }
    if (event.key === 'Home') selectMode(0)
    else if (event.key === 'End') selectMode(MODES.length - 1)
    else if (event.key in moves) selectMode((mode + moves[event.key] + MODES.length) % MODES.length)
    else return
    event.preventDefault()
  }

  return (
    <section
      className={`redline-intelligence${inView ? ' is-visible' : ''}`}
      id="intelligence"
      aria-labelledby="redline-intelligence-title"
      ref={ref}
    >
      <div className="redline-intelligence__body">
        <div className="redline-intelligence__panel">
          <header className="redline-intelligence__header">
            <p className="redline-eyebrow">
              <span>04</span> INTELLIGENCE
            </p>
            <h2 className="redline-intelligence__title" id="redline-intelligence-title">
              <span className="redline-reveal-line"><span>It sees what</span></span>
              <span className="redline-reveal-line"><span>happens next.</span></span>
            </h2>
          </header>

          <div className="redline-mode" aria-live="polite">
            <p className="redline-mode__index">
              MODE {String(mode + 1).padStart(2, '0')} / {String(MODES.length).padStart(2, '0')}
            </p>
            <h3 className="redline-mode__name" key={mode}>
              <span className="redline-reveal-line"><span>{name[0]}</span></span>
              <span className="redline-reveal-line"><span>{name[1]}</span></span>
            </h3>
            <p className="redline-mode__description">{description}</p>
            <dl className="redline-mode__readouts">
              {readouts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <DecodeText key={`${mode}-${label}`} text={value} duration={500} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className={`redline-console${isDragging ? ' is-dragging' : ''}`}>
          <svg
            ref={svgRef}
            className="redline-console__svg"
            viewBox="0 0 600 600"
            style={{ '--bezel-rotation': `${rotation}deg` } as CSSProperties}
          >
            <circle className="redline-console__face" cx="300" cy="300" r="204" />
            {[50, 100, 150].map((radius) => (
              <circle key={radius} className="redline-console__ring" cx="300" cy="300" r={radius} />
            ))}
            <path className="redline-console__axis" d="M300 96 V504 M96 300 H504" />

            <g className="redline-console__scope" key={mode} aria-hidden="true">
              <RedlineScope mode={mode} />
            </g>

            <g className="redline-console__bezel" aria-hidden="true">
              <circle className="redline-console__bezel-band" cx="300" cy="300" r="254" />
              {BEZEL_TICKS.map((angle) => (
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
              {MODES.map(({ label }, index) => (
                <text
                  key={label}
                  className={index === mode ? 'is-active' : index === preview ? 'is-preview' : undefined}
                  x="300"
                  y="72"
                  transform={`rotate(${index * STEP} 300 300)`}
                >
                  {label}
                </text>
              ))}
            </g>

            <g
              role="slider"
              tabIndex={0}
              aria-label="Sensing mode bezel"
              aria-valuemin={1}
              aria-valuemax={MODES.length}
              aria-valuenow={mode + 1}
              aria-valuetext={`${name[0]} ${name[1]}`}
              onKeyDown={handleKey}
            >
              <circle
                ref={gripRef}
                className="redline-console__grip"
                cx="300"
                cy="300"
                r="254"
                onPointerDown={startDrag}
                onPointerMove={drag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              />
            </g>

            <path className="redline-console__index" d="M300 18 L292 4 H308 Z" />
          </svg>
          <span className="redline-console__sweep" aria-hidden="true" />
          <p className="redline-console__hint" aria-hidden="true">
            <span>BRG {String(bearing).padStart(3, '0')}°</span> DRAG THE BEZEL · ← → TO TURN
          </p>
        </div>

        <div className="redline-mode__switch" role="group" aria-label="Sensing mode">
          {MODES.map(({ label }, index) => (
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
              <span>{String(index + 1).padStart(2, '0')}</span> {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RedlineIntelligence
