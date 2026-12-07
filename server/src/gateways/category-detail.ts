import { loadJson } from '../lib/load-json.js'
import type { CategoryId } from '../types/dto.js'
import { accountIdsFor } from './account-ids.js'

export type GatewayDetailTransaction = {
  id: string
  postedAt: string
  merchant: string
  description: string
  amountCents: number
}

export type GatewayDetailMonth = {
  month: string
  spendCents: number
  incomeCents: number
  transactions: GatewayDetailTransaction[]
}

export type GatewayCategoryDetail = {
  categoryId: CategoryId
  months: GatewayDetailMonth[]
}

type StoredDetailMonth = GatewayDetailMonth & {
  accountId: string
  categoryId: CategoryId
}

const rows = loadJson<StoredDetailMonth[]>(import.meta.url, '../fixtures/category-details.json')

export function getCategoryDetail(
  accountNumber: string,
  categoryId: CategoryId,
  from: string,
  to: string,
): GatewayCategoryDetail {
  const accountIds = accountIdsFor(accountNumber)
  const fromMonth = from.slice(0, 7)
  const toMonth = to.slice(0, 7)
  const matches = rows.filter(
    (row) =>
      row.categoryId === categoryId &&
      accountIds.includes(row.accountId) &&
      row.month >= fromMonth &&
      row.month <= toMonth,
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
    current.transactions.push(...row.transactions)
    months.set(row.month, current)
  }

  return {
    categoryId,
    months: [...months.values()]
      .map((month) => ({
        ...month,
        transactions: [...month.transactions].sort(
          (a, b) => b.postedAt.localeCompare(a.postedAt) || a.merchant.localeCompare(b.merchant),
        ),
      }))
      .sort((a, b) => a.month.localeCompare(b.month)),
  }
}
