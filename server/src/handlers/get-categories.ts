import type { Request, Response } from 'express'
import { HttpError } from '../lib/async-handler.js'
import { loadTransactions, readQuery } from '../lib/mock-data.js'
import { roundCurrency, summariseCategories, totalSpent } from '../mappers/aggregate.js'
import { cachedResponse, refreshRequested, responseCacheKey } from '../lib/response-cache.js'
import type { CategoriesResponseDto } from '../types/dto.js'

export async function getCategories(req: Request, res: Response): Promise<void> {
  try {
    const query = readQuery(req.query)
    const body = await cachedResponse(
      responseCacheKey('categories', query),
      () => categoriesFor(query),
      { refresh: refreshRequested(req.get('cache-control')) },
    )
    res.json(body)
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(500, 'Failed to load categories')
  }
}

function categoriesFor(query: ReturnType<typeof readQuery>): CategoriesResponseDto {
  const { accountNumber, from, to, limit } = query
  const currentTxns = loadTransactions(accountNumber, from, to)
  const categories = summariseCategories(currentTxns)

  return {
    period: { from, to },
    totalSpent: roundCurrency(totalSpent(currentTxns)),
    categories: limit ? categories.slice(0, limit) : categories,
  }
}
