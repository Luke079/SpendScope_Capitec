import type { GatewayMonthSummary } from '../types/gateway.js'
import { fixtureStore, requireAccountIds, requireCalendarMonth } from './fixture-store.js'
import { mergeBuckets } from './merge.js'

export async function getMonthSummary(accountNumber: string, month: string): Promise<GatewayMonthSummary> {
  requireCalendarMonth(month)
  const accountIds = requireAccountIds(accountNumber)
  const matches = fixtureStore.monthSummaries.filter(
    (row) => row.month === month && accountIds.includes(row.accountId),
  )

  return {
    month,
    spendCents: matches.reduce((sum, row) => sum + row.spendCents, 0),
    incomeCents: matches.reduce((sum, row) => sum + row.incomeCents, 0),
    categories: mergeBuckets(matches.map((row) => row.categories)),
  }
}
