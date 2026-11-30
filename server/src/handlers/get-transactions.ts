import type { Request, Response } from 'express'
import type { Gateways } from '../gateways/index.js'
import { HttpError } from '../lib/async-handler.js'
import { loadTransactions, resolveAccountNumbers } from '../lib/load-transactions.js'
import { parseAccountNumber, parseOptionalLimit, parseOptionalString } from '../lib/parse-query.js'
import { resolvePeriod } from '../lib/resolve-period.js'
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
    try {
      const period = resolvePeriod(req.query)
      const accountNumber = parseAccountNumber(req.query.accountNumber)
      const category = parseOptionalString(req.query.category)
      const q = parseOptionalString(req.query.q)?.toLowerCase()
      const limit = parseOptionalLimit(req.query.limit)
      const accountNumbers = await resolveAccountNumbers(gateways, accountNumber)

      let transactions = await loadTransactions(
        gateways,
        accountNumbers,
        period.from,
        period.to,
      )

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

      const body: TransactionsResponseDto = {
        period,
        transactions: limit ? transactions.slice(0, limit) : transactions,
      }
      res.json(body)
    } catch (error) {
      if (error instanceof HttpError) throw error
      throw new HttpError(500, 'Failed to load transactions')
    }
  }
}
