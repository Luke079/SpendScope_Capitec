import { HttpError } from './async-handler.js'
import { assertPeriodOrder, parseOptionalDate } from './parse-query.js'
import { isInPeriod, monthContaining } from './period.js'
import { toTransactionDto } from '../mappers/transaction-mapper.js'
import type { PeriodDto, TransactionDto } from '../types/dto.js'
import type { GatewayTransaction } from '../types/gateway.js'

export type PeriodQuery = {
  from?: unknown
  to?: unknown
}

export function resolvePeriod(
  query: PeriodQuery,
  gatewayTransactions: GatewayTransaction[],
): PeriodDto {
  const from = parseOptionalDate(query.from, 'from')
  const to = parseOptionalDate(query.to, 'to')

  if ((from && !to) || (!from && to)) {
    throw new HttpError(400, 'from and to must be provided together')
  }

  if (from && to) {
    assertPeriodOrder(from, to)
    return { from, to }
  }

  const latest = gatewayTransactions.reduce<string | null>((max, txn) => {
    const day = txn.postedAt.slice(0, 10)
    if (!max || day > max) return day
    return max
  }, null)

  if (!latest) {
    throw new HttpError(404, 'No transactions found for this customer')
  }

  return monthContaining(latest)
}

export function transactionsInPeriod(
  gatewayTransactions: GatewayTransaction[],
  period: PeriodDto,
): TransactionDto[] {
  return gatewayTransactions
    .filter((txn) => isInPeriod(txn.postedAt, period.from, period.to))
    .map(toTransactionDto)
    .sort((a, b) => b.date.localeCompare(a.date) || a.merchant.localeCompare(b.merchant))
}
