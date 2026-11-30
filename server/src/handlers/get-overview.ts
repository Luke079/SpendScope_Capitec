import type { Request, Response } from 'express'
import type { Gateways } from '../gateways/index.js'
import { HttpError } from '../lib/async-handler.js'
import { loadTransactions, resolveAccountNumbers } from '../lib/load-transactions.js'
import { parseAccountNumber } from '../lib/parse-query.js'
import { previousPeriod } from '../lib/period.js'
import { resolvePeriod } from '../lib/resolve-period.js'
import {
  roundCurrency,
  spentChangePct,
  totalInflow,
  totalSpent,
} from '../mappers/aggregate.js'
import type { OverviewDto } from '../types/dto.js'

export function createGetOverview(gateways: Gateways) {
  return async function getOverview(req: Request, res: Response): Promise<void> {
    try {
      const period = resolvePeriod(req.query)
      const accountNumber = parseAccountNumber(req.query.accountNumber)
      const previous = previousPeriod(period.from, period.to)
      const accountNumbers = await resolveAccountNumbers(gateways, accountNumber)

      const [currentTxns, previousTxns] = await Promise.all([
        loadTransactions(gateways, accountNumbers, period.from, period.to),
        loadTransactions(gateways, accountNumbers, previous.from, previous.to),
      ])

      const spent = roundCurrency(totalSpent(currentTxns))
      const previousSpent = roundCurrency(totalSpent(previousTxns))

      const body: OverviewDto = {
        period,
        previousPeriod: previous,
        totalSpent: spent,
        totalInflow: roundCurrency(totalInflow(currentTxns)),
        previousTotalSpent: previousSpent,
        spentChangePct: spentChangePct(spent, previousSpent),
      }

      res.json(body)
    } catch (error) {
      if (error instanceof HttpError) throw error
      throw new HttpError(500, 'Failed to load overview')
    }
  }
}
