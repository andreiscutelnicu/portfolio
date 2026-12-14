import type { CSSProperties } from 'react'
import ObservatoryClock from './ObservatoryClock.tsx'

const HORIZON = { x: 150, y: 132, radius: 112 }
const NIGHT_START_MINUTES = 18 * 60
const NIGHT_LENGTH_MINUTES = 12 * 60

const horizonTicks = Array.from({ length: 13 }, (_, hour) => {
  const angle = Math.PI - (hour / 12) * Math.PI
  const major = hour % 6 === 0
  const outer = HORIZON.radius
  const inner = HORIZON.radius - (major ? 11 : 5)
  const point = (radius: number) => ({
    x: +(HORIZON.x + Math.cos(angle) * radius).toFixed(2),
    y: +(HORIZON.y - Math.sin(angle) * radius).toFixed(2),
  })
  return { hour, major, from: point(outer), to: point(inner) }
})

const horizonStars = [
  { x: 64, y: 40, r: 0.9 },
  { x: 102, y: 14, r: 0.7 },
  { x: 214, y: 24, r: 1 },
  { x: 246, y: 62, r: 0.7 },
  { x: 132, y: 58, r: 0.6 },
  { x: 182, y: 50, r: 0.8 },
]

function nightProgress(time: string) {
  const minutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
  return ((minutes - NIGHT_START_MINUTES + 1440) % 1440) / NIGHT_LENGTH_MINUTES
}

export default function ObservatoryHorizon({ time }: { time: string }) {
  const { x, y, radius } = HORIZON
  const starX = x - radius
  const turn = { '--aden-horizon-turn': `${nightProgress(time) * 180}deg` } as CSSProperties

  return (
    <div className="aden-horizon">
      <svg className="aden-horizon__chart" viewBox="0 0 300 150" aria-hidden="true">
        {horizonStars.map((star) => (
          <circle className="aden-horizon__fixed-star" cx={star.x} cy={star.y} r={star.r} key={`${star.x}-${star.y}`} />
        ))}
        <path
          className="aden-horizon__arc"
          d={`M ${x - radius} ${y} A ${radius} ${radius} 0 0 1 ${x + radius} ${y}`}
        />
        <path
          className="aden-horizon__arc aden-horizon__arc--inner"
          d={`M ${x - radius + 22} ${y} A ${radius - 22} ${radius - 22} 0 0 1 ${x + radius - 22} ${y}`}
        />
        {horizonTicks.map((tick) => (
          <line
            className={`aden-horizon__tick${tick.major ? ' aden-horizon__tick--major' : ''}`}
            x1={tick.from.x}
            y1={tick.from.y}
            x2={tick.to.x}
            y2={tick.to.y}
            key={tick.hour}
          />
        ))}
        <line className="aden-horizon__ground" x1="6" y1={y} x2="294" y2={y} />
        <text className="aden-horizon__numeral" x={x - radius} y={y + 13}>XVIII</text>
        <text className="aden-horizon__numeral" x={x} y={y - radius - 7}>XXIV</text>
        <text className="aden-horizon__numeral" x={x + radius} y={y + 13}>VI</text>
        <g className="aden-horizon__traveller" style={turn}>
          <line className="aden-horizon__sight" x1={x} y1={y} x2={starX + 10} y2={y} />
          <circle className="aden-horizon__halo" cx={starX} cy={y} r="9" />
          <path
            className="aden-horizon__star"
            d={`M ${starX} ${y - 7} L ${starX + 1.6} ${y - 1.6} L ${starX + 7} ${y} L ${starX + 1.6} ${y + 1.6} L ${starX} ${y + 7} L ${starX - 1.6} ${y + 1.6} L ${starX - 7} ${y} L ${starX - 1.6} ${y - 1.6} Z`}
          />
        </g>
        <circle className="aden-horizon__pivot" cx={x} cy={y} r="2" />
      </svg>
      <p className="aden-horizon__time" aria-hidden="true">
        <span className="aden-horizon__window">
          <ObservatoryClock time={time} />
        </span>
        <span className="aden-horizon__time-label">LOCAL MEAN TIME</span>
      </p>
    </div>
  )
}
