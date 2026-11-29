import type { Request, Response } from 'express'
import { config } from '../config.js'
import type { Gateways } from '../gateways/index.js'
import { resolvePeriod, transactionsInPeriod } from '../lib/resolve-period.js'
import { roundCurrency, summariseCategories, totalSpent } from '../mappers/aggregate.js'
import type { CategoriesResponseDto } from '../types/dto.js'

export function createGetCategories(gateways: Gateways) {
  return async function getCategories(req: Request, res: Response): Promise<void> {
    const raw = await gateways.transactions.list(config.customerId)
    const period = resolvePeriod(req.query, raw)
    const currentTxns = transactionsInPeriod(raw, period)

    const body: CategoriesResponseDto = {
      period,
      totalSpent: roundCurrency(totalSpent(currentTxns)),
      categories: summariseCategories(currentTxns),
    }

    res.json(body)
  }
}
