const amount = new Intl.NumberFormat('en-GB')

export function formatPrice(sovereigns: number): string {
  return `${amount.format(sovereigns)} ${sovereigns === 1 ? 'sovereign' : 'sovereigns'}`
}
