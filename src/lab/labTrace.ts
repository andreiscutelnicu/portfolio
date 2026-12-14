type Point = readonly [x: number, y: number]

const TOP = 12
const MIDDLE = 30
const BOTTOM = 48

export const TRACE_TILE_WIDTH = 1440
export const TRACE_TILE_HEIGHT = 60
export const TRACE_TILE_COUNT = 3
export const TRACE_LOOP_SECONDS = 32

const ROUTE: readonly (readonly Point[])[] = [
  [[0, MIDDLE], [160, MIDDLE], [310, MIDDLE], [460, MIDDLE], [610, MIDDLE],
    [760, MIDDLE], [910, MIDDLE], [1060, MIDDLE], [1210, MIDDLE], [1440, MIDDLE]],
  [[160, MIDDLE], [240, TOP], [380, TOP], [460, MIDDLE]],
  [[160, MIDDLE], [250, BOTTOM], [400, BOTTOM], [560, BOTTOM], [610, MIDDLE]],
  [[610, MIDDLE], [690, TOP], [830, TOP], [910, MIDDLE]],
  [[760, MIDDLE], [840, BOTTOM], [1000, BOTTOM], [1060, MIDDLE]],
  [[1060, MIDDLE], [1130, TOP], [1300, TOP], [1440, MIDDLE]],
  [[1060, MIDDLE], [1140, BOTTOM], [1290, BOTTOM], [1440, MIDDLE]],
]

export const TRACE_RUNS = ROUTE.length

export const TRACE_SEGMENTS = ROUTE.flatMap((run) =>
  run.slice(1).map((end, index) => ({ start: run[index], end })),
)

export const TRACE_NODES = [...new Map(ROUTE.flat().map((point) => [point.join(), point])).values()]

export function smoothstep(value: number) {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}
