import type { Request, Response } from 'express'
import { config } from '../config.js'
import type { Gateways } from '../gateways/index.js'
import { parseOptionalString } from '../lib/parse-query.js'
import { resolvePeriod, transactionsInPeriod } from '../lib/resolve-period.js'
import type { CategoryId, TransactionsResponseDto } from '../types/dto.js'

const CATEGORIES = new Set<CategoryId>([
  'groceries',
  'transport',
  'eatingOut',
  'subscriptions',
  'housing',
  'health',
  'shopping',
  'income',
  'other',
])

function isCategoryId(value: string): value is CategoryId {
  return CATEGORIES.has(value as CategoryId)
}

export function createGetTransactions(gateways: Gateways) {
  return async function getTransactions(req: Request, res: Response): Promise<void> {
    const raw = await gateways.transactions.list(config.customerId)
    const period = resolvePeriod(req.query, raw)
    const category = parseOptionalString(req.query.category)
    const q = parseOptionalString(req.query.q)?.toLowerCase()

    let transactions = transactionsInPeriod(raw, period)

    if (category && isCategoryId(category)) {
      transactions = transactions.filter((txn) => txn.category === category)
    }

    if (q) {
      transactions = transactions.filter(
        (txn) =>
          txn.merchant.toLowerCase().includes(q) ||
          txn.description.toLowerCase().includes(q),
      )
    }

    const body: TransactionsResponseDto = { period, transactions }
    res.json(body)
  }
}
