import { describe, expect, it } from 'vitest'
import { collections } from './collections.ts'
import { products } from './products.ts'

describe('catalogue data', () => {
  it('gives every product a unique slug, so every product URL is unique', () => {
    const slugs = products.map((product) => product.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('gives every product a unique four-digit lot number', () => {
    const lots = products.map((product) => product.lot)
    expect(new Set(lots).size).toBe(lots.length)
    for (const lot of lots) expect(lot).toMatch(/^\d{4}$/)
  })

  it('files every product under a collection that exists', () => {
    const slugs = new Set(collections.map((collection) => collection.slug))
    for (const product of products) expect(slugs).toContain(product.collection)
  })

  it('has at least one product in every collection', () => {
    for (const collection of collections) {
      expect(products.some((product) => product.collection === collection.slug)).toBe(true)
    }
  })

  it('prices every product as a positive whole number', () => {
    for (const product of products) {
      expect(Number.isInteger(product.price)).toBe(true)
      expect(product.price).toBeGreaterThan(0)
    }
  })

  it('gives every product image alt text and real dimensions', () => {
    for (const product of products) {
      for (const image of product.images) {
        expect(image.alt.trim()).not.toBe('')
        expect(image.width).toBeGreaterThan(0)
        expect(image.height).toBeGreaterThan(0)
      }
    }
  })

  it('features at least one product for the home page', () => {
    expect(products.some((product) => product.featured)).toBe(true)
  })
})
