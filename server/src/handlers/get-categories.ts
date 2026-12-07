import type { Request, Response } from 'express'
import { getCatalogue } from '../gateways/catalogue.js'
import { getMonthHistory } from '../gateways/month-history.js'
import { getMonthSummary } from '../gateways/month-summary.js'
import { asHttpError } from '../lib/async-handler.js'
import { readQuery, type ScreenQuery } from '../lib/query.js'
import { cachedResponse, refreshRequested, responseCacheKey } from '../lib/response-cache.js'
import { labelForCategory, toCategoryId } from '../mappers/category-mapper.js'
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
    throw asHttpError(error, 'Failed to load categories')
  }
}

export async function categoriesFor(query: ScreenQuery): Promise<CategoriesResponseDto> {
  const { accountNumber, month, limit } = query
  const summary = await getMonthSummary(accountNumber, month)
  const history = await getMonthHistory(accountNumber, month)
  const catalogue = new Map((await getCatalogue()).map((entry) => [entry.id, entry]))
  const priorMonths = history.filter((item) => item.month !== month)

  const categories = toSpendCategories(summary).map((row) => {
    const entry = catalogue.get(row.category)
    const priorSpend = priorMonths.flatMap((item) => {
      const bucket = item.categories.find((category) => toCategoryId(category.categoryId) === row.category)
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
    month,
    basis: 'statement',
    totalSpent: centsToRand(summary.spendCents),
    categories: limit ? categories.slice(0, limit) : categories,
  }
}
