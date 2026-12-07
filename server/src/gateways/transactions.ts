import type { GatewayTransaction } from '../types/gateway.js'
import { fixtureStore, requireAccountIds, requireCalendarMonth } from './fixture-store.js'

export async function listTransactions(accountNumber: string, month: string): Promise<GatewayTransaction[]> {
  requireCalendarMonth(month)
  const accountIds = requireAccountIds(accountNumber)
  const transactions = fixtureStore.categoryDetails
    .filter((row) => row.month === month && accountIds.includes(row.accountId))
    .flatMap((row) =>
      row.transactions.map((transaction) => ({
        ...transaction,
        categoryId: row.categoryId,
        accountId: row.accountId,
      })),
    )

  transactions.sort((a, b) => b.postedAt.localeCompare(a.postedAt) || a.merchant.localeCompare(b.merchant))
  return transactions
}
