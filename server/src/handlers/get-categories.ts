import type { Request, Response } from 'express'
import { getCatalogue } from '../gateways/catalogue.js'
import { getMonthHistory } from '../gateways/month-history.js'
import { getMonthSummary } from '../gateways/month-summary.js'
import { HttpError } from '../lib/async-handler.js'
import { readQuery, type ScreenQuery } from '../lib/query.js'
import { cachedResponse, refreshRequested, responseCacheKey } from '../lib/response-cache.js'
import { labelForCategory } from '../mappers/category-mapper.js'
import { averageCurrency, centsToRand } from '../mappers/money.js'
import { toSpendCategories } from '../mappers/spend-categories.js'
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

export function categoriesFor(query: ScreenQuery): CategoriesResponseDto {
  const { accountNumber, from, to, limit } = query
  const month = from.slice(0, 7)
  const summary = getMonthSummary(accountNumber, month)
  const history = getMonthHistory(accountNumber, month)
  const catalogue = new Map(getCatalogue().map((entry) => [entry.id, entry]))
  const priorMonths = history.filter((item) => item.month !== month)

  const categories = toSpendCategories(summary).map((row) => {
    const entry = catalogue.get(row.category)
    const priorSpend = priorMonths.flatMap((item) => {
      const bucket = item.categories.find((category) => category.categoryId === row.category)
      return bucket && bucket.spendCents > 0 ? [centsToRand(bucket.spendCents)] : []
    })

    return {
      ...row,
      label: entry?.label ?? labelForCategory(row.category),
      averageSpent: averageCurrency(priorSpend),
      keywords: entry?.keywords ?? [],
    }
  })

  return {
    period: { from, to },
    totalSpent: centsToRand(summary.spendCents),
    categories: limit ? categories.slice(0, limit) : categories,
  }
}
