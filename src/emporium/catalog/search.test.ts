import { describe, expect, it } from 'vitest'
import { highlight, searchRegister } from './search.ts'

const titles = (query: string) => searchRegister(query).map((result) => result.title)

describe('searchRegister', () => {
  it('shows only featured entries before anything is typed', () => {
    const results = searchRegister('   ')
    expect(results.length).toBeGreaterThan(0)
    for (const result of results) expect(result.featured).toBe(true)
  })

  it('ignores capitals', () => {
    expect(titles('BLOOD OATH')).toContain('Blood Oath')
  })

  it('ignores apostrophes, so "dragons" finds Dragon’s Heirloom', () => {
    expect(titles('dragons')).toContain('Dragon’s Heirloom')
  })

  it('ignores accents in the query', () => {
    expect(titles('élixir')).toEqual(titles('elixir'))
  })

  it('needs every word to match', () => {
    expect(titles('blood oath')).toContain('Blood Oath')
    expect(titles('blood zzz')).toEqual([])
  })

  it('ranks a title that starts with the word above one that only mentions it', () => {
    const results = titles('codex')
    expect(results.length).toBeGreaterThan(1)
    expect(results[0].toLowerCase().startsWith('codex')).toBe(true)
  })

  it('finds rooms as well as lots', () => {
    expect(searchRegister('armoury').some((result) => result.kind === 'room')).toBe(true)
  })
})

describe('highlight', () => {
  it('marks the matching part of a title', () => {
    expect(highlight('Blood Oath', 'oath')).toEqual([
      { text: 'Blood ', match: false },
      { text: 'Oath', match: true },
    ])
  })

  it('marks across an apostrophe-free query', () => {
    const parts = highlight('Dragon’s Heirloom', 'heir')
    expect(parts.filter((part) => part.match).map((part) => part.text)).toEqual(['Heir'])
  })

  it('returns the text unmarked for an empty query', () => {
    expect(highlight('Blood Oath', '')).toEqual([{ text: 'Blood Oath', match: false }])
  })
})
