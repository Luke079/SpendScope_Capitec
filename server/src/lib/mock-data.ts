import type { Request } from 'express'
import { toSessionDto } from '../mappers/customer-mapper.js'
import { toTransactionDto } from '../mappers/transaction-mapper.js'
import type { SessionDto, TransactionDto } from '../types/dto.js'
import type {
  GatewayAccountDetail,
  GatewayAccountSummary,
  GatewayOwner,
  GatewayTransaction,
} from '../types/gateway.js'
import { loadJson } from './load-json.js'
import { isInPeriod } from './period.js'

const ACCOUNT_IDS: Record<string, string> = {
  '10504281428': 'acc_global_one',
  '10509876543': 'acc_live_better',
}

const owner = loadJson<GatewayOwner>(import.meta.url, '../fixtures/customer.json')
const accounts = loadJson<GatewayAccountSummary[]>(import.meta.url, '../fixtures/accounts.json')
const details = loadJson<GatewayAccountDetail[]>(
  import.meta.url,
  '../fixtures/account-details.json',
)
const transactions = loadJson<GatewayTransaction[]>(
  import.meta.url,
  '../fixtures/transactions.json',
)

export function loadSession(): SessionDto {
  return toSessionDto(
    owner,
    accounts.map((summary) => {
      const detail = details.find((row) => row.accountNumber === summary.accountNumber)
      if (!detail) {
        throw new Error(`Missing account detail for ${summary.accountNumber}`)
      }
      return { summary, detail }
    }),
  )
}

export function loadTransactions(
  accountNumber: string,
  from: string,
  to: string,
): TransactionDto[] {
  const accountId = ACCOUNT_IDS[accountNumber]

  return transactions
    .filter((txn) => {
      if (!isInPeriod(txn.postedAt, from, to)) return false
      if (accountNumber === 'all') return true
      return txn.accountId === accountId
    })
    .map(toTransactionDto)
    .sort((a, b) => b.date.localeCompare(a.date) || a.merchant.localeCompare(b.merchant))
}

export function readQuery(query: Request['query']) {
  const limitRaw = asString(query.limit)
  const limit = limitRaw ? Number(limitRaw) : undefined

  return {
    accountNumber: asString(query.accountNumber) ?? 'all',
    from: asString(query.from) ?? '',
    to: asString(query.to) ?? '',
    category: asString(query.category),
    q: asString(query.q)?.toLowerCase(),
    limit: limit !== undefined && Number.isInteger(limit) && limit > 0 ? limit : undefined,
  }
}

function asString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed === '' ? undefined : trimmed
}
