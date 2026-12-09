import { collections } from './collections.ts'
import { products } from './products.ts'
import type { Collection, Product, SortKey } from './types.ts'

export function getCollection(slug: string): Collection | undefined {
  return collections.find((collection) => collection.slug === slug)
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getProductsInCollection(slug?: string): readonly Product[] {
  return slug ? products.filter((product) => product.collection === slug) : products
}

export function getFeaturedProducts(): readonly Product[] {
  return products.filter((product) => product.featured)
}

export function getRelatedProducts(product: Product): readonly Product[] {
  return products.filter(
    (candidate) => candidate.collection === product.collection && candidate.slug !== product.slug,
  )
}

export const sortOptions: readonly { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'lot', label: 'Register order' },
  { key: 'price-asc', label: 'Price, low to high' },
  { key: 'price-desc', label: 'Price, high to low' },
]

export function toSortKey(value: string | null): SortKey {
  return sortOptions.find((option) => option.key === value)?.key ?? 'featured'
}

export function sortProducts(list: readonly Product[], sort: SortKey): readonly Product[] {
  const sorted = [...list]
  if (sort === 'price-asc') return sorted.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return sorted.sort((a, b) => b.price - a.price)
  sorted.sort((a, b) => a.lot.localeCompare(b.lot))
  if (sort === 'featured') sorted.sort((a, b) => Number(b.featured) - Number(a.featured))
  return sorted
}

export function getOnwardProducts(product: Product, limit = 3): readonly Product[] {
  return products
    .filter((candidate) => candidate.collection !== product.collection)
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, limit)
}
