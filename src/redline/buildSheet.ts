export const BUILD_NOTES = [
  {
    title: 'Power-on that still counts',
    body: 'The hero powers on through an animated mask, not a fade or a clip, because Chrome only records the largest paint on an element’s first frame. The render and Anton are preloaded before React boots.',
  },
  {
    title: 'A dial you can operate blind',
    body: 'The intelligence bezel is a role="slider" with a spoken value. It turns by drag, arrow keys, Home and End.',
  },
  {
    title: 'Off-screen means out of reach',
    body: 'Hidden deployment slides are inert, so keyboard focus and screen readers stay on the visible one.',
  },
  {
    title: 'Scroll as a signal',
    body: 'The statement poster and the header’s reading line take scroll progress as a CSS variable, written once per frame with no React re-renders.',
  },
  {
    title: 'Red, rationed',
    body: 'Signal red is reserved for graphics. Small red text uses its own tokens, #FF2A3A on obsidian and #A50B18 on the cold-white sheet, so it clears contrast.',
  },
  {
    title: 'Drawn from data',
    body: 'Callouts, console modes, deployments and specifications are generated from plain data arrays rather than hand-built markup.',
  },
] as const

export const BUILD_READINGS = {
  scores: [
    { label: 'Performance', value: 100 },
    { label: 'Accessibility', value: 100 },
    { label: 'Best practices', value: 100 },
    { label: 'SEO', value: 100 },
  ],
  vitals: [
    { label: 'LCP', value: '1.9 S' },
    { label: 'CLS', value: '0' },
    { label: 'TBT', value: '0 MS' },
  ],
  method:
    'LIGHTHOUSE 13.8 · MOBILE · SIMULATED SLOW 4G · MEDIAN OF 5 RUNS ON THE LIVE PAGE · 11.12.2026',
  verifyUrl:
    'https://pagespeed.web.dev/report?url=https%3A%2F%2Fandreiscutelnicu.vercel.app%2Fredline&form_factor=mobile',
} as const

export const METER_SEGMENTS = 20
