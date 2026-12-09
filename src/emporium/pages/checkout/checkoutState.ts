import { useCallback, useEffect, useState } from 'react'
import type { Product } from '../../catalog/types.ts'

export type StepKey = 'keeper' | 'delivery' | 'settlement'
export type DeliveryMethod = 'courier' | 'collect'
export type Settlement = 'credit' | 'coin' | 'deposit'

export interface CheckoutDraft {
  name: string
  email: string
  address: string
  city: string
  postcode: string
  realm: string
  method: DeliveryMethod
  date: string
  slot: string
  note: string
  settlement: Settlement | ''
  bankHouse: string
  terms: boolean
}

export type CheckoutErrors = Partial<Record<keyof CheckoutDraft, string>>

export interface PlacedOrder {
  reference: string
  placedAt: string
  name: string
  email: string
  delivery: string
  settlement: string
  lots: readonly { slug: string; name: string; lot: string; price: number }[]
  total: number
}

export const steps: readonly { key: StepKey; numeral: string; label: string }[] = [
  { key: 'keeper', numeral: 'I', label: 'Keeper' },
  { key: 'delivery', numeral: 'II', label: 'Delivery' },
  { key: 'settlement', numeral: 'III', label: 'Settlement' },
]

export const collectionSlots = [
  { value: 'morning', label: 'Morning', detail: '10 – 12, in the Grand Hall' },
  { value: 'afternoon', label: 'Afternoon', detail: '2 – 5, in the Grand Hall' },
  { value: 'evening', label: 'After hours', detail: '8 – 10, by candlelight' },
] as const

export const settlements: readonly { value: Settlement; label: string; detail: string }[] = [
  { value: 'credit', label: 'Letter of credit', detail: 'Drawn on your bank house and settled before the courier departs.' },
  { value: 'coin', label: 'Sovereigns on delivery', detail: 'Counted by the courier at your door, in your presence.' },
  { value: 'deposit', label: 'Held deposit', detail: 'Drawn from a deposit you already keep with the house.' },
]

const DRAFT_KEY = 'emporium-checkout'
const ORDER_KEY = 'emporium-order'

const emptyDraft: CheckoutDraft = {
  name: '',
  email: '',
  address: '',
  city: '',
  postcode: '',
  realm: '',
  method: 'courier',
  date: '',
  slot: '',
  note: '',
  settlement: '',
  bankHouse: '',
  terms: false,
}

function readJson<T>(key: string): T | null {
  try {
    const value = window.sessionStorage.getItem(key)
    return value ? (JSON.parse(value) as T) : null
  } catch {
    return null
  }
}

export function useCheckoutDraft() {
  const [draft, setDraft] = useState<CheckoutDraft>(() => ({ ...emptyDraft, ...readJson<CheckoutDraft>(DRAFT_KEY) }))

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
    } catch {
      /* empty */
    }
  }, [draft])

  const update = useCallback((patch: Partial<CheckoutDraft>) => setDraft((current) => ({ ...current, ...patch })), [])
  return [draft, update] as const
}

export function toStep(value: string | null): StepKey {
  return steps.find((step) => step.key === value)?.key ?? 'keeper'
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validate(step: StepKey, draft: CheckoutDraft): CheckoutErrors {
  const errors: CheckoutErrors = {}
  if (step === 'keeper') {
    if (!draft.name.trim()) errors.name = 'Enter the name the lots should be registered to.'
    if (!draft.email.trim()) errors.email = 'Enter an email address so the courier can write to you.'
    else if (!emailPattern.test(draft.email.trim())) errors.email = 'Enter an email address in the form name@house.com.'
  }
  if (step === 'delivery') {
    if (draft.method === 'courier') {
      if (!draft.address.trim()) errors.address = 'Enter the address the courier should call at.'
      if (!draft.city.trim()) errors.city = 'Enter a town or city.'
      if (!draft.realm.trim()) errors.realm = 'Enter a country or realm.'
      if (!draft.date) errors.date = 'Choose a day for the courier to call.'
    } else if (!draft.slot) {
      errors.slot = 'Choose a time to collect from the Grand Hall.'
    }
  }
  if (step === 'settlement') {
    if (!draft.settlement) errors.settlement = 'Choose how you will settle.'
    if (draft.settlement === 'credit' && !draft.bankHouse.trim()) errors.bankHouse = 'Enter the bank house the letter is drawn on.'
    if (!draft.terms) errors.terms = 'Accept the terms of keeping to continue.'
  }
  return errors
}

export function firstIncompleteStep(draft: CheckoutDraft, upTo: StepKey): StepKey {
  for (const step of steps) {
    if (step.key === upTo) return upTo
    if (Object.keys(validate(step.key, draft)).length > 0) return step.key
  }
  return upTo
}

export function upcomingDates(from: Date, count: number) {
  const format = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(from)
    date.setDate(from.getDate() + index + 2)
    const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    return { value, label: format.format(date) }
  })
}

export function describeDelivery(draft: CheckoutDraft): string {
  if (draft.method === 'collect') {
    const slot = collectionSlots.find((option) => option.value === draft.slot)
    return `Collected from the Grand Hall${slot ? `, ${slot.label.toLowerCase()}` : ''}`
  }
  const [year, month, day] = draft.date.split('-').map(Number)
  const when = draft.date
    ? new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(year, month - 1, day))
    : ''
  return `House courier to ${draft.city}${when ? `, ${when}` : ''}`
}

export function placeOrder(draft: CheckoutDraft, items: readonly Product[], now: Date): PlacedOrder {
  const order: PlacedOrder = {
    reference: `K-${String(now.getTime()).slice(-6)}`,
    placedAt: now.toISOString(),
    name: draft.name.trim(),
    email: draft.email.trim(),
    delivery: describeDelivery(draft),
    settlement: settlements.find((option) => option.value === draft.settlement)?.label ?? '',
    lots: items.map(({ slug, name, lot, price }) => ({ slug, name, lot, price })),
    total: items.reduce((total, product) => total + product.price, 0),
  }
  try {
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order))
    window.sessionStorage.removeItem(DRAFT_KEY)
  } catch {
    /* empty */
  }
  return order
}

export function readPlacedOrder(): PlacedOrder | null {
  return readJson<PlacedOrder>(ORDER_KEY)
}
