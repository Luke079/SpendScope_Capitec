import { monthsEnding } from '../lib/period.js'
import type { GatewayHistoryMonth } from '../types/gateway.js'
import { fixtureStore, requireAccountIds, requireCalendarMonth } from './fixture-store.js'
import { mergeBuckets } from './merge.js'

export async function getMonthHistory(accountNumber: string, month: string): Promise<GatewayHistoryMonth[]> {
  requireCalendarMonth(month)
  const accountIds = requireAccountIds(accountNumber)

  return monthsEnding(month, 6).flatMap((key) => {
    const matches = fixtureStore.monthHistory.filter(
      (row) => row.month === key && accountIds.includes(row.accountId),
    )
    if (matches.length === 0) return []

    return [
      {
        month: key,
        spendCents: matches.reduce((sum, row) => sum + row.spendCents, 0),
        incomeCents: matches.reduce((sum, row) => sum + row.incomeCents, 0),
        categories: mergeBuckets(matches.map((row) => row.categories)),
      },
    ]
  })
}
