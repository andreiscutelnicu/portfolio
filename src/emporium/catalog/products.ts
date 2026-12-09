import { IMAGE_ROOT } from '../app/config.ts'
import type { Product, ProductImage } from './types.ts'

function image(file: string, width: number, height: number, alt: string): ProductImage {
  const base = `${IMAGE_ROOT}/products/${file}`
  return {
    src: `${base}.webp`,
    srcSet: `${base}-512.webp 512w, ${base}.webp ${width}w`,
    smallSrc: `${base}-512.webp`,
    width,
    height,
    alt,
  }
}

export const products: readonly Product[] = [
  {
    slug: 'dragons-heirloom',
    name: 'Dragon’s Heirloom',
    lot: '0112',
    collection: 'relics',
    price: 18500,
    summary: 'An amethyst-scaled egg bound in a gilded filigree band.',
    description: [
      'The shell is cool to the touch and has never been seen to change. The band was added later, by a goldsmith who left no mark.',
      'Set on four cast claws and sold with its travelling case.',
    ],
    materials: ['Amethyst-scaled shell', 'Gilded filigree band', 'Cast gold claws'],
    provenance: 'Recorded in the eastern vaults. Origin unrecorded.',
    images: [
      image('dragons-heirloom', 1024, 1024, 'A purple scaled egg wrapped in a gold filigree band set with an amethyst, standing on gold claw feet.'),
    ],
    featured: true,
  },
  {
    slug: 'blood-oath',
    name: 'Blood Oath',
    lot: '0347',
    collection: 'arms',
    price: 24000,
    summary: 'A crimson longsword with a ruby-set gold guard.',
    description: [
      'Forged for a ceremony, never for a battle. Whoever swore on it is no longer named in the record.',
    ],
    materials: ['Crimson steel blade', 'Gold guard and pommel', 'Ruby cabochons'],
    provenance: 'Surrendered to the house by a ducal estate.',
    images: [
      image('blood-oath', 832, 1248, 'A full-length longsword with a crimson blade, a wrapped red grip and an ornate gold guard set with rubies.'),
      image('blood-oath-detail', 832, 1248, 'Close view of the sword’s carved gold guard, ruby settings and engraved crimson blade.'),
    ],
    featured: true,
  },
  {
    slug: 'verdant-elixir',
    name: 'Verdant Elixir',
    lot: '0418',
    collection: 'alchemy',
    price: 3200,
    summary: 'An emerald draught sealed in jewel-cut crystal and gold.',
    description: [
      'The liquid keeps its colour in total darkness. The stopper has not been lifted since the vessel was sealed.',
    ],
    materials: ['Faceted crystal vessel', 'Gold filigree cage', 'Emerald stopper'],
    provenance: 'Acquired from an apothecary’s estate.',
    images: [
      image('verdant-elixir', 1024, 1024, 'A round faceted bottle of glowing green liquid in an ornate gold cage, topped with an emerald stopper.'),
    ],
    featured: false,
  },
  {
    slug: 'astral-compass',
    name: 'Astral Compass',
    lot: '0231',
    collection: 'scholarship',
    price: 9750,
    summary: 'Concentric gilded rings over a lapis dial.',
    description: [
      'It points to no fixed north. Navigators who carried it recorded where it pointed, never why.',
    ],
    materials: ['Lapis dial', 'Gilded brass rings', 'Amethyst bearings'],
    provenance: 'From a naval observatory, since decommissioned.',
    images: [
      image('astral-compass', 1024, 1024, 'A gold compass with a deep blue dial, a star-shaped needle and small amethyst settings.'),
    ],
    featured: false,
  },
  {
    slug: 'codex-of-eternity',
    name: 'Codex of Eternity',
    lot: '0276',
    collection: 'scholarship',
    price: 12400,
    summary: 'A burgundy binding with gilt corners and a single amethyst.',
    description: [
      'Its pages are blank to every reader but one. The house has not yet learned who that is.',
    ],
    materials: ['Tooled burgundy leather', 'Gilt corner pieces', 'Amethyst boss'],
    provenance: 'Provenance unrecorded.',
    images: [
      image('codex-of-eternity', 1024, 1024, 'A thick book bound in embossed burgundy leather with gold corners and a large amethyst set in the cover.'),
    ],
    featured: false,
  },
  {
    slug: 'celestial-reliquary',
    name: 'Celestial Reliquary',
    lot: '0509',
    collection: 'relics',
    price: 36000,
    summary: 'A violet crystal sphere held in three gilded rings.',
    description: [
      'The sphere turns slowly when the room is quiet. Nothing inside it has ever been identified.',
    ],
    materials: ['Violet crystal sphere', 'Gilded armature', 'Amethyst settings'],
    provenance: 'Kept in a private chapel for four generations.',
    images: [
      image('celestial-reliquary', 1024, 1024, 'A glowing violet crystal sphere held inside gold rings on an ornate gold stand.'),
    ],
    featured: true,
  },
  {
    slug: 'heralds-blade',
    name: 'Herald’s Blade',
    lot: '0388',
    collection: 'arms',
    price: 14800,
    summary: 'A slender crimson sword, carried before processions and never drawn.',
    description: [
      'Lighter than it looks, and balanced to be held upright for hours. By the standards of the Armoury its guard is plain, which is why heralds preferred it.',
      'Sold with its scabbard of red leather and a carrying sash.',
    ],
    materials: ['Crimson steel blade', 'Gilded cross-guard', 'Ruby pommel'],
    provenance: 'Retired from a city’s ceremonial guard.',
    images: [
      image('heralds-blade', 1024, 1024, 'A slender sword with a crimson blade, a red grip and a simple gold cross-guard set with small rubies.'),
    ],
    featured: false,
  },
  {
    slug: 'crowned-draught',
    name: 'Crowned Draught',
    lot: '0442',
    collection: 'alchemy',
    price: 5600,
    summary: 'A globe of green glass beneath a jewelled gold crown.',
    description: [
      'The liquid is said to clear when it is held by the right keeper. It has not cleared yet.',
    ],
    materials: ['Emerald glass globe', 'Gold filigree collar', 'Jewelled crown stopper'],
    provenance: 'Found sealed in the Laboratory’s own stores.',
    images: [
      image('crowned-draught', 1024, 1024, 'A round green glass bottle wrapped in gold filigree and closed with a tall gold crown stopper set with emeralds.'),
    ],
    featured: false,
  },
]
