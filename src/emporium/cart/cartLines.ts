export interface CartLine {
  productSlug: string
  quantity: number
}

export function withLine(lines: readonly CartLine[], productSlug: string): readonly CartLine[] {
  return lines.some((line) => line.productSlug === productSlug) ? lines : [...lines, { productSlug, quantity: 1 }]
}

export function withoutLine(lines: readonly CartLine[], productSlug: string): readonly CartLine[] {
  return lines.filter((line) => line.productSlug !== productSlug)
}

export function countItems(lines: readonly CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0)
}

export function parseStoredLines(raw: string | null): readonly CartLine[] {
  try {
    const stored = JSON.parse(raw ?? '[]') as unknown
    if (!Array.isArray(stored)) return []
    return stored.filter(
      (line): line is CartLine => typeof line?.productSlug === 'string' && typeof line?.quantity === 'number',
    )
  } catch {
    return []
  }
}
