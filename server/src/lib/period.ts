const DAY_MS = 24 * 60 * 60 * 1000
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function isIsoDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false
  const parsed = parseIsoDate(value)
  return formatIsoDate(parsed) === value
}

export function parseIsoDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS)
}

export function inclusiveDayCount(from: string, to: string): number {
  const start = parseIsoDate(from).getTime()
  const end = parseIsoDate(to).getTime()
  return Math.floor((end - start) / DAY_MS) + 1
}

export function isFullMonth(from: string, to: string): boolean {
  const month = monthContaining(from)
  return month.from === from && month.to === to
}

export function previousPeriod(from: string, to: string): { from: string; to: string } {
  if (isFullMonth(from, to)) {
    const start = parseIsoDate(from)
    const previousMonthStart = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() - 1, 1))
    return monthContaining(formatIsoDate(previousMonthStart))
  }

  const days = inclusiveDayCount(from, to)
  const prevTo = addDays(parseIsoDate(from), -1)
  const prevFrom = addDays(prevTo, -(days - 1))
  return { from: formatIsoDate(prevFrom), to: formatIsoDate(prevTo) }
}

export function isInPeriod(isoDateTime: string, from: string, to: string): boolean {
  const day = isoDateTime.slice(0, 10)
  return day >= from && day <= to
}

export function monthsEnding(month: string, count: number): string[] {
  const [year, monthIndex] = month.split('-').map(Number)
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(Date.UTC(year, monthIndex - 1 - (count - 1 - index), 1))
    const nextYear = date.getUTCFullYear()
    const nextMonth = String(date.getUTCMonth() + 1).padStart(2, '0')
    return `${nextYear}-${nextMonth}`
  })
}

export function monthContaining(isoDate: string): { from: string; to: string } {
  const date = parseIsoDate(isoDate.slice(0, 10))
  const from = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1))
  const to = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0))
  return { from: formatIsoDate(from), to: formatIsoDate(to) }
}
