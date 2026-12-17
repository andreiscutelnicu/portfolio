import { describe, expect, it } from 'vitest'
import { springEasing } from './labSpring.ts'

describe('springEasing', () => {
  it('starts at 0, ends at 1 and builds a linear() easing', () => {
    const { points, easing } = springEasing({ stiffness: 170, damping: 26, mass: 1 })
    expect(points[0]).toBe(0)
    expect(points.at(-1)).toBe(1)
    expect(easing.startsWith('linear(0, ')).toBe(true)
    expect(easing.endsWith(', 1)')).toBe(true)
  })

  it('overshoots when underdamped', () => {
    const { points } = springEasing({ stiffness: 300, damping: 8, mass: 1 })
    expect(Math.max(...points)).toBeGreaterThan(1.2)
  })

  it('never overshoots when critically damped', () => {
    const stiffness = 100
    const { points } = springEasing({ stiffness, damping: 2 * Math.sqrt(stiffness), mass: 1 })
    expect(Math.max(...points)).toBeLessThanOrEqual(1)
  })

  it('caps the duration for very loose springs', () => {
    expect(springEasing({ stiffness: 10, damping: 0.5, mass: 3 }).duration).toBeLessThanOrEqual(4000)
  })
})
