import { IMAGE_ROOT } from '../../app/config.ts'
import { products } from '../../catalog/products.ts'
import type { CollectionSlug, Product } from '../../catalog/types.ts'

export interface HomeImage {
  src: string
  srcSet: string
  width: number
  height: number
}

export const hall: HomeImage = {
  src: `${IMAGE_ROOT}/grand-hall.webp`,
  srcSet: `${IMAGE_ROOT}/grand-hall-832.webp 832w, ${IMAGE_ROOT}/grand-hall.webp 1664w`,
  width: 1664,
  height: 2496,
}

export const manifesto = {
  dropCap: 'E',
  text: 'MPORIUM is not a shop. It is a house that has kept a register for longer than anyone has kept count. Objects arrive by letter, by inheritance and, now and then, by themselves. We examine every one, record what it will tell us, and hold it in trust until the right keeper asks.',
  gilded: ['house', 'register', 'trust', 'keeper'],
}

export const vitrine = {
  label: 'The Grand Hall',
  title: 'Newly entered in the register.',
  lede: 'Every artefact is shown in the hall once, on the day it is recorded. Choose a lot and it will be brought up into the vitrine.',
}

export const vitrineLots: readonly Product[] = [...products].sort((a, b) => Number(b.featured) - Number(a.featured))

export interface Wing {
  id: string
  name: string
  direction: string
  collection: CollectionSlug
  text: string
  tint: string
  focus: string
  image?: HomeImage
}

export const wings: readonly Wing[] = [
  {
    id: 'armoury',
    name: 'The Armoury',
    direction: 'West wing',
    collection: 'arms',
    text: 'Ceremonial blades rest here on silk, never on hooks. None has been drawn in anger since it entered the house.',
    tint: '#8b1a2b',
    focus: '18% 60%',
  },
  {
    id: 'chapel',
    name: 'The Reliquary Chapel',
    direction: 'North apse',
    collection: 'relics',
    text: 'A quiet room of violet glass where singular objects wait in trust. Visitors lower their voices without being asked.',
    tint: '#5e2f8c',
    focus: '50% 40%',
  },
  {
    id: 'laboratory',
    name: 'The Laboratory',
    direction: 'North-west range',
    collection: 'alchemy',
    text: 'Under the skylight, draughts and vessels are tested, sealed and labelled in a hand that nobody has recognised.',
    tint: '#1f6e48',
    focus: '82% 55%',
  },
  {
    id: 'library',
    name: 'The Library',
    direction: 'East wing',
    collection: 'scholarship',
    text: 'Codices, charts and instruments beneath a painted dome, showing a sky that no longer quite matches ours.',
    tint: '#23407a',
    focus: '65% 30%',
  },
]

export const assaySteps = [
  {
    title: 'Examine',
    text: 'Each artefact spends a full season under the loupe. We test the metal, read the wear and listen for what the object refuses to say.',
  },
  {
    title: 'Record',
    text: 'What survives examination is entered in the register: a lot number, a description, and every owner we can still name.',
  },
  {
    title: 'Strike',
    text: 'Finally the house strikes its hallmark into gold. Monogram, lot and date letter, so no keeper ever has to take our word for it.',
  },
] as const

export const hallmark = { lot: '0509', dateLetter: 'K' } as const

export interface Room {
  id: string
  name: string
  wing: string
  text: string
}

export const rooms: readonly Room[] = [
  {
    id: 'vestibule',
    name: 'The Vestibule',
    wing: 'South entrance',
    text: 'Where letters of introduction are read and coats are taken. Nothing has ever been sold in this room.',
  },
  {
    id: 'hall',
    name: 'The Grand Hall',
    wing: 'Centre',
    text: 'Twelve vitrines and one long table. Every artefact is shown here once, on the day it enters the register.',
  },
  {
    id: 'armoury',
    name: 'The Armoury',
    wing: 'West wing',
    text: 'Blades of office and ceremony, laid on silk in cases of cedar and glass.',
  },
  {
    id: 'library',
    name: 'The Library',
    wing: 'East wing',
    text: 'Codices, charts and instruments under the painted dome. The register itself is kept here.',
  },
  {
    id: 'laboratory',
    name: 'The Laboratory',
    wing: 'North-west range',
    text: 'Draughts and vessels are tested beneath the skylight, then sealed and labelled.',
  },
  {
    id: 'chapel',
    name: 'The Reliquary Chapel',
    wing: 'North apse',
    text: 'Violet glass, low light and singular objects held in trust between keepers.',
  },
  {
    id: 'assay',
    name: 'The Assay Room',
    wing: 'North-east range',
    text: 'Where every object is examined and, if it passes, struck with the hallmark of the house.',
  },
]

export const letters = [
  {
    quote: 'It arrived with a note that said only: it prefers the east window. It does.',
    from: 'A keeper in the eastern provinces',
  },
  {
    quote: 'I asked to see one sword. I was shown it for an hour and asked nothing. I have never been sold to so gently.',
    from: 'A keeper in the northern reach',
  },
  {
    quote: 'The register knew more about my family’s compass than my family did.',
    from: 'A keeper by the coast',
  },
] as const
