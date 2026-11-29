import type { Request, Response } from 'express'
import { config } from '../config.js'
import type { Gateways } from '../gateways/index.js'
import { resolvePeriod, transactionsInPeriod } from '../lib/resolve-period.js'
import { previousPeriod } from '../lib/period.js'
import {
  roundCurrency,
  spentChangePct,
  summariseCategories,
  totalInflow,
  totalSpent,
} from '../mappers/aggregate.js'
import type { OverviewDto } from '../types/dto.js'

export function createGetOverview(gateways: Gateways) {
  return async function getOverview(req: Request, res: Response): Promise<void> {
    const raw = await gateways.transactions.list(config.customerId)
    const period = resolvePeriod(req.query, raw)
    const previous = previousPeriod(period.from, period.to)

    const currentTxns = transactionsInPeriod(raw, period)
    const previousTxns = transactionsInPeriod(raw, previous)

    const spent = roundCurrency(totalSpent(currentTxns))
    const previousSpent = roundCurrency(totalSpent(previousTxns))

    const body: OverviewDto = {
      period,
      previousPeriod: previous,
      totalSpent: spent,
      totalInflow: roundCurrency(totalInflow(currentTxns)),
      previousTotalSpent: previousSpent,
      spentChangePct: spentChangePct(spent, previousSpent),
      topCategories: summariseCategories(currentTxns).slice(0, 5),
      recentTransactions: currentTxns.slice(0, 8),
    }

    res.json(body)
  }
}
