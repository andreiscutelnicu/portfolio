import { describe, expect, it } from 'vitest'
import { formatPrice } from './format.ts'

describe('formatPrice', () => {
  it('uses the singular for one sovereign', () => {
    expect(formatPrice(1)).toBe('1 sovereign')
  })

  it('uses the plural for anything else', () => {
    expect(formatPrice(0)).toBe('0 sovereigns')
    expect(formatPrice(2)).toBe('2 sovereigns')
  })

  it('groups thousands with commas', () => {
    expect(formatPrice(18500)).toBe('18,500 sovereigns')
    expect(formatPrice(1250000)).toBe('1,250,000 sovereigns')
  })
})
