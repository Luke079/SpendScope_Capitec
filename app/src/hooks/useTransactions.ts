import { api } from '../lib/api.ts'
import type { TransactionQuery } from '../types/api.ts'
import { useAsync } from './useAsync.ts'

export function useTransactions(query: TransactionQuery) {
  return useAsync(
    () => api.getTransactions(query),
    [query.accountNumber, query.from, query.to, query.category, query.q, query.limit],
  )
}
