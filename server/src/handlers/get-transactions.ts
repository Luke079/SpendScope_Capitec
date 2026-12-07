import type { Request, Response } from 'express'
import { getCatalogue } from '../gateways/catalogue.js'
import { getCategoryDetail } from '../gateways/category-detail.js'
import { HttpError } from '../lib/async-handler.js'
import { monthContaining, monthsEnding } from '../lib/period.js'
import { readQuery, type ScreenQuery } from '../lib/query.js'
import { cachedResponse, refreshRequested, responseCacheKey } from '../lib/response-cache.js'
import { averageCurrency } from '../mappers/money.js'
import { toMonthTotal } from '../mappers/spend-categories.js'
import { toTransactionDto } from '../mappers/transaction-mapper.js'
import type { TransactionsResponseDto } from '../types/dto.js'

export async function getTransactions(req: Request, res: Response): Promise<void> {
  try {
    const query = readQuery(req.query)
    const body = await cachedResponse(
      responseCacheKey('transactions', query),
      () => transactionsFor(query),
      { refresh: refreshRequested(req.get('cache-control')) },
    )
    res.json(body)
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(500, 'Failed to load transactions')
  }
}

export function transactionsFor(query: ScreenQuery): TransactionsResponseDto {
  const { accountNumber, from, to, category, q, limit } = query
  if (!category) return recentTransactions(query)

  const entry = getCatalogue().find((item) => item.id === category)
  if (!entry) throw new HttpError(400, 'Unknown category')

  const month = from.slice(0, 7)
  const monthWindow = monthsEnding(month, 6)
  const rangeStart = monthContaining(`${monthWindow[0]}-01`)
  const rangeEnd = monthContaining(`${monthWindow[monthWindow.length - 1]}-01`)
  const detail = getCategoryDetail(accountNumber, entry.id, rangeStart.from, rangeEnd.to)
  const months = detail.months.map((item) => toMonthTotal(item.month, item.spendCents, item.incomeCents))
  const selected = detail.months.find((item) => item.month === month)
  let transactions = (selected?.transactions ?? [])
    .map((transaction) => toTransactionDto(transaction, entry.id, entry.label))
    .filter((transaction) => matchesSearch(transaction.merchant, transaction.description, entry.keywords, q))

  if (limit) transactions = transactions.slice(0, limit)

  return {
    period: { from, to },
    category: entry.id,
    label: entry.label,
    keywords: entry.keywords,
    averageSpent: averageCurrency(
      months.filter((item) => item.month !== month).map((item) => item.totalSpent),
    ),
    months,
    transactions,
  }
}

function recentTransactions(query: ScreenQuery): TransactionsResponseDto {
  const { accountNumber, from, to, q, limit } = query
  const month = from.slice(0, 7)
  const transactions = getCatalogue().flatMap((entry) => {
    const detail = getCategoryDetail(accountNumber, entry.id, from, to)
    const selected = detail.months.find((item) => item.month === month)
    return (selected?.transactions ?? [])
      .map((transaction) => toTransactionDto(transaction, entry.id, entry.label))
      .filter((transaction) => matchesSearch(transaction.merchant, transaction.description, entry.keywords, q))
  })

  transactions.sort((a, b) => b.date.localeCompare(a.date) || a.merchant.localeCompare(b.merchant))

  return {
    period: { from, to },
    transactions: limit ? transactions.slice(0, limit) : transactions,
  }
}

function matchesSearch(
  merchant: string,
  description: string,
  keywords: string[],
  q: string | undefined,
): boolean {
  if (!q) return true
  if (merchant.toLowerCase().includes(q)) return true
  if (description.toLowerCase().includes(q)) return true
  return keywords.some((keyword) => keyword.toLowerCase().includes(q))
}
