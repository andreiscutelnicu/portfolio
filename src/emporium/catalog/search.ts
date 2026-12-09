import { paths } from '../app/paths.ts'
import { collections } from './collections.ts'
import { products } from './products.ts'

export interface SearchEntry {
  id: string
  kind: 'lot' | 'room'
  title: string
  meta: string
  to: string
  image: string
  haystack: string
  details: readonly string[]
  featured: boolean
}

export interface SearchResult extends SearchEntry {
  detail?: string
}

const normalise = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, '')
    .toLowerCase()

export const searchIndex: readonly SearchEntry[] = [
  ...products.map((product) => {
    const collection = collections.find((entry) => entry.slug === product.collection)
    return {
      id: `lot-${product.slug}`,
      kind: 'lot' as const,
      title: product.name,
      meta: `Lot ${product.lot} · ${collection?.name ?? ''}`,
      to: paths.product(product.slug),
      image: product.images[0].smallSrc,
      haystack: normalise(
        [product.name, product.lot, product.summary, ...product.materials, product.provenance, collection?.name, collection?.room.name].join(' '),
      ),
      details: [...product.materials, product.summary, product.provenance],
      featured: product.featured,
    }
  }),
  ...collections.map((collection) => ({
    id: `room-${collection.slug}`,
    kind: 'room' as const,
    title: collection.name,
    meta: `${collection.room.name} · ${collection.room.wing}`,
    to: paths.collection(collection.slug),
    image: collection.room.image.src.replace('.webp', '-512.webp'),
    haystack: normalise([collection.name, collection.summary, collection.room.name, collection.room.wing].join(' ')),
    details: [collection.summary],
    featured: true,
  })),
]

export function searchRegister(query: string): readonly SearchResult[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return searchIndex.filter((entry) => entry.featured)

  return searchIndex
    .filter((entry) => terms.every((term) => entry.haystack.includes(term)))
    .map((entry) => {
      const title = normalise(entry.title)
      const score = terms.reduce(
        (total, term) => total + (title.startsWith(term) ? 4 : title.includes(term) ? 2 : 1),
        entry.kind === 'room' ? 0.5 : 0,
      )
      const unmatched = terms.filter((term) => !title.includes(term) && !normalise(entry.meta).includes(term))
      const detail = unmatched.length > 0 ? entry.details.find((text) => unmatched.some((term) => normalise(text).includes(term))) : undefined
      return { entry: { ...entry, detail }, score }
    })
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry)
}

export function highlight(text: string, query: string): readonly { text: string; match: boolean }[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return [{ text, match: false }]
  const plain = [...text].map((character) => character.normalize('NFD')[0].toLowerCase()).join('')
  const marks = new Array<boolean>(text.length).fill(false)
  for (const term of terms) {
    for (let at = plain.indexOf(term); at !== -1; at = plain.indexOf(term, at + 1)) {
      marks.fill(true, at, at + term.length)
    }
  }
  const parts: { text: string; match: boolean }[] = []
  for (let index = 0; index < text.length; index += 1) {
    const last = parts.at(-1)
    if (last && last.match === marks[index]) last.text += text[index]
    else parts.push({ text: text[index], match: marks[index] })
  }
  return parts
}
