import type { CSSProperties } from 'react'
import { CONTOURS, DIAL_CENTER, MICROMETER_TICKS, POINT_CLOUD, WAYPOINTS } from './labDial.ts'

const draw = (delay: number) => ({ '--draw-delay': `${delay}s` }) as CSSProperties

function ScatterView() {
  return (
    <g>
      {POINT_CLOUD.map(({ x, y, size, delay }, index) => (
        <circle key={index} className="lab-dial-view__point" cx={x} cy={y} r={size} style={draw(delay)} />
      ))}
      {CONTOURS.map((path, ring) => (
        <path
          key={ring}
          className={`lab-dial-view__trace${ring === 2 ? ' is-signal' : ''}`}
          d={path}
          pathLength={1}
          style={draw(0.1 + ring * 0.12)}
        />
      ))}
      <text className="lab-dial-view__tag" x="372" y="196">LEVEL 03</text>
    </g>
  )
}

function ForecastView() {
  return (
    <g>
      <path className="lab-dial-view__cone" d="M300 300 L478 150 L496 214 Z" />
      <path className="lab-dial-view__trace" d="M128 432 Q196 330 300 300" pathLength={1} style={draw(0)} />
      <path className="lab-dial-view__trace is-signal is-dashed" d="M300 300 Q380 250 486 182" pathLength={1} style={draw(0.5)} />
      <path className="lab-dial-view__trace is-dashed" d="M300 300 Q392 310 470 344" pathLength={1} style={draw(0.65)} />
      <path className="lab-dial-view__trace is-dashed is-faint" d="M300 300 Q332 380 362 462" pathLength={1} style={draw(0.8)} />
      <rect className="lab-dial-view__target" x="288" y="288" width="24" height="24" />
      <text className="lab-dial-view__tag is-signal" x="420" y="164">P 0.82</text>
      <text className="lab-dial-view__tag" x="440" y="372">P 0.12</text>
      <text className="lab-dial-view__tag" x="370" y="486">P 0.06</text>
      <text className="lab-dial-view__tag" x="120" y="460">T −4.0 S</text>
    </g>
  )
}

function RouteView() {
  return (
    <g>
      <path className="lab-dial-view__obstacle" d="M262 330 L340 318 L352 388 L276 404 Z" />
      <path className="lab-dial-view__obstacle" d="M150 236 L214 214 L226 286 L166 300 Z" />
      <path className="lab-dial-view__obstacle" d="M412 238 L470 226 L486 300 L424 312 Z" />
      <path
        className="lab-dial-view__trace is-signal"
        d={`M${WAYPOINTS.map(([x, y]) => `${x} ${y}`).join(' L')}`}
        pathLength={1}
        style={draw(0.2)}
      />
      {WAYPOINTS.map(([x, y], index) => (
        <g key={index} className="lab-dial-view__waypoint" style={draw(0.3 + index * 0.22)}>
          <circle cx={x} cy={y} r="6" />
          <text className="lab-dial-view__tag" x={x + 12} y={y - 10}>WP{index + 1}</text>
        </g>
      ))}
    </g>
  )
}

function MeasureView() {
  return (
    <g>
      {[24, 52, 96].map((radius, index) => (
        <circle
          key={radius}
          className="lab-dial-view__trace is-dashed"
          cx={DIAL_CENTER}
          cy={DIAL_CENTER}
          r={radius}
          pathLength={1}
          style={draw(index * 0.15)}
        />
      ))}
      {MICROMETER_TICKS.map(({ offset, length }) => (
        <g key={offset} className="lab-dial-view__tick">
          <line x1={DIAL_CENTER + offset} y1={DIAL_CENTER - length} x2={DIAL_CENTER + offset} y2={DIAL_CENTER} />
          <line x1={DIAL_CENTER} y1={DIAL_CENTER + offset} x2={DIAL_CENTER + length} y2={DIAL_CENTER + offset} />
        </g>
      ))}
      <rect className="lab-dial-view__target is-signal" x="321" y="270" width="14" height="14" />
      <path className="lab-dial-view__trace is-signal" d="M335 270 L404 214 L486 214" pathLength={1} style={draw(0.5)} />
      <text className="lab-dial-view__tag is-signal" x="410" y="204">Δ 0.002</text>
    </g>
  )
}

function LabDialView({ mode }: { mode: number }) {
  switch (mode) {
    case 1:
      return <ForecastView />
    case 2:
      return <RouteView />
    case 3:
      return <MeasureView />
    default:
      return <ScatterView />
  }
}

export default LabDialView
