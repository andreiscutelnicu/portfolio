export type Spring = { stiffness: number; damping: number; mass: number }

const step = 1 / 1000
const maxSeconds = 4

export const springEasing = ({ stiffness, damping, mass }: Spring, samples = 48) => {
  const trace = [0]
  let position = 0
  let velocity = 0
  while (trace.length < maxSeconds / step) {
    const acceleration = (-stiffness * (position - 1) - damping * velocity) / mass
    velocity += acceleration * step
    position += velocity * step
    trace.push(position)
    if (Math.abs(position - 1) < 5e-4 && Math.abs(velocity) < 5e-3) break
  }
  const points = Array.from({ length: samples + 1 }, (_, index) => {
    if (index === samples) return 1
    const value = trace[Math.round((index / samples) * (trace.length - 1))]
    return Math.round(value * 1000) / 1000
  })
  return {
    duration: Math.round(trace.length * step * 1000),
    points,
    easing: `linear(${points.join(', ')})`,
  }
}
