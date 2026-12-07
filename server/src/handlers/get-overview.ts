import type { Request, Response } from 'express'
import { getMonthHistory } from '../gateways/month-history.js'
import { getMonthSummary } from '../gateways/month-summary.js'
import { asHttpError } from '../lib/async-handler.js'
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
    throw asHttpError(error, 'Failed to load overview')
  }
}

export async function overviewFor(query: ScreenQuery): Promise<OverviewDto> {
  const { accountNumber, month } = query
  const summary = await getMonthSummary(accountNumber, month)
  const history = await getMonthHistory(accountNumber, month)
  const months = history.map((item) => toMonthTotal(item.month, item.spendCents, item.incomeCents))

  return {
    month,
    basis: 'statement',
    totalSpent: centsToRand(summary.spendCents),
    totalInflow: centsToRand(summary.incomeCents),
    averageSpent: averageCurrency(
      months.filter((item) => item.month !== month).map((item) => item.totalSpent),
    ),
    months,
    categories: toSpendCategories(summary),
  }
}
