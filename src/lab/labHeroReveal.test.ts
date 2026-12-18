import { describe, expect, it } from 'vitest'
import { revealFrame } from './labHeroReveal.ts'

describe('revealFrame', () => {
  it('starts at rest', () => {
    expect(revealFrame(0, 30)).toEqual({ scale: 1, drift: 0 })
  })

  it('reaches the cover scale and centre before the end of the reveal', () => {
    const frame = revealFrame(0.85, 30)
    expect(frame.scale).toBeCloseTo(30)
    expect(frame.drift).toBe(1)
  })

  it('keeps zooming past cover without drifting further', () => {
    const frame = revealFrame(1, 30)
    expect(frame.scale).toBeGreaterThan(30)
    expect(frame.drift).toBe(1)
  })
})
