export type CollectionSlug = 'arms' | 'relics' | 'alchemy' | 'scholarship'

export interface RoomImage {
  src: string
  srcSet: string
  width: number
  height: number
}

export interface Room {
  name: string
  wing: string
  numeral: string
  image: RoomImage
  focus: string
}

export interface Collection {
  slug: CollectionSlug
  name: string
  summary: string
  room: Room
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'lot'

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
