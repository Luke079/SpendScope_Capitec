import type { Request, Response } from 'express'
import { getAccountSummaries } from '../gateways/accounts.js'
import { getCatalogue } from '../gateways/catalogue.js'
import { getCategoryDetail } from '../gateways/category-detail.js'
import { listTransactions } from '../gateways/transactions.js'
import { HttpError, asHttpError } from '../lib/async-handler.js'
import { readQuery, type ScreenQuery } from '../lib/query.js'
import { cachedResponse, refreshRequested, responseCacheKey } from '../lib/response-cache.js'
import { averageCurrency } from '../mappers/money.js'
import { toMonthTotal } from '../mappers/spend-categories.js'
import { toTransactionDto } from '../mappers/transaction-mapper.js'
import { toCategoryId } from '../mappers/category-mapper.js'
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
    throw asHttpError(error, 'Failed to load transactions')
  }
}

export async function transactionsFor(query: ScreenQuery): Promise<TransactionsResponseDto> {
  const { accountNumber, month, category, q, limit } = query
  if (!category) return listFor(query)

  const catalogue = await getCatalogue()
  const entry = catalogue.find((item) => item.id === category)
  if (!entry) throw new HttpError(400, 'Unknown category')

  const detail = await getCategoryDetail(accountNumber, entry.id, month)
  const names = await accountNames()
  const months = detail.months.map((item) => toMonthTotal(item.month, item.spendCents, item.incomeCents))
  const selected = detail.months.find((item) => item.month === month)
  let transactions = (selected?.transactions ?? [])
    .map((transaction) =>
      toTransactionDto(
        transaction,
        toCategoryId(entry.id),
        entry.label,
        requireAccountName(names, transaction.accountId),
      ),
    )
    .filter((transaction) => matchesSearch(transaction.merchant, transaction.description, entry.keywords, q))

  if (limit) transactions = transactions.slice(0, limit)

  return {
    kind: 'category',
    month,
    basis: 'posted',
    category: toCategoryId(entry.id),
    label: entry.label,
    keywords: entry.keywords,
    averageSpent: averageCurrency(
      months.filter((item) => item.month !== month).map((item) => item.totalSpent),
    ),
    months,
    transactions,
  }
}

async function listFor(query: ScreenQuery): Promise<TransactionsResponseDto> {
  const { accountNumber, month, q, limit } = query
  const catalogue = new Map((await getCatalogue()).map((entry) => [entry.id, entry]))
  const names = await accountNames()
  let transactions = (await listTransactions(accountNumber, month))
    .map((transaction) => {
      const entry = catalogue.get(transaction.categoryId)
      const category = toCategoryId(transaction.categoryId)
      return {
        dto: toTransactionDto(
          transaction,
          category,
          entry?.label ?? category,
          requireAccountName(names, transaction.accountId),
        ),
        keywords: entry?.keywords ?? [],
      }
    })
    .filter((item) => matchesSearch(item.dto.merchant, item.dto.description, item.keywords, q))
    .map((item) => item.dto)

  if (limit) transactions = transactions.slice(0, limit)

  return {
    kind: 'list',
    month,
    basis: 'posted',
    transactions,
  }
}

async function accountNames(): Promise<Map<string, string>> {
  const accounts = await getAccountSummaries()
  return new Map(accounts.map((account) => [account.accountId, account.accountName]))
}

function requireAccountName(names: Map<string, string>, accountId: string): string {
  const name = names.get(accountId)
  if (!name) throw new HttpError(500, 'Unknown account')
  return name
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
