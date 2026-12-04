import type { CSSProperties } from 'react'

/* Everything here is drawn in a 600 × 600 viewBox around the scope centre. */
const CENTER = 300

/** Small deterministic PRNG so generated geometry is identical on every render. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const round = (value: number) => Math.round(value * 10) / 10

/* Spatial: terrain contours of a scanned surface, plus its point cloud. */
const CONTOURS = Array.from({ length: 5 }, (_, ring) => {
  const radius = 34 + ring * 32
  const points = Array.from({ length: 49 }, (_, step) => {
    const angle = (step / 48) * Math.PI * 2
    const warp = 1 + 0.13 * Math.sin(3 * angle + ring) + 0.06 * Math.sin(5 * angle - ring * 0.7)
    return `${round(CENTER - 12 + Math.cos(angle) * radius * warp)} ${round(CENTER + 8 + Math.sin(angle) * radius * warp)}`
  })
  return `M${points.join(' L')}Z`
})

const POINT_CLOUD = (() => {
  const random = seeded(7)
  return Array.from({ length: 110 }, () => {
    const angle = random() * Math.PI * 2
    const distance = Math.sqrt(random()) * 188
    return {
      x: round(CENTER + Math.cos(angle) * distance),
      y: round(CENTER + Math.sin(angle) * distance),
      size: round(0.8 + random() * 1.4),
      delay: round(random() * 0.9),
    }
  })
})()

/* Precision: a micrometer scale along both axes. */
const MICROMETER_TICKS = Array.from({ length: 61 }, (_, index) => {
  const offset = (index - 30) * 5
  return { offset, length: index % 5 === 0 ? 10 : 4 }
})

const draw = (delay: number) => ({ '--draw-delay': `${delay}s` }) as CSSProperties

function SpatialView() {
  return (
    <g className="redline-scope__view">
      {POINT_CLOUD.map(({ x, y, size, delay }, index) => (
        <circle
          key={index}
          className="redline-scope__point"
          cx={x}
          cy={y}
          r={size}
          style={{ '--draw-delay': `${delay}s` } as CSSProperties}
        />
      ))}
      {CONTOURS.map((path, ring) => (
        <path
          key={ring}
          className={`redline-scope__trace${ring === 2 ? ' is-signal' : ''}`}
          d={path}
          pathLength={1}
          style={draw(0.1 + ring * 0.12)}
        />
      ))}
      <text className="redline-scope__tag" x="372" y="196">ELEV +14.2 M</text>
    </g>
  )
}

function PredictiveView() {
  return (
    <g className="redline-scope__view">
      {/* Cone of likely futures around the dominant prediction. */}
      <path className="redline-scope__cone" d="M300 300 L478 150 L496 214 Z" />
      <path className="redline-scope__trace" d="M128 432 Q196 330 300 300" pathLength={1} style={draw(0)} />
      <path className="redline-scope__trace is-signal is-dashed" d="M300 300 Q380 250 486 182" pathLength={1} style={draw(0.5)} />
      <path className="redline-scope__trace is-dashed" d="M300 300 Q392 310 470 344" pathLength={1} style={draw(0.65)} />
      <path className="redline-scope__trace is-dashed is-faint" d="M300 300 Q332 380 362 462" pathLength={1} style={draw(0.8)} />
      <rect className="redline-scope__target" x="288" y="288" width="24" height="24" />
      <text className="redline-scope__tag is-signal" x="420" y="164">P 0.82</text>
      <text className="redline-scope__tag" x="440" y="372">P 0.12</text>
      <text className="redline-scope__tag" x="370" y="486">P 0.06</text>
      <text className="redline-scope__tag" x="120" y="460">T −4.0 S</text>
    </g>
  )
}

const WAYPOINTS = [
  [132, 436],
  [214, 382],
  [252, 262],
  [364, 230],
  [424, 138],
] as const

function AutonomousView() {
  return (
    <g className="redline-scope__view">
      <path className="redline-scope__obstacle" d="M262 330 L340 318 L352 388 L276 404 Z" />
      <path className="redline-scope__obstacle" d="M150 236 L214 214 L226 286 L166 300 Z" />
      <path className="redline-scope__obstacle" d="M412 238 L470 226 L486 300 L424 312 Z" />
      <path
        className="redline-scope__trace is-signal"
        d={`M${WAYPOINTS.map(([x, y]) => `${x} ${y}`).join(' L')}`}
        pathLength={1}
        style={draw(0.2)}
      />
      {WAYPOINTS.map(([x, y], index) => (
        <g key={index} className="redline-scope__waypoint" style={draw(0.3 + index * 0.22)}>
          <circle cx={x} cy={y} r="6" />
          <text className="redline-scope__tag" x={x + 12} y={y - 10}>WP{index + 1}</text>
        </g>
      ))}
    </g>
  )
}

function PrecisionView() {
  return (
    <g className="redline-scope__view">
      {[24, 52, 96].map((radius, index) => (
        <circle
          key={radius}
          className="redline-scope__trace is-dashed"
          cx={CENTER}
          cy={CENTER}
          r={radius}
          pathLength={1}
          style={draw(index * 0.15)}
        />
      ))}
      {MICROMETER_TICKS.map(({ offset, length }) => (
        <g key={offset} className="redline-scope__tick">
          <line x1={CENTER + offset} y1={CENTER - length} x2={CENTER + offset} y2={CENTER} />
          <line x1={CENTER} y1={CENTER + offset} x2={CENTER + length} y2={CENTER + offset} />
        </g>
      ))}
      <rect className="redline-scope__target is-signal" x="321" y="270" width="14" height="14" />
      <path className="redline-scope__trace is-signal" d="M335 270 L404 214 L486 214" pathLength={1} style={draw(0.5)} />
      <text className="redline-scope__tag is-signal" x="410" y="204">Δ 0.002 MM</text>
    </g>
  )
}

/** The live visualisation drawn inside the scope for each sensing mode. */
function RedlineScope({ mode }: { mode: number }) {
  switch (mode) {
    case 1:
      return <PredictiveView />
    case 2:
      return <AutonomousView />
    case 3:
      return <PrecisionView />
    default:
      return <SpatialView />
  }
}

export default RedlineScope
