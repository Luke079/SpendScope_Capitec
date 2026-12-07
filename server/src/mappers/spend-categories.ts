import type { GatewayMonthSummary } from '../gateways/month-summary.js'
import { monthContaining } from '../lib/period.js'
import { labelForCategory } from './category-mapper.js'
import { centsToRand, percentOf } from './money.js'
import type { MonthTotalDto, SpendCategoryDto } from '../types/dto.js'

export function toMonthTotal(month: string, spendCents: number, incomeCents: number): MonthTotalDto {
  return {
    month,
    ...monthContaining(`${month}-01`),
    totalSpent: centsToRand(spendCents),
    totalInflow: centsToRand(incomeCents),
  }
}

export function toSpendCategories(summary: GatewayMonthSummary): SpendCategoryDto[] {
  const spent = summary.categories.filter((row) => row.spendCents > 0)
  const whole = spent.reduce((sum, row) => sum + row.spendCents, 0)

  return spent
    .map((row) => ({
      category: row.categoryId,
      label: labelForCategory(row.categoryId),
      amount: centsToRand(row.spendCents),
      count: row.transactionCount,
      percent: percentOf(row.spendCents, whole),
    }))
    .sort((a, b) => b.amount - a.amount || a.label.localeCompare(b.label))
}
