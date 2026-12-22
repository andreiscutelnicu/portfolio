import { globSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

interface PageTokens {
  tokens: string
  styles: string[]
  prefix: string
  artwork?: RegExp
  setAtRuntime: string[]
  fixedColours: string[]
}

const pages: Record<string, PageTokens> = {
  portfolio: {
    tokens: 'src/portfolio/tokens.css',
    styles: ['src/index.css', 'src/App.css'],
    prefix: '--',
    setAtRuntime: ['--cursor-x', '--cursor-y', '--reveal-i', '--scroll-progress'],
    fixedColours: [
      'html:not([data-boot])',
      "html[data-boot='redline']",
      "html[data-boot='emporium']",
      "html[data-boot='lab']:not(:has(.lab-page)), html[data-boot='lab']:has(.lab-welcome-overlay)",
    ],
  },
  aden: {
    tokens: 'src/aden/tokens.css',
    styles: globSync('src/aden/**/*.css'),
    prefix: '--aden-',
    setAtRuntime: [],
    fixedColours: [
      'body:has(.aden-page)',
      '.aden-page .aden-path-banner',
      '.aden-page .aden-hero h1',
      '.aden-page h1 em, .aden-page h2 em',
      '.aden-page .aden-button span:last-child',
      '.aden-page .aden-image-plate__copy h2 em',
      '.aden-page .aden-atlas__note a',
      '.aden-page .aden-site',
      '.aden-page .aden-journal__figure',
      '.aden-page .aden-journal__chapter span',
      '.aden-page .aden-listening-field__map',
      ".aden-page .aden-observatory__controls button:hover, .aden-page .aden-observatory__controls button[aria-pressed='true']",
      '.aden-page .aden-observatory__star',
      '.aden-page .aden-dispatch h2 em',
    ],
  },
  redline: {
    tokens: 'src/redline/tokens.css',
    styles: globSync('src/redline/**/*.css'),
    prefix: '--redline-',
    setAtRuntime: [],
    fixedColours: ['body:has(.redline-page)'],
  },
  emporium: {
    tokens: 'src/emporium/tokens.css',
    styles: globSync('src/emporium/**/*.css'),
    prefix: '--emporium-',
    artwork: /\.home-(doors__|letter__|anvil__|plan__)/,
    setAtRuntime: ['--emporium-delay'],
    fixedColours: [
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
    ],
  },
}

const withoutComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')

const names = (css: string) => [...withoutComments(css).matchAll(/(?<![\w-])(--[\w-]+)\s*:/g)].map(([, name]) => name)

const parse = (file: string) =>
  [...withoutComments(readFileSync(file, 'utf8')).matchAll(/([^{};]+)\{([^{}]*)\}/g)].flatMap(([, selector, body]) =>
    [...body.matchAll(/(?<![\w-])([\w-]+)\s*:\s*([^;]+);/g)].map(([, property, value]) => ({
      file,
      selector: selector.trim().replace(/\s+/g, ' '),
      property,
      value,
    })),
  )

const describeAll = (list: ReturnType<typeof parse>) =>
  list.map(({ file, selector, property }) => `${file} ${selector} { ${property} }`)

describe.each(Object.entries(pages))('%s design tokens', (_, page) => {
  const tokensCss = readFileSync(page.tokens, 'utf8')
  const palette = names(tokensCss.split('/* Surfaces */')[0]).filter((name) => !name.endsWith('-rgb'))
  const declarations = page.styles.filter((file) => file !== page.tokens).flatMap(parse)

  it('finds the palette and the stylesheets', () => {
    expect(palette.length).toBeGreaterThan(5)
    expect(palette.length).toBeLessThan(names(tokensCss).length)
    expect(declarations.length).toBeGreaterThan(500)
  })

  it('uses palette colours only for artwork', () => {
    const direct = declarations.filter(
      ({ selector, value }) =>
        palette.some((name) => value.includes(`var(${name})`)) && !page.artwork?.test(selector),
    )
    expect(describeAll(direct)).toEqual([])
  })

  it('has no new hex colours on text, lines and flat backgrounds', () => {
    const raw = declarations.filter(
      ({ selector, property, value }) =>
        /#[\da-f]{3,8}\b/i.test(value) &&
        !value.includes('gradient') &&
        /^(color|background|background-color|border.*|outline.*)$/.test(property) &&
        !page.fixedColours.includes(selector),
    )
    expect(describeAll(raw)).toEqual([])
  })

  it('defines every token it uses', () => {
    const known = new Set([...names(tokensCss), ...declarations.map(({ property }) => property), ...page.setAtRuntime])
    const missing = declarations.flatMap(({ file, value }) =>
      [...value.matchAll(/var\((--[\w-]+)(?!\s*,|[\w-])/g)]
        .filter(([, name]) => name.startsWith(page.prefix) && !known.has(name))
        .map(([, name]) => `${file} ${name}`),
    )
    expect(missing).toEqual([])
  })
})
