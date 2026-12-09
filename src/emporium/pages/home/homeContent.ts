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

const gildedWords = new Set(manifesto.gilded)

export const manifestoWords = manifesto.text.split(' ').reduce<{ letters: string[]; start: number; gilded: boolean }[]>(
  (words, text) => {
    const previous = words.at(-1)
    const start = previous ? previous.start + previous.letters.length : 0
    const bare = text.replace(/[^a-z]/gi, '').toLowerCase()
    return [...words, { letters: [...text], start, gilded: gildedWords.has(bare) }]
  },
  [],
)

export const manifestoLetterCount = manifestoWords.reduce((count, word) => count + word.letters.length, 0)

export const vitrine = {
  label: 'The Grand Hall',
  title: 'Newly entered in the register.',
  lede: 'Every artefact is shown in the hall once, on the day it is recorded. Choose a lot and it will be brought up into the vitrine.',
}

export const vitrineLots: readonly Product[] = [...products].sort((a, b) => Number(b.featured) - Number(a.featured))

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

export const assayRoomImage: HomeImage = {
  src: `${IMAGE_ROOT}/lucid-origin_a_cinematic_photo_of_An_exquisite_imperial_fantasy_alchemical_laboratory_sophist-0.jpg`,
  srcSet: `${IMAGE_ROOT}/lucid-origin_a_cinematic_photo_of_An_exquisite_imperial_fantasy_alchemical_laboratory_sophist-0.jpg 832w`,
  width: 832,
  height: 1248,
}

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

const roomImages: Record<string, HomeImage> = {
  vestibule: hall,
  hall,
  armoury: {
    src: `${IMAGE_ROOT}/lucid-origin_a_cinematic_photo_of_An_extraordinary_imperial_fantasy_armoury_exclusive_gallery-0.jpg`,
    srcSet: `${IMAGE_ROOT}/lucid-origin_a_cinematic_photo_of_An_extraordinary_imperial_fantasy_armoury_exclusive_gallery-0.jpg 832w`,
    width: 832,
    height: 1248,
  },
  library: {
    src: `${IMAGE_ROOT}/lucid-origin_a_cinematic_photo_of_An_extraordinary_imperial_fantasy_library_magnificent_chamb-0.jpg`,
    srcSet: `${IMAGE_ROOT}/lucid-origin_a_cinematic_photo_of_An_extraordinary_imperial_fantasy_library_magnificent_chamb-0.jpg 832w`,
    width: 832,
    height: 1248,
  },
  laboratory: assayRoomImage,
  chapel: {
    src: `${IMAGE_ROOT}/lucid-origin_a_cinematic_photo_of_A_breathtaking_imperial_fantasy_reliquary_chapel_intimate_s-0.jpg`,
    srcSet: `${IMAGE_ROOT}/lucid-origin_a_cinematic_photo_of_A_breathtaking_imperial_fantasy_reliquary_chapel_intimate_s-0.jpg 832w`,
    width: 832,
    height: 1248,
  },
  assay: assayRoomImage,
}

const roomTints: Record<string, string> = {
  vestibule: '#8b1a2b',
  hall: '#9a7426',
  armoury: '#8b1a2b',
  library: '#23407a',
  laboratory: '#1f6e48',
  chapel: '#5e2f8c',
  assay: '#7b5730',
}

const roomFocus: Record<string, string> = {
  vestibule: '50% 50%',
  hall: '50% 50%',
  armoury: '50% 45%',
  library: '65% 30%',
  laboratory: '82% 55%',
  chapel: '50% 40%',
  assay: '50% 45%',
}

const roomCollections: Partial<Record<string, CollectionSlug>> = {
  armoury: 'arms',
  library: 'scholarship',
  laboratory: 'alchemy',
  chapel: 'relics',
}

export const roomSlides = rooms.map((room) => ({
  ...room,
  collection: roomCollections[room.id],
  image: roomImages[room.id] ?? hall,
  tint: roomTints[room.id] ?? '#9a7426',
  focus: roomFocus[room.id] ?? '50% 50%',
}))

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
