import { loadJson } from '../lib/load-json.js'
import type { GatewayCategoryBucket } from './merge.js'
import { accountIdsFor } from './account-ids.js'
import { mergeBuckets } from './merge.js'

export type GatewayMonthSummary = {
  month: string
  spendCents: number
  incomeCents: number
  categories: GatewayCategoryBucket[]
}

type StoredMonthSummary = GatewayMonthSummary & {
  accountId: string
}

const rows = loadJson<StoredMonthSummary[]>(import.meta.url, '../fixtures/month-summaries.json')

export function getMonthSummary(accountNumber: string, month: string): GatewayMonthSummary {
  const accountIds = accountIdsFor(accountNumber)
  const matches = rows.filter((row) => row.month === month && accountIds.includes(row.accountId))

  return {
    month,
    spendCents: matches.reduce((sum, row) => sum + row.spendCents, 0),
    incomeCents: matches.reduce((sum, row) => sum + row.incomeCents, 0),
    categories: mergeBuckets(matches.map((row) => row.categories)),
  }
}
