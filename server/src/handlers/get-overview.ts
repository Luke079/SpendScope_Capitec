import type { Request, Response } from 'express'
import { HttpError } from '../lib/async-handler.js'
import { loadTransactions, readQuery } from '../lib/mock-data.js'
import { previousPeriod } from '../lib/period.js'
import {
  roundCurrency,
  spentChangePct,
  totalInflow,
  totalSpent,
} from '../mappers/aggregate.js'
import type { OverviewDto } from '../types/dto.js'

export async function getOverview(req: Request, res: Response): Promise<void> {
  try {
    const { accountNumber, from, to } = readQuery(req.query)
    const previous = previousPeriod(from, to)
    const currentTxns = loadTransactions(accountNumber, from, to)
    const previousTxns = loadTransactions(accountNumber, previous.from, previous.to)
    const spent = roundCurrency(totalSpent(currentTxns))
    const previousSpent = roundCurrency(totalSpent(previousTxns))

    const body: OverviewDto = {
      period: { from, to },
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
