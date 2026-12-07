import { monthsEnding } from '../lib/period.js'
import { loadJson } from '../lib/load-json.js'
import type { GatewayCategoryBucket } from './merge.js'
import { accountIdsFor } from './account-ids.js'
import { mergeBuckets } from './merge.js'

export type GatewayHistoryMonth = {
  month: string
  spendCents: number
  incomeCents: number
  categories: GatewayCategoryBucket[]
}

type StoredHistoryMonth = GatewayHistoryMonth & {
  accountId: string
}

const rows = loadJson<StoredHistoryMonth[]>(import.meta.url, '../fixtures/month-history.json')

export function getMonthHistory(accountNumber: string, month: string): GatewayHistoryMonth[] {
  const accountIds = accountIdsFor(accountNumber)

  return monthsEnding(month, 6).flatMap((key) => {
    const matches = rows.filter((row) => row.month === key && accountIds.includes(row.accountId))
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
