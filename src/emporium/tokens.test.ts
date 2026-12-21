import { globSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const TOKENS_FILE = 'src/emporium/tokens.css'

const withoutComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')
const tokensCss = readFileSync(TOKENS_FILE, 'utf8')
const [paletteCss] = tokensCss.split('/* Surfaces */')
const names = (css: string) => [...withoutComments(css).matchAll(/(--emporium-[\w-]+)\s*:/g)].map(([, name]) => name)
const palette = names(paletteCss)

const declarations = globSync('src/emporium/**/*.css')
  .filter((file) => file !== TOKENS_FILE)
  .flatMap((file) =>
    [...withoutComments(readFileSync(file, 'utf8')).matchAll(/([^{};]+)\{([^{}]*)\}/g)].flatMap(([, selector, body]) =>
      [...body.matchAll(/(?<![\w-])([\w-]+)\s*:\s*([^;]+);/g)].map(([, property, value]) => ({
        file,
        selector: selector.trim().replace(/\s+/g, ' '),
        property,
        value,
      })),
    ),
  )

const ARTWORK = /\.home-(doors__|letter__|anvil__|plan__)/

const FIXED_COLOURS = [
  'body:has(.emporium)',
  '.search__input::placeholder',
  '.checkout-field input, .checkout-field textarea, .checkout-field select',
  '.checkout-choice',
  '.collection-hero__window',
  '.collection-room',
  '.home-vitrine__glass',
  '.home-vitrine__plaque',
  '.home-anvil__bench',
  '.home-anvil__cartouche',
  '.home-plan__drawing',
  '.home-letter',
  '.home-letter::after',
  '.home-letter__body',
  '.home-register__input',
]

const describeAll = (list: typeof declarations) => list.map(({ file, selector, property }) => `${file} ${selector} { ${property} }`)

describe('design tokens', () => {
  it('finds the stylesheets', () => {
    expect(palette).toContain('--emporium-purple')
    expect(declarations.length).toBeGreaterThan(1000)
  })

  it('uses palette colours only for artwork', () => {
    const direct = declarations.filter(
      ({ selector, value }) => palette.some((name) => value.includes(`var(${name})`)) && !ARTWORK.test(selector),
    )
    expect(describeAll(direct)).toEqual([])
  })

  it('has no new hex colours on text, lines and flat backgrounds', () => {
    const raw = declarations.filter(
      ({ selector, property, value }) =>
        /#[\da-f]{3,8}\b/i.test(value) &&
        !value.includes('gradient') &&
        /^(color|background|background-color|border.*|outline.*)$/.test(property) &&
        !FIXED_COLOURS.includes(selector),
    )
    expect(describeAll(raw)).toEqual([])
  })

  it('defines every token it uses', () => {
    const defined = new Set(names(tokensCss))
    const setAtRuntime = ['--emporium-delay']
    const local = declarations.flatMap(({ property }) => (property.startsWith('--emporium-') ? [property] : []))
    const missing = declarations.flatMap(({ file, value }) =>
      [...value.matchAll(/var\((--emporium-[\w-]+)/g)]
        .filter(([, name]) => !defined.has(name) && !local.includes(name) && !setAtRuntime.includes(name))
        .map(([, name]) => `${file} ${name}`),
    )
    expect(missing).toEqual([])
  })
})
