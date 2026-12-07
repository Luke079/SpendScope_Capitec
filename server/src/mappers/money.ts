export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100
}

export function centsToRand(cents: number): number {
  return roundCurrency(cents / 100)
}

export function averageCurrency(values: number[]): number | null {
  if (values.length === 0) return null
  return roundCurrency(values.reduce((sum, value) => sum + value, 0) / values.length)
}

export function percentOf(part: number, whole: number): number {
  if (whole === 0) return 0
  return (part / whole) * 100
}
