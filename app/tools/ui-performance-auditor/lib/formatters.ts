export function formatScore(score: number) {
  return `${Math.round(score)}/100`
}

export function formatVital(value: number, unit: string) {
  return `${value}${unit}`
}