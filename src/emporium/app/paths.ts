import type { CollectionSlug } from '../catalog/types.ts'

export const paths = {
  home: '/',
  allProducts: '/collections/all',
  collection: (slug: CollectionSlug) => `/collections/${slug}`,
  product: (slug: string) => `/products/${slug}`,
  cart: '/cart',
  checkout: '/checkout',
  checkoutConfirmed: '/checkout/confirmed',
} as const
