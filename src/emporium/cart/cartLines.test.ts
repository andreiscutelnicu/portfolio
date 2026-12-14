import { describe, expect, it } from 'vitest'
import { countItems, parseStoredLines, withLine, withoutLine } from './cartLines.ts'

describe('withLine', () => {
  it('adds a new lot with a quantity of one', () => {
    expect(withLine([], 'blood-oath')).toEqual([{ productSlug: 'blood-oath', quantity: 1 }])
  })

  it('does not add the same lot twice', () => {
    const lines = withLine([], 'blood-oath')
    expect(withLine(lines, 'blood-oath')).toBe(lines)
  })

  it('keeps the lots already in the bag', () => {
    const lines = withLine(withLine([], 'blood-oath'), 'aurum-elixir')
    expect(lines.map((line) => line.productSlug)).toEqual(['blood-oath', 'aurum-elixir'])
  })
})

describe('withoutLine', () => {
  it('removes only the chosen lot', () => {
    const lines = withLine(withLine([], 'blood-oath'), 'aurum-elixir')
    expect(withoutLine(lines, 'blood-oath')).toEqual([{ productSlug: 'aurum-elixir', quantity: 1 }])
  })

  it('leaves the bag alone when the lot is not in it', () => {
    const lines = withLine([], 'blood-oath')
    expect(withoutLine(lines, 'missing')).toEqual(lines)
  })
})

describe('countItems', () => {
  it('is zero for an empty bag', () => {
    expect(countItems([])).toBe(0)
  })

  it('adds up the quantities', () => {
    expect(
      countItems([
        { productSlug: 'a', quantity: 1 },
        { productSlug: 'b', quantity: 2 },
      ]),
    ).toBe(3)
  })
})

describe('parseStoredLines', () => {
  it('reads a saved bag', () => {
    expect(parseStoredLines('[{"productSlug":"blood-oath","quantity":1}]')).toEqual([
      { productSlug: 'blood-oath', quantity: 1 },
    ])
  })

  it('treats nothing saved as an empty bag', () => {
    expect(parseStoredLines(null)).toEqual([])
  })

  it('survives corrupted storage instead of crashing the store', () => {
    expect(parseStoredLines('{not json')).toEqual([])
    expect(parseStoredLines('{"productSlug":"blood-oath"}')).toEqual([])
  })

  it('drops malformed lines and keeps the valid ones', () => {
    expect(
      parseStoredLines('[{"productSlug":"blood-oath","quantity":1},{"productSlug":3},null,"junk"]'),
    ).toEqual([{ productSlug: 'blood-oath', quantity: 1 }])
  })
})
