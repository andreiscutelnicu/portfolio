export const buildNotes = [
  {
    title: 'Water that answers the scroll',
    body: 'The atlas ripple is an SVG turbulence and displacement filter. Its strength follows how fast you scroll, decays each frame, and the loop stops entirely once the water is still.',
  },
  {
    title: 'Two instruments, one clock',
    body: 'The Night Watch star and the sky chart share a single four-second rotation and easing, and the rolling digits blur in proportion to how fast they turn.',
  },
  {
    title: 'Revealed, never hidden',
    body: 'Scroll reveals run on IntersectionObserver, and their hidden states only apply once JavaScript arms them, so every line is readable without scripts or with reduced motion.',
  },
  {
    title: 'Reflections without echoes',
    body: 'Mirrored copy is aria-hidden and inert, so screen readers and keyboards meet each line exactly once.',
  },
  {
    title: 'Original plates',
    body: 'The relic and journal plates are original renders, compressed to WebP at two widths with srcset and intrinsic sizes, each between 40 and 105 KB.',
  },
  {
    title: 'Nothing borrowed',
    body: 'React and the platform: no animation library, no UI kit, and self-hosted font subsets.',
  },
]

export const buildReadings = {
  scores: [
    { label: 'Performance', value: 99 },
    { label: 'Accessibility', value: 96 },
    { label: 'Best practices', value: 100 },
    { label: 'SEO', value: 100 },
  ],
  vitals: [
    { label: 'Largest paint', value: '2.2 s' },
    { label: 'Layout shift', value: '0' },
    { label: 'Blocking time', value: '0 ms' },
  ],
  method:
    'Lighthouse 13.8, mobile with simulated slow 4G. Median of five runs on the live page, 11 December 2026.',
  note: 'Accessibility reads 96 when the audit catches text halfway through its mist reveal; once settled, it passes.',
  verifyUrl:
    'https://pagespeed.web.dev/report?url=https%3A%2F%2Fandreiscutelnicu.vercel.app%2Faden&form_factor=mobile',
}

export const gaugeTicks = Array.from({ length: 48 }, (_, index) => {
  const angle = (index / 48) * Math.PI * 2
  const major = index % 12 === 0
  const outer = 48
  const inner = major ? 42 : 45
  const point = (radius: number) => ({
    x: +(50 + Math.sin(angle) * radius).toFixed(2),
    y: +(50 - Math.cos(angle) * radius).toFixed(2),
  })
  return { index, major, from: point(outer), to: point(inner) }
})
