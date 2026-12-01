import type { Request, Response } from 'express'
import { HttpError } from '../lib/async-handler.js'
import { loadTransactions, readQuery } from '../lib/mock-data.js'
import { roundCurrency, summariseCategories, totalSpent } from '../mappers/aggregate.js'
import type { CategoriesResponseDto } from '../types/dto.js'

export async function getCategories(req: Request, res: Response): Promise<void> {
  try {
    const { accountNumber, from, to, limit } = readQuery(req.query)
    const currentTxns = loadTransactions(accountNumber, from, to)
    const categories = summariseCategories(currentTxns)

    const body: CategoriesResponseDto = {
      period: { from, to },
      totalSpent: roundCurrency(totalSpent(currentTxns)),
      categories: limit ? categories.slice(0, limit) : categories,
    }

    res.json(body)
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(500, 'Failed to load categories')
  }
}
