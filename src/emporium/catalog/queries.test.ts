import { describe, expect, it } from 'vitest'
import { products } from './products.ts'
import {
  getCollection,
  getOnwardProducts,
  getProduct,
  getProductsInCollection,
  getRelatedProducts,
  sortProducts,
  toSortKey,
} from './queries.ts'

const prices = (list: readonly { price: number }[]) => list.map((product) => product.price)

describe('lookups', () => {
  it('finds a product and a collection by slug', () => {
    expect(getProduct('blood-oath')?.name).toBe('Blood Oath')
    expect(getCollection('arms')?.name).toBe('Arms')
  })

  it('returns undefined for unknown slugs, so the page can show a 404', () => {
    expect(getProduct('no-such-lot')).toBeUndefined()
    expect(getCollection('no-such-room')).toBeUndefined()
  })

  it('lists every product when no collection is given', () => {
    expect(getProductsInCollection()).toHaveLength(products.length)
  })

  it('lists only the chosen collection', () => {
    const arms = getProductsInCollection('arms')
    expect(arms.length).toBeGreaterThan(0)
    for (const product of arms) expect(product.collection).toBe('arms')
  })
})

describe('sortProducts', () => {
  it('sorts by price, low to high', () => {
    const sorted = prices(sortProducts(products, 'price-asc'))
    expect(sorted).toEqual([...sorted].sort((a, b) => a - b))
  })

  it('sorts by price, high to low', () => {
    const sorted = prices(sortProducts(products, 'price-desc'))
    expect(sorted).toEqual([...sorted].sort((a, b) => b - a))
  })

  it('sorts by lot number in register order', () => {
    const lots = sortProducts(products, 'lot').map((product) => product.lot)
    expect(lots).toEqual([...lots].sort())
  })

  it('puts featured products first, then register order', () => {
    const sorted = sortProducts(products, 'featured')
    const firstPlain = sorted.findIndex((product) => !product.featured)
    expect(sorted.slice(firstPlain).some((product) => product.featured)).toBe(false)
  })

  it('never reorders the original list', () => {
    const before = products.map((product) => product.slug)
    sortProducts(products, 'price-desc')
    expect(products.map((product) => product.slug)).toEqual(before)
  })
})

describe('toSortKey', () => {
  it('accepts a known sort from the URL', () => {
    expect(toSortKey('price-asc')).toBe('price-asc')
  })

  it('falls back to featured for a missing or tampered URL value', () => {
    expect(toSortKey(null)).toBe('featured')
    expect(toSortKey('drop-table')).toBe('featured')
  })
})

describe('recommendations', () => {
  const product = getProduct('blood-oath')!

  it('suggests related lots from the same collection, never the lot itself', () => {
    const related = getRelatedProducts(product)
    expect(related.length).toBeGreaterThan(0)
    for (const candidate of related) {
      expect(candidate.collection).toBe(product.collection)
      expect(candidate.slug).not.toBe(product.slug)
    }
  })

  it('suggests onward lots from other collections, up to the limit', () => {
    const onward = getOnwardProducts(product, 3)
    expect(onward).toHaveLength(3)
    for (const candidate of onward) expect(candidate.collection).not.toBe(product.collection)
  })
})
