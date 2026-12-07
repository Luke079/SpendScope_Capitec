const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const MONTH_PATTERN = /^(\d{4})-(\d{2})$/

export function isCalendarMonth(value: string): boolean {
  const match = MONTH_PATTERN.exec(value)
  if (!match) return false
  const month = Number(match[2])
  return month >= 1 && month <= 12
}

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
