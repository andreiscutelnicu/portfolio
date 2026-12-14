export const TRACE_TILE_WIDTH = 1440
export const TRACE_TILE_HEIGHT = 100
export const TRACE_TILE_COUNT = 3
export const TRACE_LOOP_SECONDS = 24
export const TRACE_STEP = 60

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const random = seeded(11)
const values = Array.from({ length: TRACE_TILE_WIDTH / TRACE_STEP }, (_, index) => {
  const wave = Math.sin(index * 0.55) * 22 + Math.sin(index * 1.7) * 8
  return Math.round(50 - wave + (random() - 0.5) * 18)
})

export const TRACE_POINTS = [...values, values[0]].map(
  (y, index) => [index * TRACE_STEP, Math.min(88, Math.max(12, y))] as const,
)

export const TRACE_SEGMENTS = TRACE_POINTS.slice(1).map((end, index) => ({ start: TRACE_POINTS[index], end }))

export function smoothstep(value: number) {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}

export function traceValueAt(x: number) {
  const wrapped = ((x % TRACE_TILE_WIDTH) + TRACE_TILE_WIDTH) % TRACE_TILE_WIDTH
  const index = Math.floor(wrapped / TRACE_STEP)
  const [x0, y0] = TRACE_POINTS[index]
  const [, y1] = TRACE_POINTS[index + 1]
  return y0 + ((y1 - y0) * (wrapped - x0)) / TRACE_STEP
}
