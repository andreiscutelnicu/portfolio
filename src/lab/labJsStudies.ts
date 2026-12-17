export const glassStep = { small: 16, large: 48 } as const

export const glassBackdropLines = [
  'LIGHT BENDS',
  'THROUGH GLASS',
  'LIGHT BENDS',
  'THROUGH GLASS',
  'LIGHT BENDS',
] as const

export const morphCards = [
  { id: 'dawn', title: 'Dawn', hue: 35, text: 'Warm, low light that flatters everything it touches. The first card in the set.' },
  { id: 'moss', title: 'Moss', hue: 140, text: 'A soft green with a lot of grey in it. Calm enough to sit behind dense text.' },
  { id: 'tide', title: 'Tide', hue: 220, text: 'Cool blue that reads as trustworthy and quiet. Good for long sessions.' },
  { id: 'ember', title: 'Ember', hue: 15, text: 'A hot, saturated red-orange. Use it sparingly, for the one thing that matters.' },
  { id: 'slate', title: 'Slate', hue: 260, text: 'Almost neutral, with a hint of violet. Holds its own next to any accent.' },
  { id: 'bloom', title: 'Bloom', hue: 330, text: 'A bright pink that pairs well with deep neutrals and lots of space.' },
] as const

export type MorphCard = (typeof morphCards)[number]

export const themeDefaults = { hue: 250, vividness: 0.16 } as const
