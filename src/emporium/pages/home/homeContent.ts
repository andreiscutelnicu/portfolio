import { IMAGE_ROOT } from '../../app/config.ts'
import type { CollectionSlug } from '../../catalog/types.ts'

export const heroLot = 'celestial-reliquary'

export const placements = [
  { lot: '0347', name: 'Blood Oath', note: 'Placed with a keeper in the northern reach' },
  { lot: '0112', name: 'Dragon’s Heirloom', note: 'Viewed privately in the east gallery' },
  { lot: '0418', name: 'Verdant Elixir', note: 'Recorded and sealed' },
  { lot: '0276', name: 'Codex of Eternity', note: 'Provenance under examination' },
  { lot: '0231', name: 'Astral Compass', note: 'Returned from the observatory' },
  { lot: '0509', name: 'Celestial Reliquary', note: 'Newly entered in the register' },
] as const

export const house = {
  image: {
    src: `${IMAGE_ROOT}/house-interior.webp`,
    srcSet: `${IMAGE_ROOT}/house-interior-768.webp 768w, ${IMAGE_ROOT}/house-interior.webp 1344w`,
    width: 1344,
    height: 679,
    alt: 'A gallery of arched alcoves and gilded shelves, with ornate gold and violet artefacts displayed on marble tables.',
  },
  ledger: [
    { label: 'Lots recorded', value: '0509' },
    { label: 'Keepers', value: 'By introduction' },
    { label: 'Viewings', value: 'By appointment' },
  ],
} as const

export const hallmarkSteps = [
  {
    title: 'Examine',
    text: 'Each artefact spends a full season under the loupe. We test the metal, read the wear and listen for what the object refuses to say.',
  },
  {
    title: 'Record',
    text: 'What survives examination is entered in the register: a lot number, a description, and every owner we can still name.',
  },
  {
    title: 'Stamp',
    text: 'Finally the house strikes its hallmark. Monogram, lot and date letter, so that no keeper ever has to take our word for it.',
  },
] as const

export const hallmarkSample = {
  productSlug: 'dragons-heirloom',
  lot: '0112',
  dateLetter: 'K',
} as const

export const collectionShowcase: Record<CollectionSlug, string> = {
  arms: 'blood-oath',
  relics: 'dragons-heirloom',
  alchemy: 'verdant-elixir',
  scholarship: 'codex-of-eternity',
}

export const dossier = {
  productSlug: 'astral-compass',
  callouts: [
    { id: 'I', label: 'Amethyst bearing', detail: 'Turns freely in any weather', x: 78, y: 12, side: 'right' },
    { id: 'II', label: 'Lapis dial', detail: 'Hand-cut, unsigned', x: 34, y: 38, side: 'left' },
    { id: 'III', label: 'Gilded brass rings', detail: 'Three, concentric, engraved', x: 86, y: 62, side: 'right' },
    { id: 'IV', label: 'Filigree mount', detail: 'A later repair, by another hand', x: 20, y: 86, side: 'left' },
  ],
} as const

export type DossierCallout = (typeof dossier.callouts)[number]
