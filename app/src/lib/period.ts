export type MonthOption = {
  from: string
  to: string
  label: string
}

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

function iso(year: number, monthIndex: number, day: number): string {
  return `${year}-${pad(monthIndex + 1)}-${pad(day)}`
}

export function monthRange(year: number, monthIndex: number): { from: string; to: string } {
  const lastDay = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
  return {
    from: iso(year, monthIndex, 1),
    to: iso(year, monthIndex, lastDay),
  }
}

export function recentMonthOptions(count = 3, now = new Date()): MonthOption[] {
  const options: MonthOption[] = []

  for (let offset = 0; offset < count; offset += 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1)
    const range = monthRange(date.getFullYear(), date.getMonth())
    options.push({
      ...range,
      label: date.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' }),
    })
  }

  return options
}

export function currentMonthRange(now = new Date()): { from: string; to: string } {
  return monthRange(now.getFullYear(), now.getMonth())
}

export function monthOptionsFromInception(
  inceptionDate: string,
  count = 3,
  now = new Date(),
): MonthOption[] {
  return recentMonthOptions(count, now).filter((option) => option.to >= inceptionDate)
}

export function clampPeriod(
  from: string,
  to: string,
  options: MonthOption[],
): { from: string; to: string } {
  if (options.some((option) => option.from === from && option.to === to)) {
    return { from, to }
  }
  const fallback = options[options.length - 1]
  return fallback ? { from: fallback.from, to: fallback.to } : { from, to }
}
