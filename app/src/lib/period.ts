export type MonthOption = {
  month: string
  label: string
}

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function monthKey(year: number, monthIndex: number): string {
  return `${year}-${pad(monthIndex + 1)}`
}

export function recentMonthOptions(count = 3, now = new Date()): MonthOption[] {
  const options: MonthOption[] = []

  for (let offset = 0; offset < count; offset += 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1)
    options.push({
      month: monthKey(date.getFullYear(), date.getMonth()),
      label: date.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' }),
    })
  }

  return options
}

export function currentMonth(now = new Date()): string {
  return monthKey(now.getFullYear(), now.getMonth())
}

export function monthOptionsFromInception(
  inceptionDate: string,
  count = 3,
  now = new Date(),
): MonthOption[] {
  const inceptionMonth = inceptionDate.slice(0, 7)
  return recentMonthOptions(count, now).filter((option) => option.month >= inceptionMonth)
}

export function clampMonth(month: string, options: MonthOption[]): string {
  if (options.some((option) => option.month === month)) return month
  return options[0]?.month ?? month
}
