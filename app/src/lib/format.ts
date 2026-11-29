const zar = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
})

const day = new Intl.DateTimeFormat('en-ZA', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

const monthYear = new Intl.DateTimeFormat('en-ZA', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatZar(amount: number): string {
  return zar.format(amount)
}

export function formatZarAbs(amount: number): string {
  return zar.format(Math.abs(amount))
}

export function formatDay(isoDate: string): string {
  return day.format(new Date(`${isoDate}T00:00:00.000Z`))
}

export function formatMonthYear(isoDate: string): string {
  return monthYear.format(new Date(`${isoDate}T00:00:00.000Z`))
}

export function formatPct(value: number): string {
  const rounded = Math.abs(value).toFixed(1)
  const sign = value > 0 ? '+' : value < 0 ? '−' : ''
  return `${sign}${rounded}%`
}
