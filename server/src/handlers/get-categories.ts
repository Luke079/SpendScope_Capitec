import type { Request, Response } from 'express'
import type { Gateways } from '../gateways/index.js'
import { HttpError } from '../lib/async-handler.js'
import { loadTransactions, resolveAccountNumbers } from '../lib/load-transactions.js'
import { parseAccountNumber } from '../lib/parse-query.js'
import { resolvePeriod } from '../lib/resolve-period.js'
import { roundCurrency, summariseCategories, totalSpent } from '../mappers/aggregate.js'
import type { CategoriesResponseDto } from '../types/dto.js'

export function createGetCategories(gateways: Gateways) {
  return async function getCategories(req: Request, res: Response): Promise<void> {
    try {
      const period = resolvePeriod(req.query)
      const accountNumber = parseAccountNumber(req.query.accountNumber)
      const accountNumbers = await resolveAccountNumbers(gateways, accountNumber)
      const currentTxns = await loadTransactions(
        gateways,
        accountNumbers,
        period.from,
        period.to,
      )

      const body: CategoriesResponseDto = {
        period,
        totalSpent: roundCurrency(totalSpent(currentTxns)),
        categories: summariseCategories(currentTxns),
      }

      res.json(body)
    } catch (error) {
      if (error instanceof HttpError) throw error
      throw new HttpError(500, 'Failed to load categories')
    }
  }
}
