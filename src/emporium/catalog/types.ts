export type CollectionSlug = 'arms' | 'relics' | 'alchemy' | 'scholarship'

export interface Collection {
  slug: CollectionSlug
  name: string
  summary: string
}

export interface ProductImage {
  src: string
  srcSet: string
  smallSrc: string
  width: number
  height: number
  alt: string
}

export interface Product {
  slug: string
  name: string
  lot: string
  collection: CollectionSlug
  price: number
  summary: string
  description: readonly string[]
  materials: readonly string[]
  provenance: string
  images: readonly [ProductImage, ...ProductImage[]]
  featured: boolean
}
