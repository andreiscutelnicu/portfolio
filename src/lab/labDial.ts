export const DIAL_MODES = [
  {
    name: ['Point', 'cloud'],
    label: 'SCATTER',
    description:
      'A seeded scatter with contour lines drawn over it. Every point is deterministic, so the render stays pure.',
    readouts: [
      ['POINTS', '110'],
      ['CONTOURS', '5'],
      ['SEED', '0007'],
    ],
  },
  {
    name: ['Branching', 'forecast'],
    label: 'FORECAST',
    description:
      'One known path splits into weighted futures. The likeliest branch is drawn first and carries the signal colour.',
    readouts: [
      ['BRANCHES', '3'],
      ['TOP P', '0.82'],
      ['HORIZON', '4.0 S'],
    ],
  },
  {
    name: ['Waypoint', 'route'],
    label: 'ROUTE',
    description:
      'A polyline threads between obstacles, then each waypoint lands on a stagger set from its index.',
    readouts: [
      ['WAYPOINTS', '5'],
      ['OBSTACLES', '3'],
      ['STAGGER', '220 MS'],
    ],
  },
  {
    name: ['Fine', 'measure'],
    label: 'MEASURE',
    description:
      'A micrometer reticle with dashed range rings, built from one tick array mirrored across both axes.',
    readouts: [
      ['TICKS', '122'],
      ['RINGS', '3'],
      ['DELTA', '0.002'],
    ],
  },
] as const

export const DIAL_STEP = 360 / DIAL_MODES.length
export const DIAL_TICKS = Array.from({ length: 120 }, (_, index) => index * 3)

export function modeAt(rotation: number) {
  const index = Math.round(-rotation / DIAL_STEP) % DIAL_MODES.length
  return (index + DIAL_MODES.length) % DIAL_MODES.length
}

const CENTER = 300
const round = (value: number) => Math.round(value * 10) / 10

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const CONTOURS = Array.from({ length: 5 }, (_, ring) => {
  const radius = 34 + ring * 32
  const points = Array.from({ length: 49 }, (_, step) => {
    const angle = (step / 48) * Math.PI * 2
    const warp = 1 + 0.13 * Math.sin(3 * angle + ring) + 0.06 * Math.sin(5 * angle - ring * 0.7)
    return `${round(CENTER - 12 + Math.cos(angle) * radius * warp)} ${round(CENTER + 8 + Math.sin(angle) * radius * warp)}`
  })
  return `M${points.join(' L')}Z`
})

export const POINT_CLOUD = (() => {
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

export const MICROMETER_TICKS = Array.from({ length: 61 }, (_, index) => ({
  offset: (index - 30) * 5,
  length: index % 5 === 0 ? 10 : 4,
}))

export const WAYPOINTS = [
  [132, 436],
  [214, 382],
  [252, 262],
  [364, 230],
  [424, 138],
] as const

export const DIAL_CENTER = CENTER
