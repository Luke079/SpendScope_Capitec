import { monthsEnding } from '../lib/period.js'
import type { CategoryId, GatewayCategoryDetail, GatewayDetailMonth } from '../types/gateway.js'
import { fixtureStore, requireAccountIds, requireCalendarMonth } from './fixture-store.js'

export async function getCategoryDetail(
  accountNumber: string,
  categoryId: CategoryId,
  month: string,
): Promise<GatewayCategoryDetail> {
  requireCalendarMonth(month)
  const accountIds = requireAccountIds(accountNumber)
  const window = new Set(monthsEnding(month, 6))
  const matches = fixtureStore.categoryDetails.filter(
    (row) => row.categoryId === categoryId && accountIds.includes(row.accountId) && window.has(row.month),
  )
  const months = new Map<string, GatewayDetailMonth>()

  for (const row of matches) {
    const current = months.get(row.month) ?? {
      month: row.month,
      spendCents: 0,
      incomeCents: 0,
      transactions: [],
    }
    current.spendCents += row.spendCents
    current.incomeCents += row.incomeCents
    current.transactions.push(
      ...row.transactions.map((transaction) => ({ ...transaction, accountId: row.accountId })),
    )
    months.set(row.month, current)
  }

  return {
    categoryId,
    months: [...months.values()]
      .map((item) => ({
        ...item,
        transactions: [...item.transactions].sort(
          (a, b) => b.postedAt.localeCompare(a.postedAt) || a.merchant.localeCompare(b.merchant),
        ),
      }))
      .sort((a, b) => a.month.localeCompare(b.month)),
  }
}
