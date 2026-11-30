import { assertPeriodOrder, parseRequiredDate } from './parse-query.js'
import { toTransactionDto } from '../mappers/transaction-mapper.js'
import type { PeriodDto, TransactionDto } from '../types/dto.js'
import type { GatewayTransaction } from '../types/gateway.js'

export type PeriodQuery = {
  from?: unknown
  to?: unknown
}

export function resolvePeriod(query: PeriodQuery): PeriodDto {
  const from = parseRequiredDate(query.from, 'from')
  const to = parseRequiredDate(query.to, 'to')
  assertPeriodOrder(from, to)
  return { from, to }
}

export function toSortedTransactionDtos(raw: GatewayTransaction[]): TransactionDto[] {
  return raw
    .map(toTransactionDto)
    .sort((a, b) => b.date.localeCompare(a.date) || a.merchant.localeCompare(b.merchant))
}
