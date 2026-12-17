import { describe, expect, it } from 'vitest'
import { buildTheme, contrastRatio, fitToGamut, oklchToHex } from './labTheme.ts'

describe('oklchToHex', () => {
  it('maps the extremes to white and black', () => {
    expect(oklchToHex({ l: 1, c: 0, h: 0 })).toBe('#ffffff')
    expect(oklchToHex({ l: 0, c: 0, h: 0 })).toBe('#000000')
  })

  it('matches the reference value for sRGB red', () => {
    expect(oklchToHex({ l: 0.62796, c: 0.25768, h: 29.234 })).toBe('#ff0000')
  })
})

describe('fitToGamut', () => {
  it('keeps colours that are already in gamut', () => {
    const color = { l: 0.6, c: 0.05, h: 200 }
    expect(fitToGamut(color)).toEqual(color)
  })

  it('reduces chroma, not lightness or hue, for out-of-gamut colours', () => {
    const fitted = fitToGamut({ l: 0.6, c: 0.4, h: 200 })
    expect(fitted.l).toBe(0.6)
    expect(fitted.h).toBe(200)
    expect(fitted.c).toBeLessThan(0.4)
    expect(fitted.c).toBeGreaterThan(0.05)
  })
})

describe('contrastRatio', () => {
  it('is 21 for black on white, either way round', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21)
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21)
  })

  it('matches the WCAG value for #767676 on white', () => {
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.54, 2)
  })
})

describe('buildTheme', () => {
  it('keeps body text readable at every hue in both modes', () => {
    for (const mode of ['light', 'dark'] as const) {
      for (let hue = 0; hue < 360; hue += 15) {
        const text = buildTheme(hue, 0.2, mode).checks.find((check) => check.id === 'text')
        expect(text?.ratio).toBeGreaterThan(7)
      }
    }
  })

  it('picks the more readable button label colour', () => {
    for (const hue of [30, 90, 150, 270]) {
      const { tokens } = buildTheme(hue, 0.2, 'dark')
      expect(contrastRatio(tokens.onAccent, tokens.accent)).toBeGreaterThanOrEqual(
        contrastRatio('#ffffff', tokens.accent),
      )
    }
  })
})
