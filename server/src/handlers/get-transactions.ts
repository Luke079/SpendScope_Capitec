import type { Request, Response } from 'express'
import { HttpError } from '../lib/async-handler.js'
import { loadTransactions, readQuery } from '../lib/mock-data.js'
import type { TransactionsResponseDto } from '../types/dto.js'

export async function getTransactions(req: Request, res: Response): Promise<void> {
  try {
    const { accountNumber, from, to, category, q, limit } = readQuery(req.query)
    let transactions = loadTransactions(accountNumber, from, to)

    if (category) {
      transactions = transactions.filter((txn) => txn.category === category)
    }

    if (q) {
      transactions = transactions.filter(
        (txn) =>
          txn.merchant.toLowerCase().includes(q) || txn.description.toLowerCase().includes(q),
      )
    }

    const body: TransactionsResponseDto = {
      period: { from, to },
      transactions: limit ? transactions.slice(0, limit) : transactions,
    }
    res.json(body)
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(500, 'Failed to load transactions')
  }
}
