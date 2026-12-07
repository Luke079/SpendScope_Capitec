import type { Request, Response } from 'express'
import { getMonthHistory } from '../gateways/month-history.js'
import { getMonthSummary } from '../gateways/month-summary.js'
import { HttpError } from '../lib/async-handler.js'
import { readQuery, type ScreenQuery } from '../lib/query.js'
import { cachedResponse, refreshRequested, responseCacheKey } from '../lib/response-cache.js'
import { averageCurrency, centsToRand } from '../mappers/money.js'
import { toMonthTotal, toSpendCategories } from '../mappers/spend-categories.js'
import type { OverviewDto } from '../types/dto.js'

export async function getOverview(req: Request, res: Response): Promise<void> {
  try {
    const query = readQuery(req.query)
    const body = await cachedResponse(responseCacheKey('overview', query), () => overviewFor(query), {
      refresh: refreshRequested(req.get('cache-control')),
    })
    res.json(body)
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(500, 'Failed to load overview')
  }
}

export function overviewFor(query: ScreenQuery): OverviewDto {
  const { accountNumber, from, to } = query
  const month = from.slice(0, 7)
  const summary = getMonthSummary(accountNumber, month)
  const history = getMonthHistory(accountNumber, month)
  const months = history.map((item) => toMonthTotal(item.month, item.spendCents, item.incomeCents))

  return {
    period: { from, to },
    totalSpent: centsToRand(summary.spendCents),
    totalInflow: centsToRand(summary.incomeCents),
    averageSpent: averageCurrency(
      months.filter((item) => item.month !== month).map((item) => item.totalSpent),
    ),
    months,
    categories: toSpendCategories(summary),
  }
}
