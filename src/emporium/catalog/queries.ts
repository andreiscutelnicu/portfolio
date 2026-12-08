import { collections } from './collections.ts'
import { products } from './products.ts'
import type { Collection, Product } from './types.ts'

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
