export type TiltShape = 'circle' | 'square' | 'triangle' | 'ring' | 'diamond'

export const TILT_ITEMS = [
  {
    shape: 'circle',
    number: '0101',
    name: 'Circle',
    from: '#ff8a6a',
    to: '#ed4b3e',
    summary: 'The card leans towards the pointer and a soft highlight follows it across the surface.',
    specs: [
      ['Tilt', '±6°'],
      ['Glare', 'Radial'],
      ['Easing', 'Expo out'],
    ],
  },
  {
    shape: 'square',
    number: '0214',
    name: 'Square',
    from: '#ffc56a',
    to: '#ff8a24',
    summary: 'Switching items lifts the old shape away and settles the new one after a short delay.',
    specs: [
      ['Exit', '0.5 s'],
      ['Enter', '0.9 s'],
      ['Delay', '0.25 s'],
    ],
  },
  {
    shape: 'triangle',
    number: '0327',
    name: 'Triangle',
    from: '#9fd48a',
    to: '#4f9a5a',
    summary: 'The tab indicator slides between options instead of jumping, driven by one custom property.',
    specs: [
      ['Indicator', 'translate'],
      ['Variable', '--active'],
      ['Duration', '0.6 s'],
    ],
  },
  {
    shape: 'ring',
    number: '0438',
    name: 'Ring',
    from: '#8ac2ff',
    to: '#3f6fd8',
    summary: 'On touch screens a horizontal swipe on the card steps through the items.',
    specs: [
      ['Threshold', '48 px'],
      ['Axis', 'Horizontal'],
      ['Scroll', 'pan-y kept'],
    ],
  },
  {
    shape: 'diamond',
    number: '0552',
    name: 'Diamond',
    from: '#c9a2ff',
    to: '#7a4fd0',
    summary: 'Each digit of the counter rolls on its own reel, staggered from left to right.',
    specs: [
      ['Reels', '4'],
      ['Stagger', '70 ms'],
      ['Digits', '0–9'],
    ],
  },
] as const satisfies readonly {
  shape: TiltShape
  number: string
  name: string
  from: string
  to: string
  summary: string
  specs: readonly (readonly [string, string])[]
}[]
