import { IMAGE_ROOT } from '../app/config.ts'
import type { Collection, Room, RoomImage } from './types.ts'

function roomImage(file: string): RoomImage {
  const base = `${IMAGE_ROOT}/rooms/${file}`
  return {
    src: `${base}.webp`,
    srcSet: `${base}-512.webp 512w, ${base}.webp 832w`,
    width: 832,
    height: 1248,
  }
}

export const grandHall: Room = {
  name: 'The Grand Hall',
  wing: 'Centre',
  numeral: 'II',
  image: {
    src: `${IMAGE_ROOT}/grand-hall.webp`,
    srcSet: `${IMAGE_ROOT}/grand-hall-832.webp 832w, ${IMAGE_ROOT}/grand-hall.webp 1664w`,
    width: 1664,
    height: 2496,
  },
  focus: '50% 50%',
}

export const collections: readonly Collection[] = [
  {
    slug: 'arms',
    name: 'Arms',
    summary: 'Ceremonial blades and arms of office.',
    room: { name: 'The Armoury', wing: 'West wing', numeral: 'III', image: roomImage('armoury'), focus: '50% 45%' },
  },
  {
    slug: 'relics',
    name: 'Relics',
    summary: 'Singular objects, held in trust between keepers.',
    room: { name: 'The Reliquary Chapel', wing: 'North apse', numeral: 'VI', image: roomImage('chapel'), focus: '50% 40%' },
  },
  {
    slug: 'alchemy',
    name: 'Alchemy',
    summary: 'Draughts, vessels and the instruments of transmutation.',
    room: { name: 'The Laboratory', wing: 'North-west range', numeral: 'V', image: roomImage('laboratory'), focus: '70% 55%' },
  },
  {
    slug: 'scholarship',
    name: 'Scholarship',
    summary: 'Instruments and codices from the learned houses.',
    room: { name: 'The Library', wing: 'East wing', numeral: 'IV', image: roomImage('library'), focus: '60% 30%' },
  },
]
